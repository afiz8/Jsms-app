import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';
import ShareButton from '../components/ShareButton';

const Insiden = () => {
  const { session, notifications, setNotifications } = useContext(UserContext);
  const [insidenList, setInsidenList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [stats, setStats] = useState({ low: 0, medium: 0, high: 0, fatal: 0 });
  
  const [form, setForm] = useState({
    id: null,
    title: '',
    jenis: 'Near Miss',
    severity: 'Low',
    deskripsi: '',
    lokasi: '',
    injured: '',
    rootCause: '',
    tindakLanjut: '',
    tanggal: new Date().toISOString().split('T')[0],
    reporter: ''
  });

  // Load data dari localStorage
  useEffect(() => {
    const stored = localStorage.getItem('jsms_incidents');
    if (stored) {
      const data = JSON.parse(stored);
      setInsidenList(data);
      updateStats(data);
    }
  }, []);

  // Simpan ke localStorage dan update statistik
  useEffect(() => {
    localStorage.setItem('jsms_incidents', JSON.stringify(insidenList));
    updateStats(insidenList);
  }, [insidenList]);

  const updateStats = (data) => {
    const sevCount = { Low: 0, Medium: 0, High: 0, Fatal: 0 };
    data.forEach(i => {
      if (i.severity === 'Low') sevCount.Low++;
      else if (i.severity === 'Medium') sevCount.Medium++;
      else if (i.severity === 'High') sevCount.High++;
      else if (i.severity === 'Fatal') sevCount.Fatal++;
    });
    setStats(sevCount);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      id: null,
      title: '',
      jenis: 'Near Miss',
      severity: 'Low',
      deskripsi: '',
      lokasi: '',
      injured: '',
      rootCause: '',
      tindakLanjut: '',
      tanggal: new Date().toISOString().split('T')[0],
      reporter: ''
    });
    setEditingId(null);
  };

  const submitInsiden = (e) => {
    e.preventDefault();
    if (!form.title || !form.deskripsi || !form.lokasi) {
      return alert('Judul, lokasi, dan deskripsi wajib diisi!');
    }
    const newInsiden = {
      id: editingId || Date.now(),
      ...form,
      pelapor: session.userId,
      createdAt: new Date().toISOString()
    };
    if (editingId) {
      setInsidenList(insidenList.map(i => i.id === editingId ? newInsiden : i));
      setEditingId(null);
      // Notifikasi update
      setNotifications([{ id: Date.now(), message: `Insiden "${form.title}" diperbarui`, date: new Date().toISOString(), read: false }, ...notifications]);
    } else {
      setInsidenList([newInsiden, ...insidenList]);
      setNotifications([{ id: Date.now(), message: `Laporan insiden baru: ${form.title} (${form.severity}) di ${form.lokasi}`, date: new Date().toISOString(), read: false }, ...notifications]);
    }
    resetForm();
  };

  const handleEdit = (ins) => {
    setForm(ins);
    setEditingId(ins.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus laporan insiden ini?')) {
      setInsidenList(insidenList.filter(i => i.id !== id));
    }
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setForm({ ...form, lokasi: `GPS: ${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}` }),
        () => alert('Gagal mendapatkan lokasi. Periksa izin GPS.')
      );
    } else {
      alert('Browser tidak mendukung GPS');
    }
  };

  const shareMessage = `Laporan Insiden JSMS\nTotal insiden: ${insidenList.length}\nSeverity: Low ${stats.low}, Medium ${stats.medium}, High ${stats.high}, Fatal ${stats.fatal}\nTerbaru: ${insidenList.slice(0,3).map(i => i.title).join(', ')}`;

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Header dan Tombol Share */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
            🚨 Laporan Insiden
          </h1>
          <p className="text-gray-500">Kelola laporan kecelakaan, near miss, dan tindakan perbaikan</p>
        </div>
        <ShareButton title="Laporan Insiden JSMS" text={shareMessage} buttonText="Bagikan Laporan" />
      </div>

      {/* Kartu Statistik Severity */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-green-100 rounded-2xl p-4 text-center shadow-md">
          <div className="text-3xl font-bold text-green-700">{stats.low}</div>
          <div className="text-green-600 font-semibold">Low</div>
        </div>
        <div className="bg-yellow-100 rounded-2xl p-4 text-center shadow-md">
          <div className="text-3xl font-bold text-yellow-700">{stats.medium}</div>
          <div className="text-yellow-600 font-semibold">Medium</div>
        </div>
        <div className="bg-orange-100 rounded-2xl p-4 text-center shadow-md">
          <div className="text-3xl font-bold text-orange-700">{stats.high}</div>
          <div className="text-orange-600 font-semibold">High</div>
        </div>
        <div className="bg-red-100 rounded-2xl p-4 text-center shadow-md">
          <div className="text-3xl font-bold text-red-700">{stats.fatal}</div>
          <div className="text-red-600 font-semibold">Fatal</div>
        </div>
      </div>

      {/* Form Input */}
      <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{editingId ? 'Edit Insiden' : 'Laporkan Insiden Baru'}</h2>
        <form onSubmit={submitInsiden} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1">Judul Insiden *</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500" required />
            </div>
            <div>
              <label className="block font-semibold mb-1">Jenis Insiden</label>
              <select name="jenis" value={form.jenis} onChange={handleChange} className="w-full p-3 border rounded-xl">
                <option>Near Miss</option>
                <option>Minor Injury</option>
                <option>Serious Injury</option>
                <option>Property Damage</option>
                <option>Kebakaran</option>
                <option>Pencemaran</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Severity</label>
              <select name="severity" value={form.severity} onChange={handleChange} className="w-full p-3 border rounded-xl">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Fatal</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Tanggal</label>
              <input type="date" name="tanggal" value={form.tanggal} onChange={handleChange} className="w-full p-3 border rounded-xl" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Lokasi *</label>
              <div className="flex gap-2">
                <input type="text" name="lokasi" value={form.lokasi} onChange={handleChange} className="flex-1 p-3 border rounded-xl" required />
                <button type="button" onClick={getLocation} className="bg-blue-500 text-white px-4 rounded-xl hover:bg-blue-600 font-semibold">📍 GPS</button>
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-1">Korban (jika ada)</label>
              <input type="text" name="injured" value={form.injured} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="Nama korban / jumlah" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Pelapor</label>
              <input type="text" name="reporter" value={form.reporter} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="Nama pelapor" />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1">Deskripsi Kejadian *</label>
              <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} rows="3" className="w-full p-3 border rounded-xl" required />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1">Root Cause Analysis</label>
              <textarea name="rootCause" value={form.rootCause} onChange={handleChange} rows="2" className="w-full p-3 border rounded-xl" placeholder="Analisis akar masalah" />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1">Tindak Lanjut / Action Taken</label>
              <textarea name="tindakLanjut" value={form.tindakLanjut} onChange={handleChange} rows="2" className="w-full p-3 border rounded-xl" placeholder="Tindakan perbaikan yang telah diambil" />
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <button type="submit" className="flex-1 bg-gradient-to-r from-red-500 to-orange-600 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition">
              {editingId ? 'Update Laporan' : 'Simpan Laporan'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="flex-1 bg-gray-500 text-white py-3 rounded-xl font-bold hover:bg-gray-600 transition">
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Daftar Insiden (Tabel Responsif) */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">📋 Daftar Insiden</h2>
          <p className="text-gray-500 text-sm">Total {insidenList.length} laporan</p>
        </div>
        {insidenList.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">🚨</span>
            <h3 className="text-2xl font-bold text-gray-600">Belum ada laporan insiden</h3>
            <p className="text-gray-400">Gunakan form di atas untuk menambahkan laporan</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
                <tr>
                  <th className="p-3 text-left">Judul</th>
                  <th className="p-3 text-left">Severity</th>
                  <th className="p-3 text-left">Lokasi</th>
                  <th className="p-3 text-left">Tanggal</th>
                  <th className="p-3 text-left">Pelapor</th>
                  <th className="p-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {insidenList.map(ins => (
                  <tr key={ins.id} className="border-t hover:bg-gray-50 transition">
                    <td className="p-3 font-semibold">{ins.title}</td>
                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        ins.severity === 'Fatal' ? 'bg-red-200 text-red-800' :
                        ins.severity === 'High' ? 'bg-orange-200 text-orange-800' :
                        ins.severity === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'
                      }`}>
                        {ins.severity}
                      </span>
                    </td>
                    <td className="p-3">{ins.lokasi}</td>
                    <td className="p-3">{ins.tanggal}</td>
                    <td className="p-3">{ins.reporter || ins.pelapor}</td>
                    <td className="p-3 text-center whitespace-nowrap">
                      <button onClick={() => handleEdit(ins)} className="text-blue-600 hover:underline mr-3">Edit</button>
                      <button onClick={() => handleDelete(ins.id)} className="text-red-600 hover:underline">Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Insiden;