import React, { useState, useEffect } from 'react';

const SafetyMoments = () => {
  const [moments, setMoments] = useState([]);
  const [form, setForm] = useState({ id: null, title: '', message: '', date: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('jsms_safety_moments');
    if (stored) setMoments(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('jsms_safety_moments', JSON.stringify(moments));
  }, [moments]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title) return alert('Judul harus diisi');
    if (editingId) {
      setMoments(moments.map(m => m.id === editingId ? { ...form, id: editingId } : m));
      setEditingId(null);
    } else {
      setMoments([{ ...form, id: Date.now(), date: new Date().toISOString().split('T')[0] }, ...moments]);
    }
    setForm({ id: null, title: '', message: '', date: '' });
  };

  const handleEdit = (m) => { setForm(m); setEditingId(m.id); };
  const handleDelete = (id) => { if (window.confirm('Hapus safety moment?')) setMoments(moments.filter(m => m.id !== id)); };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Safety Moments</h1>
      <div className="bg-white p-4 rounded shadow">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="title" placeholder="Judul" value={form.title} onChange={handleChange} className="border p-2 rounded w-full" required />
          <textarea name="message" placeholder="Pesan keselamatan" value={form.message} onChange={handleChange} className="border p-2 rounded w-full" rows="3" />
          <div className="flex gap-3">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editingId ? 'Update' : 'Simpan'}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ id: null, title: '', message: '', date: '' }); }} className="bg-gray-500 text-white px-4 py-2 rounded">Batal</button>}
          </div>
        </form>
      </div>
      <div className="space-y-4">
        {moments.map(m => (
          <div key={m.id} className="bg-white p-4 rounded shadow border-l-4 border-yellow-400">
            <div className="flex justify-between"><h3 className="font-bold">{m.title}</h3><div><button onClick={() => handleEdit(m)} className="text-blue-600 mr-2">Edit</button><button onClick={() => handleDelete(m.id)} className="text-red-600">Hapus</button></div></div>
            <p className="text-gray-600 mt-2">{m.message}</p>
            <p className="text-xs text-gray-400 mt-2">{m.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default SafetyMoments;