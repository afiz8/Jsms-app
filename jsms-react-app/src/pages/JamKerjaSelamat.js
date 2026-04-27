import React, { useState, useEffect, useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import ShareButton from '../components/ShareButton';

const JamKerjaSelamat = () => {
  const [logs, setLogs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    site: 'Site A',
    date: new Date().toISOString().split('T')[0],
    hours: '',
  });

  const sites = ['Site A', 'Site B', 'Site C', 'Site D'];

  // Load dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem('jsms_jks_logs');
    if (saved) {
      setLogs(JSON.parse(saved));
    }
  }, []);

  // Simpan ke localStorage
  useEffect(() => {
    localStorage.setItem('jsms_jks_logs', JSON.stringify(logs));
  }, [logs]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      site: 'Site A',
      date: new Date().toISOString().split('T')[0],
      hours: '',
    });
    setEditingId(null);
  };

  const addLog = (e) => {
    e.preventDefault();
    const hoursNum = parseFloat(formData.hours);
    if (!hoursNum || hoursNum <= 0) return alert('Jam kerja harus lebih dari 0');
    const newLog = {
      id: editingId || Date.now().toString(),
      site: formData.site,
      date: formData.date,
      hours: hoursNum,
      status: 'Safe'
    };
    if (editingId) {
      setLogs(logs.map(log => log.id === editingId ? newLog : log));
    } else {
      setLogs([newLog, ...logs]);
    }
    resetForm();
  };

  const handleEdit = (log) => {
    setFormData({
      site: log.site,
      date: log.date,
      hours: log.hours.toString(),
    });
    setEditingId(log.id);
  };

  const deleteLog = (id) => {
    if (window.confirm('Hapus data ini?')) {
      setLogs(logs.filter(log => log.id !== id));
    }
  };

  // Statistik dinamis
  const stats = useMemo(() => {
    const totalJks = logs.reduce((sum, log) => sum + log.hours, 0);
    const thisMonth = logs.filter(log => {
      const logDate = new Date(log.date);
      const now = new Date();
      return logDate.getFullYear() === now.getFullYear() && logDate.getMonth() === now.getMonth();
    }).reduce((sum, log) => sum + log.hours, 0);
    const uniqueDays = new Set(logs.map(log => log.date)).size;
    const avgDaily = uniqueDays > 0 ? totalJks / uniqueDays : 0;
    const uniqueSites = new Set(logs.map(log => log.site)).size;
    return { totalJks, thisMonth, avgDaily, uniqueSites };
  }, [logs]);

  // Grafik 30 hari
  const chartData = useMemo(() => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const dailyTotals = {};
    logs.forEach(log => {
      if (new Date(log.date) >= thirtyDaysAgo) {
        dailyTotals[log.date] = (dailyTotals[log.date] || 0) + log.hours;
      }
    });
    return Object.entries(dailyTotals).map(([date, hours]) => ({ date, hours })).sort((a,b) => new Date(a.date) - new Date(b.date));
  }, [logs]);

  const todayTotal = logs.filter(log => log.date === new Date().toISOString().split('T')[0]).reduce((sum,log) => sum + log.hours, 0);

  // Pesan untuk share
  const shareMessage = `Laporan JKS JSMS\nTotal JKS: ${stats.totalJks.toLocaleString()} jam\nBulan ini: ${stats.thisMonth.toLocaleString()} jam\nRata-rata harian: ${Math.round(stats.avgDaily).toLocaleString()} jam\nSite aktif: ${stats.uniqueSites}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-blue-50">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        {/* Header dengan tombol share */}
        <div className="flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
          <div>
            <h1 className="text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Jam Kerja Selamat
            </h1>
            <p className="text-xl text-gray-700">Tracking real-time jam kerja aman semua site</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="bg-emerald-500/10 rounded-2xl p-6 border border-emerald-200 text-center">
              <p className="text-2xl font-bold text-emerald-800">{stats.totalJks.toLocaleString()} jam</p>
              <p className="text-emerald-600 font-semibold">Total JKS (lokal)</p>
            </div>
            <ShareButton title="Jam Kerja Selamat" text={shareMessage} buttonText="Bagikan JKS" />
          </div>
        </div>

        {/* Kartu Statistik - Grid rapi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60">
            <h3 className="text-lg font-semibold text-gray-700 mb-6">Total JKS</h3>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stats.totalJks.toLocaleString()} jam</div>
            <div className="text-emerald-600 font-medium">Data riil</div>
          </div>
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60">
            <h3 className="text-lg font-semibold text-gray-700 mb-6">This Month</h3>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stats.thisMonth.toLocaleString()} jam</div>
            <div className="text-blue-600 font-medium">Bulan ini</div>
          </div>
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60">
            <h3 className="text-lg font-semibold text-gray-700 mb-6">Avg Daily</h3>
            <div className="text-3xl font-bold text-gray-900 mb-2">{Math.round(stats.avgDaily).toLocaleString()} jam</div>
            <div className="text-purple-600 font-medium">Target 6K</div>
          </div>
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60">
            <h3 className="text-lg font-semibold text-gray-700 mb-6">Sites</h3>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stats.uniqueSites} sites</div>
            <div className="text-orange-600 font-medium">Aktif</div>
          </div>
        </div>

        {/* Grafik */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/70">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">JKS Trend 30 Days</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(val) => `${val.toLocaleString()} jam`} />
                <Legend />
                <Line type="monotone" dataKey="hours" stroke="#10B981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-96 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-6">📈</div>
                <p className="text-2xl font-bold text-emerald-600">Belum ada data</p>
                <p className="text-gray-600">Tambah log menggunakan form di bawah</p>
              </div>
            </div>
          )}
        </div>

        {/* Form Input */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">{editingId ? 'Edit Log' : 'Tambah Log Baru'}</h3>
          <form onSubmit={addLog} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block font-semibold mb-2">Site</label>
              <select name="site" value={formData.site} onChange={handleInputChange} className="w-full p-3 border rounded-xl focus:ring-emerald-500" required>
                {sites.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-2">Tanggal</label>
              <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full p-3 border rounded-xl" required />
            </div>
            <div>
              <label className="block font-semibold mb-2">Jam Kerja (jam)</label>
              <input type="number" name="hours" value={formData.hours} onChange={handleInputChange} min="0" step="0.1" className="w-full p-3 border rounded-xl" required />
            </div>
            <div className="flex gap-3 items-end">
              <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-6 py-3 rounded-xl">Batal</button>
              <button type="submit" className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold">{editingId ? 'Update' : 'Tambah'}</button>
            </div>
          </form>
        </div>

        {/* Tabel Logs */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-6 border-b">
            <h3 className="text-2xl font-bold">Recent Daily Logs</h3>
            <p className="text-gray-600">Total logs: {logs.length} | Hari ini: {todayTotal.toLocaleString()} jam</p>
          </div>
          {logs.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-gray-500">Belum ada data. Silakan tambah log di atas.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-emerald-600 text-white">
                  <tr>
                    <th className="p-4 text-left">Site</th>
                    <th className="p-4 text-left">Tanggal</th>
                    <th className="p-4 text-right">Jam</th>
                    <th className="p-4 text-right">Status</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.sort((a,b) => new Date(b.date) - new Date(a.date)).map(log => (
                    <tr key={log.id} className="border-b hover:bg-emerald-50">
                      <td className="p-4">{log.site}</td>
                      <td className="p-4">{log.date}</td>
                      <td className="p-4 text-right font-bold">{log.hours.toLocaleString()}</td>
                      <td className="p-4 text-right"><span className="bg-emerald-100 px-3 py-1 rounded-full text-sm">Safe</span></td>
                      <td className="p-4 text-right">
                        <button onClick={() => handleEdit(log)} className="bg-blue-500 text-white px-3 py-1 rounded mr-2">Edit</button>
                        <button onClick={() => deleteLog(log.id)} className="bg-red-500 text-white px-3 py-1 rounded">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JamKerjaSelamat;