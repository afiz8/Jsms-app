import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';
import { 
  FaSearch, FaFilter, FaSortAmountDown, FaSortAmountUp, 
  FaPlus, FaEdit, FaTrash, FaTimes, FaExclamationTriangle,
  FaCheckCircle, FaClock, FaSave, FaRedoAlt
} from 'react-icons/fa';
import ShareButton from '../components/ShareButton';

const HazardHub = () => {
  const { session } = useContext(UserContext);
  
  // State untuk data hazard
  const [hazards, setHazards] = useState([]);
  const [filteredHazards, setFilteredHazards] = useState([]);
  
  // State untuk form
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Keselamatan',
    location: '',
    department: '',
    riskLevel: 'Medium',
    status: 'Open',
    description: '',
    mitigation: '',
    reportedDate: new Date().toISOString().split('T')[0],
    reportedBy: session.userId || '',
    imageUrl: ''
  });
  
  // State untuk filter & sort
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // Opsi untuk dropdown
  const categories = ['Keselamatan', 'Kesehatan', 'Lingkungan', 'Kebakaran', 'Alat Berat', 'Listrik', 'Kimia'];
  const riskLevels = ['Low', 'Medium', 'High', 'Critical'];
  const statusOptions = ['Open', 'In Progress', 'Mitigated', 'Closed'];
  const departments = ['Produksi', 'Maintenance', 'Logistik', 'Teknik', 'Administrasi', 'Semua Site'];
  
  // Load data dari localStorage
  useEffect(() => {
    const stored = localStorage.getItem('jsms_hazard_register');
    if (stored) {
      setHazards(JSON.parse(stored));
    } else {
      // Data sample untuk demo
      const sampleHazards = [
        {
          id: 1,
          name: 'Kebocoran Pipa Gas',
          category: 'Kimia',
          location: 'Area Produksi',
          department: 'Produksi',
          riskLevel: 'High',
          status: 'In Progress',
          description: 'Terdeteksi kebocoran kecil pada pipa gas utama',
          mitigation: 'Segera perbaiki dan pasang sensor kebocoran',
          reportedDate: '2025-03-20',
          reportedBy: 'Admin',
          imageUrl: ''
        },
        {
          id: 2,
          name: 'APD Tidak Lengkap',
          category: 'Keselamatan',
          location: 'Gudang Bahan',
          department: 'Logistik',
          riskLevel: 'Medium',
          status: 'Open',
          description: 'Beberapa pekerja tidak menggunakan helm dan sepatu safety',
          mitigation: 'Sosialisasi ulang dan tilang ringan',
          reportedDate: '2025-04-05',
          reportedBy: 'Admin',
          imageUrl: ''
        },
        {
          id: 3,
          name: 'Kebisingan Mesin',
          category: 'Kesehatan',
          location: 'Ruang Produksi',
          department: 'Maintenance',
          riskLevel: 'Medium',
          status: 'Mitigated',
          description: 'Mesin tua menimbulkan kebisingan diatas ambang batas',
          mitigation: 'Pemasangan peredam suara dan jadwal perawatan rutin',
          reportedDate: '2025-03-28',
          reportedBy: 'Admin',
          imageUrl: ''
        }
      ];
      setHazards(sampleHazards);
      localStorage.setItem('jsms_hazard_register', JSON.stringify(sampleHazards));
    }
  }, []);
  
  // Simpan ke localStorage setiap data berubah
  useEffect(() => {
    if (hazards.length > 0) {
      localStorage.setItem('jsms_hazard_register', JSON.stringify(hazards));
    }
    applyFiltersAndSort();
  }, [hazards, filterCategory, filterRisk, filterStatus, searchTerm, sortBy, sortOrder]);
  
  // Fungsi untuk filter dan sorting
  const applyFiltersAndSort = () => {
    let filtered = [...hazards];
    
    // Filter kategori
    if (filterCategory !== 'all') {
      filtered = filtered.filter(h => h.category === filterCategory);
    }
    
    // Filter risiko
    if (filterRisk !== 'all') {
      filtered = filtered.filter(h => h.riskLevel === filterRisk);
    }
    
    // Filter status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(h => h.status === filterStatus);
    }
    
    // Filter pencarian (nama, lokasi, deskripsi)
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(h => 
        h.name.toLowerCase().includes(term) ||
        h.location.toLowerCase().includes(term) ||
        h.description.toLowerCase().includes(term)
      );
    }
    
    // Sorting
    filtered.sort((a, b) => {
      let valA, valB;
      switch(sortBy) {
        case 'name':
          valA = a.name;
          valB = b.name;
          break;
        case 'risk':
          const riskOrder = { 'Low': 1, 'Medium': 2, 'High': 3, 'Critical': 4 };
          valA = riskOrder[a.riskLevel];
          valB = riskOrder[b.riskLevel];
          break;
        case 'date':
          valA = new Date(a.reportedDate);
          valB = new Date(b.reportedDate);
          break;
        default:
          valA = a.name;
          valB = b.name;
      }
      if (sortOrder === 'asc') {
        return valA > valB ? 1 : -1;
      } else {
        return valA < valB ? 1 : -1;
      }
    });
    
    setFilteredHazards(filtered);
  };
  
  // Handle form input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      category: 'Keselamatan',
      location: '',
      department: '',
      riskLevel: 'Medium',
      status: 'Open',
      description: '',
      mitigation: '',
      reportedDate: new Date().toISOString().split('T')[0],
      reportedBy: session.userId || '',
      imageUrl: ''
    });
    setEditingId(null);
  };
  
  // Submit form (tambah/edit)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.location) {
      alert('Nama bahaya dan lokasi wajib diisi!');
      return;
    }
    
    if (editingId) {
      // Edit data
      setHazards(hazards.map(h => h.id === editingId ? { ...formData, id: editingId } : h));
      setEditingId(null);
    } else {
      // Tambah data baru
      const newHazard = {
        ...formData,
        id: Date.now(),
        reportedDate: new Date().toISOString().split('T')[0],
        reportedBy: session.userId || 'Admin'
      };
      setHazards([newHazard, ...hazards]);
    }
    resetForm();
    setShowForm(false);
  };
  
  // Edit hazard
  const handleEdit = (hazard) => {
    setFormData(hazard);
    setEditingId(hazard.id);
    setShowForm(true);
  };
  
  // Delete hazard
  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data bahaya ini?')) {
      setHazards(hazards.filter(h => h.id !== id));
    }
  };
  
  // Toggle sort order
  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };
  
  // Reset semua filter
  const resetFilters = () => {
    setFilterCategory('all');
    setFilterRisk('all');
    setFilterStatus('all');
    setSearchTerm('');
    setSortBy('date');
    setSortOrder('desc');
  };
  
  // Helper untuk warna badge
  const getRiskBadgeClass = (risk) => {
    const classes = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-orange-100 text-orange-800',
      'Critical': 'bg-red-100 text-red-800'
    };
    return classes[risk] || 'bg-gray-100 text-gray-800';
  };
  
  const getStatusBadgeClass = (status) => {
    const classes = {
      'Open': 'bg-red-100 text-red-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      'Mitigated': 'bg-yellow-100 text-yellow-800',
      'Closed': 'bg-green-100 text-green-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  };
  
  const getRiskIcon = (risk) => {
    switch(risk) {
      case 'Low': return <FaCheckCircle className="text-green-500" />;
      case 'Medium': return <FaClock className="text-yellow-500" />;
      case 'High': return <FaExclamationTriangle className="text-orange-500" />;
      case 'Critical': return <FaExclamationTriangle className="text-red-500" />;
      default: return <FaExclamationTriangle className="text-gray-500" />;
    }
  };
  
  // Data untuk share message
  const shareMessage = `Hazard Hub JSMS\nTotal bahaya: ${hazards.length}\nOpen: ${hazards.filter(h => h.status === 'Open').length}\nHigh Risk: ${hazards.filter(h => h.riskLevel === 'High' || h.riskLevel === 'Critical').length}`;
  
  return (
    <div className="p-6 space-y-6">
      {/* Header dengan Share Button */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">⚠️ Hazard Hub</h1>
          <p className="text-gray-500 dark:text-gray-400">Kelola dan pantau semua potensi bahaya di lingkungan kerja</p>
        </div>
        <div className="flex gap-3">
          <ShareButton title="Hazard Hub JSMS" text={shareMessage} buttonText="Bagikan Data" />
          <button 
            onClick={() => { resetForm(); setShowForm(true); }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FaPlus /> Tambah Bahaya
          </button>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-gray-500">Total Bahaya</p><p className="text-2xl font-bold">{hazards.length}</p></div>
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full"><FaExclamationTriangle className="text-blue-600" /></div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-gray-500">Open</p><p className="text-2xl font-bold">{hazards.filter(h => h.status === 'Open').length}</p></div>
            <div className="bg-red-100 dark:bg-red-900 p-3 rounded-full"><FaExclamationTriangle className="text-red-600" /></div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-gray-500">High Risk</p><p className="text-2xl font-bold">{hazards.filter(h => h.riskLevel === 'High' || h.riskLevel === 'Critical').length}</p></div>
            <div className="bg-orange-100 dark:bg-orange-900 p-3 rounded-full"><FaExclamationTriangle className="text-orange-600" /></div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-gray-500">Mitigated</p><p className="text-2xl font-bold">{hazards.filter(h => h.status === 'Mitigated' || h.status === 'Closed').length}</p></div>
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full"><FaCheckCircle className="text-green-600" /></div>
          </div>
        </div>
      </div>
      
      {/* Filter & Sort Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow">
        <div className="p-4 border-b flex flex-wrap justify-between items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari bahaya..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            />
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 border rounded-lg flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <FaFilter /> Filter
            </button>
            <div className="flex items-center gap-2 border rounded-lg px-3 py-1">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none"
              >
                <option value="date">Tanggal</option>
                <option value="name">Nama</option>
                <option value="risk">Tingkat Risiko</option>
              </select>
              <button onClick={toggleSortOrder} className="p-1">
                {sortOrder === 'asc' ? <FaSortAmountUp /> : <FaSortAmountDown />}
              </button>
            </div>
            <button onClick={resetFilters} className="px-3 py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <FaRedoAlt />
            </button>
          </div>
        </div>
        
        {/* Filter Panel */}
        {showFilters && (
          <div className="p-4 border-b grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Kategori</label>
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full p-2 border rounded-lg dark:bg-gray-700"
              >
                <option value="all">Semua Kategori</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tingkat Risiko</label>
              <select 
                value={filterRisk} 
                onChange={(e) => setFilterRisk(e.target.value)}
                className="w-full p-2 border rounded-lg dark:bg-gray-700"
              >
                <option value="all">Semua Risiko</option>
                {riskLevels.map(risk => <option key={risk} value={risk}>{risk}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full p-2 border rounded-lg dark:bg-gray-700"
              >
                <option value="all">Semua Status</option>
                {statusOptions.map(status => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>
      
      {/* Hazard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHazards.map(hazard => (
          <div key={hazard.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  {getRiskIcon(hazard.riskLevel)}
                  {hazard.name}
                </h3>
                <div className="flex gap-1">
                  <button 
                    onClick={() => handleEdit(hazard)}
                    className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <FaEdit />
                  </button>
                  <button 
                    onClick={() => handleDelete(hazard.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded-full text-xs ${getRiskBadgeClass(hazard.riskLevel)}">{hazard.riskLevel}</span>
                  <span className="px-2 py-1 rounded-full text-xs ${getStatusBadgeClass(hazard.status)}">{hazard.status}</span>
                  <span className="px-2 py-1 rounded-full text-xs bg-gray-100 dark:bg-gray-700">{hazard.category}</span>
                </div>
                <p><span className="font-medium">Lokasi:</span> {hazard.location}</p>
                <p><span className="font-medium">Departemen:</span> {hazard.department}</p>
                <p><span className="font-medium">Deskripsi:</span> {hazard.description.substring(0, 80)}...</p>
                <p><span className="font-medium">Mitigasi:</span> {hazard.mitigation.substring(0, 60)}...</p>
                <p className="text-xs text-gray-500">Dilaporkan: {hazard.reportedDate} oleh {hazard.reportedBy}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredHazards.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
          <FaExclamationTriangle className="text-6xl text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Tidak ada data bahaya yang ditemukan.</p>
          <button onClick={() => { resetForm(); setShowForm(true); }} className="mt-4 text-blue-600 hover:underline">Tambah bahaya baru</button>
        </div>
      )}
      
      {/* Modal Form Tambah/Edit Hazard */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-white dark:bg-gray-800 p-4 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold">{editingId ? 'Edit Bahaya' : 'Tambah Bahaya Baru'}</h2>
              <button onClick={() => { setShowForm(false); resetForm(); }} className="text-gray-500 hover:text-gray-700">
                <FaTimes size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Bahaya *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full p-2 border rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Kategori</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} className="w-full p-2 border rounded-lg">
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Lokasi *</label>
                  <input type="text" name="location" value={formData.location} onChange={handleInputChange} className="w-full p-2 border rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Departemen</label>
                  <select name="department" value={formData.department} onChange={handleInputChange} className="w-full p-2 border rounded-lg">
                    {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tingkat Risiko</label>
                  <select name="riskLevel" value={formData.riskLevel} onChange={handleInputChange} className="w-full p-2 border rounded-lg">
                    {riskLevels.map(risk => <option key={risk} value={risk}>{risk}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange} className="w-full p-2 border rounded-lg">
                    {statusOptions.map(status => <option key={status} value={status}>{status}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Deskripsi</label>
                  <textarea name="description" value={formData.description} rows={3} onChange={handleInputChange} className="w-full p-2 border rounded-lg"></textarea>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Mitigasi / Tindakan</label>
                  <textarea name="mitigation" value={formData.mitigation} rows={2} onChange={handleInputChange} className="w-full p-2 border rounded-lg"></textarea>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="px-4 py-2 border rounded-lg">Batal</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2">
                  <FaSave /> {editingId ? 'Update' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HazardHub;