import React, { useState, useEffect } from 'react';

const Observasi = () => {
  const [observations, setObservations] = useState([]);
  const [formData, setFormData] = useState({
    type: 'Positive',
    description: '',
    location: '',
    observedBy: '',
    date: new Date().toISOString().split('T')[0],
    photo: null
  });
  const [editingId, setEditingId] = useState(null);
  const [stats, setStats] = useState({ positive: 0, negative: 0, total: 0 });

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('jsms_observasi');
    if (stored) setObservations(JSON.parse(stored));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('jsms_observasi', JSON.stringify(observations));
    const pos = observations.filter(o => o.type === 'Positive').length;
    const neg = observations.filter(o => o.type === 'Negative').length;
    setStats({ positive: pos, negative: neg, total: observations.length });
  }, [observations]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description.trim()) return alert('Deskripsi wajib!');
    
    if (editingId !== null) {
      setObservations(obs => obs.map(o => o.id === editingId ? { ...formData, id: editingId } : o));
      setEditingId(null);
    } else {
      const newObs = { ...formData, id: Date.now() };
      setObservations([newObs, ...observations]);
    }
    setFormData({ type: 'Positive', description: '', location: '', observedBy: '', date: new Date().toISOString().split('T')[0], photo: null });
  };

  const handleEdit = (obs) => {
    setFormData(obs);
    setEditingId(obs.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus observasi ini?')) {
      setObservations(obs => obs.filter(o => o.id !== id));
    }
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setFormData({ ...formData, photo: ev.target.result });
      reader.readAsDataURL(file);
    }
  };

  const getGPS = () => {
    navigator.geolocation.getCurrentPosition(
      pos => {
        setFormData({
          ...formData,
          location: `GPS: ${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`
        });
      },
      err => alert('GPS access denied: ' + err.message),
      { enableHighAccuracy: true }
    );
  };

  const captureLivePhoto = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const video = document.createElement('video');
      video.srcObject = stream;
      await new Promise(r => video.onloadedmetadata = r);
      
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      
      const photoData = canvas.toDataURL('image/jpeg', 0.8);
      setFormData({ ...formData, photo: photoData });
      
      stream.getTracks().forEach(track => track.stop());
    } catch (err) {
      alert('Camera access denied: ' + err.message);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          🧑‍🔬 Safety Observations
        </h1>
        <div className="bg-white p-4 rounded-xl shadow-lg">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-green-100 rounded-xl">
              <div className="text-2xl font-bold text-green-700">{stats.positive}</div>
              <div className="text-sm text-green-600">Positive</div>
            </div>
            <div className="p-3 bg-red-100 rounded-xl">
              <div className="text-2xl font-bold text-red-700">{stats.negative}</div>
              <div className="text-sm text-red-600">Negative</div>
            </div>
            <div className="p-3 bg-blue-100 rounded-xl">
              <div className="text-2xl font-bold text-blue-700">{stats.total}</div>
              <div className="text-sm text-blue-600">Total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border">
        <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit' : 'Tambah'} Observasi</h2>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
          >
            <option>Positive</option>
            <option>Negative</option>
            <option>Opportunity</option>
          </select>
          <input
            type="text"
            placeholder="Lokasi"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="p-3 border rounded-xl focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            placeholder="Diobservasi oleh"
            value={formData.observedBy}
            onChange={(e) => setFormData({ ...formData, observedBy: e.target.value })}
            className="p-3 border rounded-xl focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="p-3 border rounded-xl"
          />
          <textarea
            placeholder="Deskripsi observasi (wajib)"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows="3"
            className="md:col-span-2 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 resize-vertical"
            required
          />
          <div className="md:col-span-2 flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all">
              <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
              📁 Upload
            </label>
            <button
              type="button"
              onClick={captureLivePhoto}
              className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all text-sm"
            >
              📷 Live Camera
            </button>
            <button
              type="button"
              onClick={getGPS}
              className="p-3 bg-blue-500 text-white rounded-xl hover:shadow-lg transition-all text-sm flex items-center gap-1"
            >
              📍 GPS
            </button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 px-6 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">
              {editingId ? 'Update' : 'Tambah Observasi'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormData({ type: 'Positive', description: '', location: '', observedBy: '', date: new Date().toISOString().split('T')[0], photo: null });
                }}
                className="flex-1 bg-gray-500 text-white py-3 px-6 rounded-xl font-bold hover:bg-gray-600 transition-all"
              >
                Batal
              </button>
            )}
          </div>
        </form>
        {formData.photo && (
          <div className="mt-4 p-4 bg-blue-50 rounded-xl">
            <img src={formData.photo} alt="Preview" className="max-w-xs max-h-48 rounded-xl shadow-md mx-auto" />
          </div>
        )}
      </div>

      {/* Table */}
      {observations.length > 0 ? (
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="p-4 text-left font-bold">Tipe</th>
                <th className="p-4 text-left font-bold">Deskripsi</th>
                <th className="p-4 text-left font-bold">Lokasi</th>
                <th className="p-4 text-left font-bold">Oleh</th>
                <th className="p-4 text-left font-bold">Tanggal</th>
                <th className="p-4 text-left font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {observations.map((obs) => (
                <tr key={obs.id} className="border-t hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      obs.type === 'Positive' ? 'bg-green-100 text-green-800' :
                      obs.type === 'Negative' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {obs.type}
                    </span>
                  </td>
                  <td className="p-4 max-w-md truncate">{obs.description}</td>
                  <td className="p-4">{obs.location}</td>
                  <td className="p-4">{obs.observedBy}</td>
                  <td className="p-4">{obs.date}</td>
                  <td className="p-4">
                    {obs.photo && <img src={obs.photo} alt="Obs" className="w-12 h-12 rounded object-cover mr-2" />}
                    <button
                      onClick={() => handleEdit(obs)}
                      className="text-blue-600 hover:text-blue-800 mr-2 font-bold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(obs.id)}
                      className="text-red-600 hover:text-red-800 font-bold"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-20 bg-white/50 rounded-3xl shadow-xl">
          <span className="text-6xl mb-4">👀</span>
          <h3 className="text-2xl font-bold mb-2">Belum ada observasi</h3>
          <p className="text-gray-600 mb-6">Mulai dengan menambahkan observasi safety pertama Anda!</p>
        </div>
      )}
    </div>
  );
};

export default Observasi;

