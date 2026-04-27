import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App.js';




const ManajemenAPD = () => {
  const { notifications, setNotifications } = useContext(UserContext);
  const [apdList, setApdList] = useState([]);
  const [form, setForm] = useState({ nama: '', stok: 0, tanggalKadaluarsa: '', lokasi: '' });
  const [editingId, setEditingId] = useState(null);

  // Load APD from localStorage // FITUR BARU
  useEffect(() => {
    const saved = localStorage.getItem('jsms_apd');
    if (saved) setApdList(JSON.parse(saved));
  }, []);

  // Save to localStorage // FITUR BARU
  useEffect(() => {
    localStorage.setItem('jsms_apd', JSON.stringify(apdList));
  }, [apdList]);

  // Check for auto-notifications // FITUR BARU
  useEffect(() => {
    apdList.forEach(apd => {
      const expiryDate = new Date(apd.tanggalKadaluarsa);
      const daysToExpiry = Math.floor((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
      if (apd.stok === 0) {
        const msg = `Stok ${apd.nama} habis (0)!`;
        if (!notifications.some(n => n.message === msg)) {
          setNotifications(prev => [{ id: Date.now(), message: msg, date: new Date().toISOString(), read: false }, ...prev]);
        }
      } else if (daysToExpiry <= 7 && daysToExpiry > 0) {
        const msg = `${apd.nama} mendekati kadaluarsa (H-${daysToExpiry})`;
        if (!notifications.some(n => n.message === msg)) {
          setNotifications(prev => [{ id: Date.now(), message: msg, date: new Date().toISOString(), read: false }, ...prev]);
        }
      }
    });
  }, [apdList, notifications, setNotifications]);

  const addOrUpdate = (e) => {
    e.preventDefault();
    if (editingId) {
      setApdList(apdList.map(item => item.id === editingId ? { ...form, id: editingId } : item));
      setEditingId(null);
    } else {
      setApdList([...apdList, { ...form, id: Date.now() }]);
    }
    setForm({ nama: '', stok: 0, tanggalKadaluarsa: '', lokasi: '' });
  };

  const editItem = (item) => {
    setForm(item);
    setEditingId(item.id);
  };

  const deleteItem = (id) => {
    setApdList(apdList.filter(item => item.id !== id));
  };

  const getStockColor = (stok) => {
    if (stok > 10) return 'bg-green-100 text-green-800';
    if (stok >= 1) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent text-center">// FITUR BARU: Manajemen APD & Aset K3</h2>
      
      {/* Form */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
        <h3 className="text-2xl font-bold mb-6">{editingId ? 'Edit APD' : 'Tambah APD'}</h3>
        <form onSubmit={addOrUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" placeholder="Nama APD" value={form.nama} onChange={e => setForm({...form, nama: e.target.value})} className="p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-200" required />
          <input type="number" placeholder="Stok" value={form.stok} onChange={e => setForm({...form, stok: +e.target.value})} className="p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-200" min="0" required />
          <input type="date" value={form.tanggalKadaluarsa} onChange={e => setForm({...form, tanggalKadaluarsa: e.target.value})} className="p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-200" required />
          <input type="text" placeholder="Lokasi" value={form.lokasi} onChange={e => setForm({...form, lokasi: e.target.value})} className="p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-orange-200" required />
          <button type="submit" className="md:col-span-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl">
            {editingId ? 'Update' : 'Tambah'}
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
            <tr>
              <th className="p-6 text-left font-bold text-gray-800">Nama APD</th>
              <th className="p-6 text-left font-bold text-gray-800">Stok</th>
              <th className="p-6 text-left font-bold text-gray-800">Kadaluarsa</th>
              <th className="p-6 text-left font-bold text-gray-800">Lokasi</th>
              <th className="p-6 text-left font-bold text-gray-800">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {apdList.map(item => (
              <tr key={item.id} className="hover:bg-gray-50 border-t">
                <td className="p-6 font-medium">{item.nama}</td>
                <td className="p-6">
                  <span className={`px-4 py-2 rounded-full font-bold ${getStockColor(item.stok)}`}>
                    {item.stok}
                  </span>
                </td>
                <td className="p-6">{new Date(item.tanggalKadaluarsa).toLocaleDateString()}</td>
                <td className="p-6">{item.lokasi}</td>
                <td className="p-6">
                  <button onClick={() => editItem(item)} className="bg-blue-500 text-white px-4 py-2 rounded-xl mr-2 hover:bg-blue-600 font-semibold">Edit</button>
                  <button onClick={() => deleteItem(item.id)} className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 font-semibold">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {apdList.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Belum ada data APD. Tambahkan sekarang!
          </div>
        )}
      </div>
    </div>
  );
};

export default ManajemenAPD;

