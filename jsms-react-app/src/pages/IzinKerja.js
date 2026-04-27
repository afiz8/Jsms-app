import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';
import ShareButton from '../components/ShareButton';

const IzinKerja = () => {
  const { session, notifications, setNotifications } = useContext(UserContext);
  const [permits, setPermits] = useState([]);
  const [form, setForm] = useState({
    id: null,
    jenis: '',
    lokasi: '',
    deskripsi: '',
    riskLevel: 'Low',
    status: 'Draft',
    approver: '',
    tanggalMulai: new Date().toISOString().split('T')[0],
    tanggalSelesai: '',
    expiry: '',
    namaPekerja: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('semua');
  const [stats, setStats] = useState({ pending: 0, approved: 0, highRisk: 0 });

  // Load data dari localStorage
  useEffect(() => {
    const stored = localStorage.getItem('jsms_izin_kerja');
    if (stored) {
      const data = JSON.parse(stored);
      setPermits(data);
      updateStats(data);
    }
  }, []);

  // Simpan ke localStorage dan update statistik
  useEffect(() => {
    localStorage.setItem('jsms_izin_kerja', JSON.stringify(permits));
    updateStats(permits);
  }, [permits]);

  const updateStats = (data) => {
    const pending = data.filter(p => p.status === 'Menunggu' || p.status === 'Draft').length;
    const approved = data.filter(p => p.status === 'Disetujui').length;
    const highRisk = data.filter(p => p.riskLevel === 'High').length;
    setStats({ pending, approved, highRisk });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      id: null,
      jenis: '',
      lokasi: '',
      deskripsi: '',
      riskLevel: 'Low',
      status: 'Draft',
      approver: '',
      tanggalMulai: new Date().toISOString().split('T')[0],
      tanggalSelesai: '',
      expiry: '',
      namaPekerja: ''
    });
    setEditingId(null);
  };

  const submitIzin = (e) => {
    e.preventDefault();
    if (!form.jenis || !form.lokasi || !form.deskripsi) {
      return alert('Jenis, lokasi, dan deskripsi wajib diisi!');
    }
    if (!form.tanggalMulai || !form.tanggalSelesai) {
      return alert('Tanggal mulai dan selesai wajib diisi!');
    }
    const newPermit = {
      id: editingId || Date.now(),
      ...form,
      status: editingId ? form.status : 'Menunggu',
      pengaju: session.userId,
      tanggalPengajuan: new Date().toISOString()
    };
    if (editingId) {
      setPermits(permits.map(p => p.id === editingId ? newPermit : p));
      const oldStatus = permits.find(p => p.id === editingId)?.status;
      if (oldStatus !== newPermit.status) {
        setNotifications([{ id: Date.now(), message: `Izin ${newPermit.jenis} di ${newPermit.lokasi} status berubah menjadi ${newPermit.status}`, date: new Date().toISOString(), read: false }, ...notifications]);
      }
      setEditingId(null);
    } else {
      setPermits([newPermit, ...permits]);
      setNotifications([{ id: Date.now(), message: `Pengajuan izin baru: ${newPermit.jenis} di ${newPermit.lokasi} oleh ${newPermit.namaPekerja || session.userId}`, date: new Date().toISOString(), read: false }, ...notifications]);
    }
    resetForm();
  };

  const handleEdit = (permit) => {
    setForm(permit);
    setEditingId(permit.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus izin kerja ini?')) {
      setPermits(permits.filter(p => p.id !== id));
    }
  };

  const handleApproval = (id, statusBaru) => {
    setPermits(permits.map(p => p.id === id ? { ...p, status: statusBaru, approver: session.role === 'Admin' ? 'Admin' : session.role } : p));
    const permit = permits.find(p => p.id === id);
    if (permit) {
      setNotifications([{ id: Date.now(), message: `Izin ${permit.jenis} di ${permit.lokasi} ${statusBaru === 'Disetujui' ? 'disetujui' : 'ditolak'} oleh ${session.role}`, date: new Date().toISOString(), read: false }, ...notifications]);
    }
  };

  const filteredPermits = filterStatus === 'semua' ? permits : permits.filter(p => p.status === filterStatus);
  const isAdminOrSupervisor = session.role === 'Admin' || session.role === 'Supervisor';
  const shareMessage = `Izin Kerja JSMS\nTotal izin: ${permits.length}\nMenunggu: ${stats.pending}\nDisetujui: ${stats.approved}\nHigh Risk: ${stats.highRisk}`;

  // Daftar jenis pekerjaan (gabungan dari kedua versi)
  const jenisOptions = ['Hot Work', 'Cold Work', 'Confined Space', 'Electrical', 'Lifting', 'Ketinggian', 'Ruang Terbatas', 'Pengelasan', 'Listrik', 'Pengeboran', 'Lainnya'];

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Header dan Share */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
            📜 Izin Kerja (PTW)
          </h1>
          <p className="text-gray-500">Manajemen perizinan pekerjaan berisiko tinggi</p>
        </div>
        <ShareButton title="Izin Kerja JSMS" text={shareMessage} buttonText="Bagikan Izin" />
      </div>

      {/* Kartu Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-yellow-100 rounded-2xl p-5 text-center shadow-md">
          <div className="text-3xl font-bold text-yellow-700">{stats.pending}</div>
          <div className="text-yellow-600 font-semibold">Menunggu / Draft</div>
        </div>
        <div className="bg-green-100 rounded-2xl p-5 text-center shadow-md">
          <div className="text-3xl font-bold text-green-700">{stats.approved}</div>
          <div className="text-green-600 font-semibold">Disetujui</div>
        </div>
        <div className="bg-red-100 rounded-2xl p-5 text-center shadow-md">
          <div className="text-3xl font-bold text-red-700">{stats.highRisk}</div>
          <div className="text-red-600 font-semibold">High Risk</div>
        </div>
      </div>

      {/* Form Input */}
      <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{editingId ? 'Edit Izin Kerja' : 'Ajukan Izin Kerja Baru'}</h2>
        <form onSubmit={submitIzin} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold mb-1">Jenis Pekerjaan *</label>
              <select name="jenis" value={form.jenis} onChange={handleChange} className="w-full p-3 border rounded-xl" required>
                <option value="">Pilih Jenis</option>
                {jenisOptions.map(j => <option key={j}>{j}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Lokasi *</label>
              <input type="text" name="lokasi" value={form.lokasi} onChange={handleChange} className="w-full p-3 border rounded-xl" required />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tanggal Mulai *</label>
              <input type="date" name="tanggalMulai" value={form.tanggalMulai} onChange={handleChange} className="w-full p-3 border rounded-xl" required />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tanggal Selesai *</label>
              <input type="date" name="tanggalSelesai" value={form.tanggalSelesai} onChange={handleChange} className="w-full p-3 border rounded-xl" required />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tanggal Kadaluarsa (opsional)</label>
              <input type="date" name="expiry" value={form.expiry} onChange={handleChange} className="w-full p-3 border rounded-xl" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Nama Pekerja / Kontraktor</label>
              <input type="text" name="namaPekerja" value={form.namaPekerja} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="Nama pelaksana" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tingkat Risiko</label>
              <select name="riskLevel" value={form.riskLevel} onChange={handleChange} className="w-full p-3 border rounded-xl">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Approver (jika diketahui)</label>
              <input type="text" name="approver" value={form.approver} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="Nama approver" />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold mb-1">Deskripsi Pekerjaan & Kontrol Risiko *</label>
              <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} rows="3" className="w-full p-3 border rounded-xl" required />
            </div>
            {isAdminOrSupervisor && editingId && (
              <div>
                <label className="block font-semibold mb-1">Status (Admin/Supervisor)</label>
                <select name="status" value={form.status} onChange={handleChange} className="w-full p-3 border rounded-xl">
                  <option>Menunggu</option>
                  <option>Disetujui</option>
                  <option>Ditolak</option>
                  <option>Selesai</option>
                </select>
              </div>
            )}
          </div>
          <div className="flex gap-4 pt-4">
            <button type="submit" className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition">
              {editingId ? 'Update Izin' : 'Ajukan Izin'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="flex-1 bg-gray-500 text-white py-3 rounded-xl font-bold hover:bg-gray-600 transition">
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Filter Status */}
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {['semua', 'Menunggu', 'Disetujui', 'Ditolak', 'Selesai', 'Draft'].map(st => (
            <button key={st} onClick={() => setFilterStatus(st)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              filterStatus === st ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}>
              {st === 'semua' ? 'Semua' : st}
            </button>
          ))}
        </div>
        <div className="text-sm text-gray-500">Total: {permits.length} izin</div>
      </div>

      {/* Tabel Izin */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {permits.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">📄</span>
            <h3 className="text-2xl font-bold text-gray-600">Belum ada Izin Kerja</h3>
            <p className="text-gray-400">Buat PTW pertama Anda menggunakan form di atas</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
                <tr>
                  <th className="p-3 text-left">Jenis</th>
                  <th className="p-3 text-left">Lokasi</th>
                  <th className="p-3 text-left">Tanggal</th>
                  <th className="p-3 text-left">Pekerja</th>
                  <th className="p-3 text-center">Risk</th>
                  <th className="p-3 text-center">Status</th>
                  <th className="p-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredPermits.map(permit => (
                  <tr key={permit.id} className="border-t hover:bg-gray-50 transition">
                    <td className="p-3 font-medium">{permit.jenis}</td>
                    <td className="p-3">{permit.lokasi}</td>
                    <td className="p-3">{permit.tanggalMulai} s/d {permit.tanggalSelesai}</td>
                    <td className="p-3">{permit.namaPekerja || '-'}</td>
                    <td className="p-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        permit.riskLevel === 'High' ? 'bg-red-200 text-red-800' :
                        permit.riskLevel === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'
                      }`}>
                        {permit.riskLevel}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        permit.status === 'Disetujui' ? 'bg-green-200 text-green-800' :
                        permit.status === 'Ditolak' ? 'bg-red-200 text-red-800' :
                        permit.status === 'Selesai' ? 'bg-blue-200 text-blue-800' : 'bg-yellow-200 text-yellow-800'
                      }`}>
                        {permit.status}
                      </span>
                    </td>
                    <td className="p-3 text-center whitespace-nowrap">
                      <button onClick={() => handleEdit(permit)} className="text-blue-600 hover:underline mr-2">Edit</button>
                      {isAdminOrSupervisor && (permit.status === 'Menunggu' || permit.status === 'Draft') && (
                        <>
                          <button onClick={() => handleApproval(permit.id, 'Disetujui')} className="text-green-600 hover:underline mr-2">Setujui</button>
                          <button onClick={() => handleApproval(permit.id, 'Ditolak')} className="text-red-600 hover:underline mr-2">Tolak</button>
                        </>
                      )}
                      <button onClick={() => handleDelete(permit.id)} className="text-gray-600 hover:underline">Hapus</button>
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

export default IzinKerja;