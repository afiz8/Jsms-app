import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App.js';

const ManajemenKontraktor = () => {
  const { notifications, setNotifications, kontraktorList, setKontraktorList } = useContext(UserContext);
  const [form, setForm] = useState({
    namaPerusahaan: '',
    bidangUsaha: '',
    pic: '',
    nomorKontak: '',
    tanggalMulai: '',
    tanggalAkhir: '',
    statusKualifikasi: 'Terdaftar',
    dokumen: '',
    ratingK3: 5,
    komentarK3: '',
    blacklist: false
  });
  const [editingId, setEditingId] = useState(null);
  const [showInduksi, setShowInduksi] = useState(null);
  const [induksiChecklist, setInduksiChecklist] = useState([]);

  // Checklist materi induksi
  const checklistItems = [
    'Pengenalan Site & Prosedur Umum',
    'K3 Pertamina & JSMS',
    'Identifikasi Bahaya & Pengendalian',
    'APD & Work Permit',
    'Emergency Response & Evakuasi',
    'Penggunaan Alat Berat',
    'Laporan Insiden & Near Miss'
  ];



// Auto notifs for kontraktor // FITUR BARU
  useEffect(() => {
    kontraktorList.forEach(kon => {
      const endDate = new Date(kon.tanggalAkhir);
      const daysLeft = Math.floor((endDate - new Date()) / (1000*60*60*24));
      if (daysLeft === 7 && !kon.blacklist) {
        const msg = `Kontrak ${kon.namaPerusahaan} berakhir H-7!`;
        if (!notifications.some(n => n.message === msg)) {
          setNotifications(prev => [{ id: Date.now(), type: 'kontrak', message: msg, date: new Date().toISOString(), read: false }, ...prev]);
        }
      }
      if (kon.blacklist) {
        const msg = `${kon.namaPerusahaan} masuk daftar hitam!`;
        if (!notifications.some(n => n.message === msg)) {
          setNotifications(prev => [{ id: Date.now(), type: 'blacklist', message: msg, date: new Date().toISOString(), read: false }, ...prev]);
        }
      }
    });
  }, [kontraktorList]);

  const addOrUpdate = (e) => {
    e.preventDefault();
    if (editingId) {
      setKontraktorList(kontraktorList.map(item => item.id === editingId ? { ...form, id: editingId } : item));
      setEditingId(null);
    } else {
      setKontraktorList([...kontraktorList, { ...form, id: Date.now() }]);
    }
    setForm({ namaPerusahaan: '', bidangUsaha: '', pic: '', nomorKontak: '', tanggalMulai: '', tanggalAkhir: '', statusKualifikasi: 'Terdaftar', dokumen: '', ratingK3: 5, komentarK3: '', blacklist: false });
  };

  const editItem = (item) => {
    setForm(item);
    setEditingId(item.id);
  };

  const deleteItem = (id) => {
    setKontraktorList(kontraktorList.filter(item => item.id !== id));
  };

  const toggleInduksi = (kontraktorId) => {
    const kon = kontraktorList.find(k => k.id === kontraktorId);
    if (showInduksi === kontraktorId) {
      setShowInduksi(null);
    } else {
      setShowInduksi(kontraktorId);
      // Init checklist for this kontraktor if not exist
      const existing = induksiChecklist.find(ic => ic.kontraktorId === kontraktorId);
      if (!existing) {
        setInduksiChecklist([...induksiChecklist, { kontraktorId, items: checklistItems.map(item => ({ name: item, checked: false })) }]);
      }
    }
  };

  const updateChecklistItem = (kontraktorId, index, checked) => {
    setInduksiChecklist(induksiChecklist.map(ic => 
      ic.kontraktorId === kontraktorId 
        ? { ...ic, items: ic.items.map((item, i) => i === index ? { ...item, checked } : item) }
        : ic
    ));
  };

  const getStatusColor = (status, blacklist) => {
    if (blacklist) return 'bg-red-100 text-red-800';
    if (status === 'Disetujui') return 'bg-green-100 text-green-800';
    if (status === 'Terdaftar') return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent text-center">// FITUR BARU: Manajemen Kontraktor (CSMS)</h2>
      
      {/* Form CRUD */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
        <h3 className="text-2xl font-bold mb-6">{editingId ? 'Edit Kontraktor' : 'Tambah Kontraktor'}</h3>
        <form onSubmit={addOrUpdate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <input type="text" placeholder="Nama Perusahaan *" value={form.namaPerusahaan} onChange={e => setForm({...form, namaPerusahaan: e.target.value})} className="p-4 border rounded-2xl focus:ring-2 focus:ring-orange-200" required />
          <input type="text" placeholder="Bidang Usaha" value={form.bidangUsaha} onChange={e => setForm({...form, bidangUsaha: e.target.value})} className="p-4 border rounded-2xl focus:ring-2 focus:ring-orange-200" />
          <input type="text" placeholder="PIC" value={form.pic} onChange={e => setForm({...form, pic: e.target.value})} className="p-4 border rounded-2xl focus:ring-2 focus:ring-orange-200" />
          <input type="tel" placeholder="Nomor Kontak" value={form.nomorKontak} onChange={e => setForm({...form, nomorKontak: e.target.value})} className="p-4 border rounded-2xl focus:ring-2 focus:ring-orange-200" />
          <input type="date" value={form.tanggalMulai} onChange={e => setForm({...form, tanggalMulai: e.target.value})} className="p-4 border rounded-2xl focus:ring-2 focus:ring-orange-200" required />
          <input type="date" value={form.tanggalAkhir} onChange={e => setForm({...form, tanggalAkhir: e.target.value})} className="p-4 border rounded-2xl focus:ring-2 focus:ring-orange-200" required />
          <select value={form.statusKualifikasi} onChange={e => setForm({...form, statusKualifikasi: e.target.value})} className="p-4 border rounded-2xl focus:ring-2 focus:ring-orange-200">
            <option>Terdaftar</option>
            <option>Disetujui</option>
            <option>Diblacklist</option>
          </select>
          <input type="file" onChange={e => setForm({...form, dokumen: e.target.files[0]?.name || ''})} className="p-4 border-2 border-dashed rounded-2xl" />
          <select value={form.ratingK3} onChange={e => setForm({...form, ratingK3: +e.target.value})} className="p-4 border rounded-2xl">
            {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
          </select>
          <textarea placeholder="Komentar K3" value={form.komentarK3} onChange={e => setForm({...form, komentarK3: e.target.value})} className="p-4 border rounded-2xl md:col-span-2" rows="2" />
          <label className="flex items-center gap-2 p-4 border rounded-2xl md:col-span-2">
            <input type="checkbox" checked={form.blacklist} onChange={e => setForm({...form, blacklist: e.target.checked})} /> Daftar Hitam (Blacklist)
          </label>
          <button type="submit" className="lg:col-span-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl"> {editingId ? 'Update' : 'Tambah'} </button>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
            <tr>
              <th className="p-6 text-left font-bold text-gray-800">Perusahaan</th>
              <th className="p-6 text-left font-bold text-gray-800">Status</th>
              <th className="p-6 text-left font-bold text-gray-800">Akhir Kontrak</th>
              <th className="p-6 text-left font-bold text-gray-800">Rating K3</th>
              <th className="p-6 text-left font-bold text-gray-800">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {kontraktorList.map(kon => {
              const daysLeft = Math.floor((new Date(kon.tanggalAkhir) - new Date()) / (1000*60*60*24));
              return (
                <tr key={kon.id} className={`hover:bg-gray-50 border-t ${kon.blacklist ? 'bg-red-50' : ''}`}>
                  <td className="p-6 font-bold">{kon.namaPerusahaan}</td>
                  <td className="p-6">
                    <span className={`px-4 py-2 rounded-full font-bold ${getStatusColor(kon.statusKualifikasi, kon.blacklist)}`}>
                      {kon.blacklist ? 'BLACKLIST' : kon.statusKualifikasi}
                    </span>
                  </td>
                  <td className={`p-6 font-semibold ${daysLeft <= 7 ? 'text-red-600' : ''}`}>
                    {new Date(kon.tanggalAkhir).toLocaleDateString()} {daysLeft <= 7 && `(H-${daysLeft})`}
                  </td>
                  <td className="p-6">
                    <span className={`text-2xl ${kon.ratingK3 >= 4 ? 'text-green-600' : kon.ratingK3 >= 3 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {'★'.repeat(kon.ratingK3)}
                    </span>
                  </td>
                  <td className="p-6">
                    <button onClick={() => editItem(kon)} className="bg-blue-500 text-white px-4 py-2 rounded-xl mr-2 hover:bg-blue-600 font-semibold">Edit</button>
                    <button onClick={() => deleteItem(kon.id)} className="bg-red-500 text-white px-4 py-2 rounded-xl mr-2 hover:bg-red-600 font-semibold">Hapus</button>
                    <button onClick={() => toggleInduksi(kon.id)} className="bg-purple-500 text-white px-4 py-2 rounded-xl hover:bg-purple-600 font-semibold">
                      {showInduksi === kon.id ? 'Tutup' : 'Induksi'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {kontraktorList.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Belum ada data kontraktor. Tambahkan sekarang! 🚀
          </div>
        )}
      </div>

      {/* Induksi Modal */}
      {showInduksi && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-96 overflow-y-auto">
            <h3 className="text-2xl font-bold mb-6">📋 Induksi Digital: {kontraktorList.find(k => k.id === showInduksi)?.namaPerusahaan}</h3>
            <div className="space-y-3 mb-6">
              {induksiChecklist
                .find(ic => ic.kontraktorId === showInduksi)
                ?.items.map((item, index) => (
                  <label key={index} className="flex items-center gap-3 p-4 border rounded-2xl hover:bg-gray-50 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={item.checked} 
                      onChange={e => updateChecklistItem(showInduksi, index, e.target.checked)}
                      className="w-5 h-5 text-purple-600 rounded"
                    />
                    <span>{item.name}</span>
                  </label>
                ))}
            </div>
            <button onClick={() => setShowInduksi(null)} className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-4 rounded-2xl font-bold text-xl shadow-xl">
              Simpan & Selesai Induksi
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManajemenKontraktor;

