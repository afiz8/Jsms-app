import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FaPlus, FaEdit, FaTrash, FaExclamationTriangle } from 'react-icons/fa';

const NearMiss = () => {
  const { session, notifications, setNotifications } = useContext(UserContext);
  const [nearMisses, setNearMisses] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Near Miss',
    severity: 'Low',
    description: '',
    location: '',
    reporter: session.loggedIn ? session.role : 'Anonymous',
    date: new Date().toISOString().split('T')[0]
  });
  const [editingId, setEditingId] = useState(null);

  // Load/Save to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('jsms_near_miss');
    if (saved) {
      setNearMisses(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('jsms_near_miss', JSON.stringify(nearMisses));
  }, [nearMisses]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingId) {
      // Update
      setNearMisses(nearMisses.map(nm => nm.id === editingId ? { ...formData, id: editingId } : nm));
      setEditingId(null);
    } else {
      // Add new
      const newNearMiss = { ...formData, id: Date.now() };
      setNearMisses([newNearMiss, ...nearMisses]);
      // Add notification
      setNotifications([{ id: Date.now(), message: `Near Miss baru: ${formData.title}`, date: new Date().toISOString(), read: false }, ...notifications]);
    }
    // Reset form
    setFormData({ title: '', type: 'Near Miss', severity: 'Low', description: '', location: '', reporter: session.role || 'Anonymous', date: new Date().toISOString().split('T')[0] });
  };

  const handleEdit = (nearMiss) => {
    setFormData(nearMiss);
    setEditingId(nearMiss.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus laporan Near Miss ini?')) {
      setNearMisses(nearMisses.filter(nm => nm.id !== id));
    }
  };

  // Stats for chart
  const chartData = [
    { name: 'Low', value: nearMisses.filter(nm => nm.severity === 'Low').length },
    { name: 'Medium', value: nearMisses.filter(nm => nm.severity === 'Medium').length },
    { name: 'High', value: nearMisses.filter(nm => nm.severity === 'High').length }
  ];

  const totalNearMiss = nearMisses.length;
  const highRisk = nearMisses.filter(nm => nm.severity === 'High').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <FaExclamationTriangle className="text-3xl text-yellow-500" />
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Near Miss Reporting</h1>
        <div className="ml-auto">
          <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
            {totalNearMiss} Total • {highRisk} High Risk
          </span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <div className="text-3xl font-bold text-yellow-600">{totalNearMiss}</div>
          <div className="text-gray-500">Total Reports</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <div className="text-3xl font-bold text-orange-600">{highRisk}</div>
          <div className="text-gray-500">High Risk</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <div className="text-3xl font-bold text-green-600">
            {totalNearMiss > 0 ? Math.round((nearMisses.filter(nm => nm.severity === 'Low').length / totalNearMiss) * 100) : 0}%
          </div>
          <div className="text-gray-500">Low Risk %</div>
        </div>
      </div>

      {/* Severity Chart */}
      {nearMisses.length > 0 && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Report Form */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/30 p-6 rounded-xl shadow-lg border-2 border-yellow-200">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <FaPlus className="text-yellow-500" />
          {editingId ? 'Edit Report' : 'Laporkan Near Miss'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Judul Kejadian (e.g. Hampir tertindih forklift)"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600"
            required
          />
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:border-gray-600"
          />
          <select
            value={formData.severity}
            onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
            className="p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>
          <input
            type="text"
            placeholder="Lokasi (e.g. Site A - Gudang)"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:border-gray-600"
          />
          <textarea
            placeholder="Deskripsi lengkap kejadian..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows="3"
            className="md:col-span-2 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:border-gray-600"
          />
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-4 px-6 rounded-xl font-bold hover:from-yellow-600 hover:to-orange-600 shadow-lg transition-all">
              {editingId ? 'Update Report' : 'Submit Near Miss'}
            </button>
            {editingId && (
              <button type="button" onClick={() => {
                setEditingId(null);
                setFormData({ title: '', type: 'Near Miss', severity: 'Low', description: '', location: '', reporter: session.role || 'Anonymous', date: new Date().toISOString().split('T')[0] });
              }} className="px-6 py-4 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-all">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Reports List */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Recent Near Miss Reports</h3>
        {nearMisses.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <FaExclamationTriangle className="mx-auto text-6xl text-yellow-300 mb-4" />
            <p>Belum ada laporan Near Miss. Laporkan yang pertama!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {nearMisses.slice(0, 10).map((nearMiss) => (
              <div key={nearMiss.id} className="border-l-4 border-yellow-400 pl-4 bg-gradient-to-r from-yellow-50/50 to-orange-50/50 p-4 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg">{nearMiss.title}</h4>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      nearMiss.severity === 'High' ? 'bg-red-100 text-red-800' :
                      nearMiss.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {nearMiss.severity}
                    </span>
                    <button onClick={() => handleEdit(nearMiss)} className="text-blue-600 hover:text-blue-800 p-1 rounded">
                      <FaEdit />
                    </button>
                    <button onClick={() => handleDelete(nearMiss.id)} className="text-red-600 hover:text-red-800 p-1 rounded">
                      <FaTrash />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{nearMiss.description}</p>
                <div className="text-xs text-gray-500">
                  📍 {nearMiss.location} • 👤 {nearMiss.reporter} • 📅 {nearMiss.date}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NearMiss;

