import React, { useState, useEffect, useRef } from 'react';

const QuickSafetyChecklist = () => {
  const [checklists, setChecklists] = useState([]);
  const [formData, setFormData] = useState({
    template: 'Daily Patrol',
    location: '',
    latitude: '',
    longitude: '',
    photos: [],
    items: [],
    reporter: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [editingId, setEditingId] = useState(null);
  const [stats, setStats] = useState({ completed: 0, failed: 0, total: 0 });
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Checklist templates for field use
  const templates = {
    'Daily Patrol': [
      'Peralatan APD lengkap & serviceable',
      'Peralatan kerja inspected & tagged',
      'Hazard controls in place (barricade/signage)',
      'Emergency equipment accessible',
      'Work area housekeeping OK',
      'JSA/Toolbox conducted'
    ],
    'Equipment Check': [
      'Oil level OK',
      'Fuel level sufficient',
      'Tires/Tracks condition good',
      'Brakes & controls functional',
      'Safety guards installed',
      'Hour meter reading'
    ],
    'PPE Inspection': [
      'Helmet condition OK',
      'Safety glasses clean',
      'Hearing protection serviceable',
      'Gloves appropriate for task',
      'Safety boots good condition',
      'Harness & lanyard inspected'
    ],
    'JSA Toolbox': [
      'Job steps identified',
      'Hazards per step listed',
      'Controls specified',
      'Team briefed & signed',
      'Emergency plan reviewed',
      'Permit verified'
    ]
  };

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('jsms_checklists');
    if (stored) {
      const data = JSON.parse(stored);
      setChecklists(data);
      updateStats(data);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('jsms_checklists', JSON.stringify(checklists));
    updateStats(checklists);
  }, [checklists]);

  const updateStats = (data) => {
    let completed = 0, failed = 0, total = 0;
    data.forEach(cl => {
      cl.items.forEach(item => {
        total++;
        if (item.checked) completed++;
        else failed++;
      });
    });
    setStats({ completed, failed, total });
  };

  const handleTemplateChange = (template) => {
    setFormData({
      ...formData,
      template,
      items: templates[template].map(name => ({ name, checked: false, photo: null, note: '' }))
    });
  };

  const toggleItem = (index, checked) => {
    const newItems = [...formData.items];
    newItems[index].checked = checked;
    setFormData({ ...formData, items: newItems });
  };

  const capturePhoto = async (itemIndex) => {
    try {
      // Request camera permission & start stream
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      videoRef.current.srcObject = stream;
      await new Promise(r => videoRef.current.onloadedmetadata = r);

      // Capture frame
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);

      const photoData = canvas.toDataURL('image/jpeg', 0.8);
      
      // Stop stream
      stream.getTracks().forEach(track => track.stop());

      // Update item photo
      const newItems = [...formData.items];
      newItems[itemIndex].photo = photoData;
      setFormData({ ...formData, items: newItems });

    } catch (err) {
      alert('Camera access denied or unavailable: ' + err.message);
    }
  };

  const getGPS = () => {
    navigator.geolocation.getCurrentPosition(
      pos => {
        setFormData({
          ...formData,
          location: `GPS: ${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        });
      },
      err => alert('GPS access denied: ' + err.message),
      { enableHighAccuracy: true }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const passRate = formData.items.filter(i => i.checked).length / formData.items.length;
    if (passRate < 0.8) return alert('Minimal 80% pass rate required!');

    const newChecklist = {
      ...formData,
      id: editingId || Date.now(),
      passRate: Math.round(passRate * 100),
      timestamp: new Date().toISOString()
    };

    if (editingId) {
      setChecklists(prev => prev.map(c => c.id === editingId ? newChecklist : c));
    } else {
      setChecklists([newChecklist, ...checklists]);
    }
    setFormData({
      template: 'Daily Patrol', location: '', latitude: '', longitude: '',
      photos: [], items: [], reporter: '', date: new Date().toISOString().split('T')[0]
    });
    setEditingId(null);
  };

  const handleEdit = (checklist) => {
    setFormData(checklist);
    setEditingId(checklist.id);
  };

  const handleDelete = (id) => {
    setDeletingId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (deletingId) {
      setChecklists(prev => prev.filter(c => c.id !== deletingId));
    }
    setShowDeleteModal(false);
    setDeletingId(null);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setDeletingId(null);
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            📋 Quick Safety Checklist
          </h1>
          <p className="text-gray-600 mt-2">Field-ready inspections with GPS & camera</p>
        </div>
        <div className="grid grid-cols-3 gap-4 p-6 bg-white rounded-2xl shadow-xl text-center">
          <div><div className="text-2xl font-bold text-green-600">{stats.completed}</div><div>Pass</div></div>
          <div><div className="text-2xl font-bold text-red-600">{stats.failed}</div><div>Fail</div></div>
          <div><div className="text-2xl font-bold text-blue-600">{stats.total}</div><div>Total</div></div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border">
        <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit' : 'New'} Checklist</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <select
            value={formData.template}
            onChange={e => handleTemplateChange(e.target.value)}
            className="p-4 border rounded-xl col-span-2 md:col-span-1"
          >
            {Object.keys(templates).map(t => <option key={t}>{t}</option>)}
          </select>
          <div className="space-y-2">
            <input
              value={formData.reporter}
              onChange={e => setFormData({...formData, reporter: e.target.value})}
              placeholder="Nama Petugas"
              className="w-full p-4 border rounded-xl"
              required
            />
            <button type="button" onClick={getGPS} className="w-full bg-blue-500 text-white py-3 px-4 rounded-xl font-bold hover:bg-blue-600">
              📍 Get GPS Location
            </button>
            {formData.location && (
              <div className="p-3 bg-green-50 rounded-xl text-sm text-green-800">
                📍 {formData.location}
              </div>
            )}
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {formData.items.map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
              <label className="flex items-center gap-3 flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={e => toggleItem(index, e.target.checked)}
                  className="w-6 h-6 rounded border-gray-300"
                />
                <span className="text-lg font-medium truncate">{item.name}</span>
              </label>
              <button
                type="button"
                onClick={() => capturePhoto(index)}
                className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all text-sm"
                title="📸 Take Photo"
              >
                📷
              </button>
              {item.photo && (
                <img src={item.photo} alt="Evidence" className="w-16 h-16 rounded-lg object-cover shadow-md" />
              )}
              <textarea
                value={item.note}
                onChange={e => {
                  const newItems = [...formData.items];
                  newItems[index].note = e.target.value;
                  setFormData({...formData, items: newItems});
                }}
                placeholder="Catatan"
                className="flex-1 p-2 border rounded-lg text-sm resize-none"
                rows="2"
              />
            </div>
          ))}
        </div>

        <div className="flex gap-4 mt-8 pt-6 border-t">
          <button type="submit" className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 rounded-xl font-bold shadow-xl hover:shadow-2xl">
            ✅ Complete & Save ({Math.round((formData.items.filter(i => i.checked).length / formData.items.length) * 100)}% Pass)
          </button>
          {editingId && (
            <button type="button" onClick={() => setEditingId(null)} className="flex-1 bg-gray-500 text-white py-4 rounded-xl font-bold">
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Camera Preview (hidden) */}
      <div style={{ display: 'none' }}>
        <video ref={videoRef} autoPlay muted playsInline />
        <canvas ref={canvasRef} />
      </div>

      {/* Recent Checklists Table */}
      {checklists.length > 0 && (
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border">
          <h3 className="p-6 text-xl font-bold bg-gradient-to-r from-gray-50 to-gray-100">Recent Checklists</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="p-4 text-left font-bold">Template</th>
                  <th className="p-4 text-left font-bold">Location</th>
                  <th className="p-4 font-bold">Pass Rate</th>
                  <th className="p-4 font-bold">Oleh</th>
                  <th className="p-4 font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {checklists.slice(0, 10).map((checklist) => (
                  <tr key={checklist.id} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-semibold">{checklist.template}</td>
                    <td className="p-4 text-sm max-w-xs truncate" title={checklist.location}>{checklist.location}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full font-bold ${
                        checklist.passRate >= 90 ? 'bg-green-200 text-green-800' :
                        checklist.passRate >= 80 ? 'bg-yellow-200 text-yellow-800' : 'bg-red-200 text-red-800'
                      }`}>
                        {checklist.passRate}%
                      </span>
                    </td>
                    <td className="p-4">{checklist.reporter}</td>
                    <td className="p-4 space-x-2">
                      <button onClick={() => handleEdit(checklist)} className="text-blue-600 hover:underline">Edit</button>
                      <button onClick={() => handleDelete(checklist.id)} className="text-red-600 hover:underline">Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {checklists.length === 0 && (
        <div className="text-center py-20 bg-gradient-to-br from-blue-50 to-green-50 rounded-3xl shadow-xl">
          <span className="text-6xl mb-6">✅</span>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">No checklists yet</h3>
          <p className="text-gray-600 mb-8">Pilih template dan mulai inspeksi lapangan pertama!</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {Object.keys(templates).map(t => (
              <button
                key={t}
                onClick={() => handleTemplateChange(t)}
                className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-transparent hover:border-blue-300"
              >
                <div className="text-2xl mb-2">📋</div>
                <div className="font-bold text-sm">{t}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚠️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Hapus Checklist?</h3>
              <p className="text-gray-600">Data checklist ini akan dihapus permanen dan tidak dapat dipulihkan.</p>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-500 text-white py-3 px-6 rounded-xl font-bold hover:bg-red-600 shadow-lg transition-all"
              >
                Ya, Hapus
              </button>
              <button
                onClick={cancelDelete}
                className="flex-1 bg-gray-200 text-gray-900 py-3 px-6 rounded-xl font-bold hover:bg-gray-300 transition-all"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickSafetyChecklist;
