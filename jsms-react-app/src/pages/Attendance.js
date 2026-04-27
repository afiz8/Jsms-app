import React, { useState, useEffect, useContext, useCallback } from 'react';
import { UserContext } from '../App';
import { FaCalendarAlt, FaSearch, FaEdit, FaTrash } from 'react-icons/fa';
import FaceAttendance from '../components/FaceAttendance';

const Attendance = () => {
  const { session, users, notifications, setNotifications } = useContext(UserContext);
  const [attendances, setAttendances] = useState([]);
  const [form, setForm] = useState({
    id: null,
    userId: '',
    userName: '',
    date: new Date().toISOString().split('T')[0],
    checkIn: '',
    checkOut: '',
    status: 'Hadir',
    note: ''
  });
  const [filterDate, setFilterDate] = useState('');
  const [filterStatus, setFilterStatus] = useState('semua');
  const [editingId, setEditingId] = useState(null);

  // Fungsi untuk memuat data dari localStorage
  const loadAttendances = useCallback(() => {
    const stored = localStorage.getItem('jsms_attendance');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setAttendances(data);
      } catch (e) {
        console.error('Parse error:', e);
        setAttendances([]);
      }
    } else {
      setAttendances([]);
    }
  }, []);

  // Muat data saat komponen pertama kali render
  useEffect(() => {
    loadAttendances();
  }, [loadAttendances]);

  // Setiap kali attendances berubah, simpan ke localStorage
  useEffect(() => {
    if (attendances.length > 0) {
      localStorage.setItem('jsms_attendance', JSON.stringify(attendances));
    } else {
      // Jangan hapus, biarkan saja agar tidak error
      localStorage.setItem('jsms_attendance', JSON.stringify([]));
    }
  }, [attendances]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      id: null,
      userId: '',
      userName: '',
      date: new Date().toISOString().split('T')[0],
      checkIn: '',
      checkOut: '',
      status: 'Hadir',
      note: ''
    });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.userId || !form.date) {
      alert('Pilih pekerja dan tanggal!');
      return;
    }
    const user = users.find(u => u.id.toString() === form.userId);
    const userName = user ? user.name : 'Unknown';
    const newAttendance = {
      id: editingId || Date.now(),
      userId: form.userId,
      userName: userName,
      date: form.date,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      status: form.status,
      note: form.note
    };
    let updated;
    if (editingId) {
      updated = attendances.map(a => a.id === editingId ? newAttendance : a);
      setAttendances(updated);
      setEditingId(null);
    } else {
      updated = [newAttendance, ...attendances];
      setAttendances(updated);
      setNotifications([{ id: Date.now(), message: `Absensi baru untuk ${userName} pada ${form.date}`, date: new Date().toISOString(), read: false }, ...notifications]);
    }
    resetForm();
  };

  const handleEdit = (att) => {
    setForm({
      id: att.id,
      userId: att.userId,
      userName: att.userName,
      date: att.date,
      checkIn: att.checkIn,
      checkOut: att.checkOut,
      status: att.status,
      note: att.note
    });
    setEditingId(att.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus data absensi ini?')) {
      const updated = attendances.filter(a => a.id !== id);
      setAttendances(updated);
    }
  };

  const handleCheckIn = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const today = now.toISOString().split('T')[0];
    const existing = attendances.find(a => a.userId === session.userId && a.date === today);
    if (existing) {
      alert('Anda sudah check-in hari ini!');
      return;
    }
    const user = users.find(u => u.id === session.userId);
    if (!user) return;
    const newAttendance = {
      id: Date.now(),
      userId: session.userId,
      userName: user.name,
      date: today,
      checkIn: timeStr,
      checkOut: '',
      status: 'Hadir',
      note: ''
    };
    const updated = [newAttendance, ...attendances];
    setAttendances(updated);
    setNotifications([{ id: Date.now(), message: `Check-in berhasil pada ${timeStr}`, date: new Date().toISOString(), read: false }, ...notifications]);
  };

  const handleCheckOut = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const today = now.toISOString().split('T')[0];
    const index = attendances.findIndex(a => a.userId === session.userId && a.date === today);
    if (index === -1) {
      alert('Anda belum check-in hari ini!');
      return;
    }
    const updated = [...attendances];
    updated[index].checkOut = timeStr;
    setAttendances(updated);
    setNotifications([{ id: Date.now(), message: `Check-out berhasil pada ${timeStr}`, date: new Date().toISOString(), read: false }, ...notifications]);
  };

  let filtered = [...attendances];
  if (filterDate) filtered = filtered.filter(a => a.date === filterDate);
  if (filterStatus !== 'semua') filtered = filtered.filter(a => a.status === filterStatus);
  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  const onFaceSuccess = () => {
    loadAttendances(); // refresh setelah face attendance
    alert('✅ Check-in wajah berhasil!');
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Manajemen Absensi</h1>

      {/* Panel manual check-in/out */}
      {session.loggedIn && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Check-in / Check-out Hari Ini</h2>
          <div className="flex gap-4">
            <button onClick={handleCheckIn} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold">Check-in</button>
            <button onClick={handleCheckOut} className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold">Check-out</button>
          </div>
          <p className="text-sm text-gray-500 mt-2">* Waktu otomatis sesuai jam perangkat Anda.</p>
        </div>
      )}

      {/* Face attendance */}
      {session.loggedIn && (
        <FaceAttendance
          userId={session.userId}
          userName={users.find(u => u.id === session.userId)?.name || 'Pengguna'}
          onSuccess={onFaceSuccess}
        />
      )}

      {/* Form admin/supervisor */}
      {(session.role === 'Admin' || session.role === 'Supervisor') && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Absensi' : 'Tambah Absensi'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Pekerja</label>
              <select name="userId" value={form.userId} onChange={handleChange} className="w-full p-2 border rounded" required>
                <option value="">Pilih Pekerja</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Tanggal</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} className="w-full p-2 border rounded" required />
            </div>
            <div>
              <label className="block font-medium mb-1">Jam Masuk</label>
              <input type="time" name="checkIn" value={form.checkIn} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block font-medium mb-1">Jam Pulang</label>
              <input type="time" name="checkOut" value={form.checkOut} onChange={handleChange} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block font-medium mb-1">Status</label>
              <select name="status" value={form.status} onChange={handleChange} className="w-full p-2 border rounded">
                <option>Hadir</option><option>Izin</option><option>Sakit</option><option>Alpha</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block font-medium mb-1">Catatan (opsional)</label>
              <textarea name="note" value={form.note} onChange={handleChange} rows="2" className="w-full p-2 border rounded"></textarea>
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg">{editingId ? 'Update' : 'Simpan'}</button>
              {editingId && <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-6 py-2 rounded-lg">Batal</button>}
            </div>
          </form>
        </div>
      )}

      {/* Tabel riwayat absensi */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
        <div className="flex flex-wrap gap-4 mb-4 items-center">
          <div className="flex items-center gap-2">
            <FaCalendarAlt />
            <input type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)} className="border rounded p-2" />
            {filterDate && <button onClick={() => setFilterDate('')} className="text-red-500">✕</button>}
          </div>
          <div className="flex items-center gap-2">
            <FaSearch />
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border rounded p-2">
              <option value="semua">Semua Status</option>
              <option>Hadir</option><option>Izin</option><option>Sakit</option><option>Alpha</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="p-2 text-left">Pekerja</th>
                <th className="p-2 text-left">Tanggal</th>
                <th className="p-2 text-left">Masuk</th>
                <th className="p-2 text-left">Pulang</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-left">Catatan</th>
                <th className="p-2 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(att => (
                <tr key={att.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{att.userName}</td>
                  <td className="p-2">{att.date}</td>
                  <td className="p-2">{att.checkIn || '-'}</td>
                  <td className="p-2">{att.checkOut || '-'}</td>
                  <td className="p-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      att.status === 'Hadir' ? 'bg-green-100 text-green-800' :
                      att.status === 'Izin' ? 'bg-blue-100 text-blue-800' :
                      att.status === 'Sakit' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                    }`}>{att.status}</span>
                  </td>
                  <td className="p-2">{att.note}</td>
                  <td className="p-2 text-center">
                    <button onClick={() => handleEdit(att)} className="text-blue-600 mr-2"><FaEdit /></button>
                    <button onClick={() => handleDelete(att.id)} className="text-red-600"><FaTrash /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="7" className="text-center p-4 text-gray-500">Tidak ada data absensi.?</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;