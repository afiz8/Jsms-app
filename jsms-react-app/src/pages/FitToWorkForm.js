import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';
import { FaUserMd, FaHeartbeat, FaStethoscope, FaClipboardList, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';

const FitToWorkForm = () => {
  const { session, assessments, saveAssessment, setNotifications, notifications } = useContext(UserContext);
  const [form, setForm] = useState({
    id: null,
    name: '',
    riskScale: 'Low',
    healthPhysical: 'Yes',
    healthMental: 'Yes',
    apdComplete: false,
    toolsOk: false,
    certValid: false,
    hasJantungDisease: false,
    hasMenularDisease: false
  });
  const [editingId, setEditingId] = useState(null);
  const [localAssessments, setLocalAssessments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load dari localStorage
  useEffect(() => {
    const stored = localStorage.getItem('jsms_assessments');
    if (stored) setLocalAssessments(JSON.parse(stored));
  }, []);

  useEffect(() => {
    setLocalAssessments(assessments);
  }, [assessments]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const calculateStatus = () => {
    const { healthPhysical, healthMental, apdComplete, toolsOk, certValid, hasJantungDisease, hasMenularDisease, riskScale } = form;
    const isHealthy = healthPhysical === 'Yes';
    const isMental = healthMental === 'Yes';
    const allChecks = apdComplete && toolsOk && certValid;
    const noJantung = !hasJantungDisease;
    const noMenular = !hasMenularDisease;

    if (isHealthy && isMental && allChecks && noJantung && noMenular) return 'Fit';
    if (riskScale === 'Low' && (isHealthy || isMental) && allChecks) return 'Fit with Note';
    return 'Unfit';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return alert('Nama karyawan harus diisi');
    const status = calculateStatus();
    const assessmentData = {
      ...form,
      id: editingId || Date.now(),
      date: new Date().toISOString(),
      status
    };
    saveAssessment(assessmentData);
    // Reset form
    setForm({
      id: null,
      name: '',
      riskScale: 'Low',
      healthPhysical: 'Yes',
      healthMental: 'Yes',
      apdComplete: false,
      toolsOk: false,
      certValid: false,
      hasJantungDisease: false,
      hasMenularDisease: false
    });
    setEditingId(null);
    // Notifikasi jika Unfit
    if (status === 'Unfit') {
      setNotifications([
        { id: Date.now(), message: `⚠️ Karyawan ${form.name} dinyatakan UNFIT untuk bekerja. Periksa assessment.`, date: new Date().toISOString(), read: false },
        ...notifications
      ]);
    }
    // Refresh tabel
    const stored = localStorage.getItem('jsms_assessments');
    if (stored) setLocalAssessments(JSON.parse(stored));
  };

  const handleEdit = (item) => {
    setForm({
      id: item.id,
      name: item.name,
      riskScale: item.riskScale,
      healthPhysical: item.healthPhysical,
      healthMental: item.healthMental,
      apdComplete: item.apdComplete,
      toolsOk: item.toolsOk,
      certValid: item.certValid,
      hasJantungDisease: item.hasJantungDisease,
      hasMenularDisease: item.hasMenularDisease
    });
    setEditingId(item.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus assessment ini?')) {
      const updated = localAssessments.filter(item => item.id !== id);
      setLocalAssessments(updated);
      localStorage.setItem('jsms_assessments', JSON.stringify(updated));
    }
  };

  const filteredAssessments = localAssessments.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Statistik
  const totalAssessments = localAssessments.length;
  const fitCount = localAssessments.filter(a => a.status === 'Fit').length;
  const fitWithNoteCount = localAssessments.filter(a => a.status === 'Fit with Note').length;
  const unfitCount = localAssessments.filter(a => a.status === 'Unfit').length;
  const fitPercentage = totalAssessments ? Math.round((fitCount / totalAssessments) * 100) : 0;

  const getStatusBadge = (status) => {
    if (status === 'Fit') return 'bg-emerald-100 text-emerald-800';
    if (status === 'Fit with Note') return 'bg-amber-100 text-amber-800';
    return 'bg-rose-100 text-rose-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent mb-2">
            Fit to Work Assessment
          </h1>
          <p className="text-blue-600 text-lg border-b-2 border-blue-200 inline-block pb-1">Standar Kesehatan & Keselamatan Kerja</p>
        </div>

        {/* Kartu Statistik - Grid Mewah */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-blue-100 hover:shadow-2xl transition group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-500 text-sm font-semibold uppercase tracking-wide">Total Assessment</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{totalAssessments}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full group-hover:scale-110 transition">
                <FaClipboardList className="text-blue-600 text-2xl" />
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-500">Seluruh data karyawan</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-green-100 hover:shadow-2xl transition group">
            <div className="flex items-center justify-between">
              <div><p className="text-green-500 text-sm font-semibold">Fit</p><p className="text-3xl font-bold text-gray-800 mt-2">{fitCount}</p></div>
              <div className="bg-green-100 p-3 rounded-full group-hover:scale-110 transition"><FaUserMd className="text-green-600 text-2xl" /></div>
            </div>
            <div className="mt-4 text-sm text-gray-500">{fitPercentage}% dari total</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-amber-100 hover:shadow-2xl transition group">
            <div className="flex items-center justify-between">
              <div><p className="text-amber-500 text-sm font-semibold">Fit with Note</p><p className="text-3xl font-bold text-gray-800 mt-2">{fitWithNoteCount}</p></div>
              <div className="bg-amber-100 p-3 rounded-full group-hover:scale-110 transition"><FaStethoscope className="text-amber-600 text-2xl" /></div>
            </div>
            <div className="mt-4 text-sm text-gray-500">Perlu pengawasan</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-rose-100 hover:shadow-2xl transition group">
            <div className="flex items-center justify-between">
              <div><p className="text-rose-500 text-sm font-semibold">Unfit</p><p className="text-3xl font-bold text-gray-800 mt-2">{unfitCount}</p></div>
              <div className="bg-rose-100 p-3 rounded-full group-hover:scale-110 transition"><FaHeartbeat className="text-rose-600 text-2xl" /></div>
            </div>
            <div className="mt-4 text-sm text-gray-500">Tidak layak kerja sementara</div>
          </div>
        </div>

        {/* Form Assessment - Grid Modern */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-blue-200 p-6 lg:p-8">
          <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2 border-l-4 border-blue-600 pl-3">
            {editingId ? '✏️ Edit Assessment' : '📋 Assessment Baru'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <label className="block font-semibold text-gray-700 mb-1">Nama Karyawan</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" placeholder="Masukkan nama lengkap" required />
              </div>
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Tingkat Risiko</label>
                <select name="riskScale" value={form.riskScale} onChange={handleChange} className="w-full p-3 border rounded-xl focus:ring-blue-500 bg-gray-50">
                  <option>Low</option><option>Medium</option><option>High</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Sehat Fisik</label>
                  <div className="flex gap-4 p-2 bg-gray-50 rounded-xl">
                    <label className="flex items-center gap-1"><input type="radio" name="healthPhysical" value="Yes" checked={form.healthPhysical === 'Yes'} onChange={handleChange} /> Ya</label>
                    <label className="flex items-center gap-1"><input type="radio" name="healthPhysical" value="No" checked={form.healthPhysical === 'No'} onChange={handleChange} /> Tidak</label>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Mental Stabil</label>
                  <div className="flex gap-4 p-2 bg-gray-50 rounded-xl">
                    <label><input type="radio" name="healthMental" value="Yes" checked={form.healthMental === 'Yes'} onChange={handleChange} /> Ya</label>
                    <label><input type="radio" name="healthMental" value="No" checked={form.healthMental === 'No'} onChange={handleChange} /> Tidak</label>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <label className="flex items-center gap-2 p-2 bg-blue-50 rounded-xl"><input type="checkbox" name="apdComplete" checked={form.apdComplete} onChange={handleChange} /> APD Lengkap</label>
              <label className="flex items-center gap-2 p-2 bg-blue-50 rounded-xl"><input type="checkbox" name="toolsOk" checked={form.toolsOk} onChange={handleChange} /> Tools OK</label>
              <label className="flex items-center gap-2 p-2 bg-blue-50 rounded-xl"><input type="checkbox" name="certValid" checked={form.certValid} onChange={handleChange} /> Sertifikat Valid</label>
              <label className="flex items-center gap-2 p-2 bg-rose-50 rounded-xl"><input type="checkbox" name="hasJantungDisease" checked={form.hasJantungDisease} onChange={handleChange} /> Riwayat Jantung</label>
              <label className="flex items-center gap-2 p-2 bg-rose-50 rounded-xl"><input type="checkbox" name="hasMenularDisease" checked={form.hasMenularDisease} onChange={handleChange} /> Penyakit Menular</label>
            </div>
            <div className="flex gap-4 pt-4">
              <button type="submit" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg flex items-center gap-2 transition">
                {editingId ? 'Update Assessment' : 'Submit Assessment'}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setForm({ id: null, name: '', riskScale: 'Low', healthPhysical: 'Yes', healthMental: 'Yes', apdComplete: false, toolsOk: false, certValid: false, hasJantungDisease: false, hasMenularDisease: false }); }} className="bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-600 transition">
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Recent Assessments - Dengan Table Modern */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-blue-200 p-6 lg:p-8">
          <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
            <h2 className="text-2xl font-bold text-blue-800 flex items-center gap-2 border-l-4 border-blue-600 pl-3">
              📋 Recent Assessments
            </h2>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Cari nama..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 w-64" />
            </div>
          </div>
          {filteredAssessments.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-2xl">Belum ada data assessment.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl">
                  <tr>
                    <th className="p-3 text-left font-semibold text-blue-800">Nama</th>
                    <th className="p-3 text-left font-semibold text-blue-800">Tanggal</th>
                    <th className="p-3 text-left font-semibold text-blue-800">Status</th>
                    <th className="p-3 text-left font-semibold text-blue-800">Risiko</th>
                    <th className="p-3 text-center font-semibold text-blue-800">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAssessments.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 hover:bg-blue-50/50 transition">
                      <td className="p-3 font-medium">{item.name}</td>
                      <td className="p-3 text-gray-600">{new Date(item.date).toLocaleDateString('id-ID')}</td>
                      <td className="p-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-3">{item.riskScale}</td>
                      <td className="p-3 text-center">
                        <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-800 mr-3 transition" title="Edit"><FaEdit className="inline" /></button>
                        <button onClick={() => handleDelete(item.id)} className="text-rose-600 hover:text-rose-800 transition" title="Hapus"><FaTrash className="inline" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FitToWorkForm;