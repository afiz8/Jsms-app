import React, { useState, useContext } from 'react';
import { UserContext } from '../App';


const JSAForm = () => {
  const { saveAssessment, session } = useContext(UserContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    jobTitle: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    teamMembers: '',
    hazards: [{ id: 1, description: '', likelihood: 'Low', severity: 'Low', initialRisk: 'Low', controls: '', residualRisk: 'Low' }],
    overallRisk: 'Low',
    supervisorApproval: '',
    submitted: false
  });
  const [submittedData, setSubmittedData] = useState(null);

  const addHazard = () => {
    const newId = Math.max(...formData.hazards.map(h => h.id)) + 1;
    setFormData(prev => ({
      ...prev,
      hazards: [...prev.hazards, { id: newId, description: '', likelihood: 'Low', severity: 'Low', initialRisk: 'Low', controls: '', residualRisk: 'Low' }]
    }));
  };

  const updateHazard = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      hazards: prev.hazards.map(h => {
        if (h.id === id) {
          const newHazard = { ...h, [field]: value };
          // Auto-calculate initial risk
          if (field === 'likelihood' || field === 'severity') {
            const riskMap = { 'Low': 1, 'Medium': 3, 'High': 5 };
            const initialScore = riskMap[newHazard.likelihood] * riskMap[newHazard.severity];
            newHazard.initialRisk = initialScore <= 4 ? 'Low' : initialScore <= 12 ? 'Medium' : 'High';
            // Residual after controls (simple: reduce by 1 level)
            newHazard.residualRisk = newHazard.initialRisk === 'High' ? 'Medium' : 'Low';
          }
          return newHazard;
        }
        return h;
      })
    }));
  };

  const deleteHazard = (id) => {
    setFormData(prev => ({
      ...prev,
      hazards: prev.hazards.filter(h => h.id !== id)
    }));
  };

  const handleSubmit = () => {
    const data = { ...formData, status: formData.overallRisk, userId: session.userId };
    saveAssessment(data);
    setSubmittedData(data);
    localStorage.setItem('jsms_jsa_latest', JSON.stringify(data));
  };

  const ProgressBar = () => (
    <div className="w-full bg-gray-200 rounded-full h-3 mb-8 shadow-md">
      <div className="bg-gradient-to-r from-emerald-500 to-blue-600 h-3 rounded-full shadow-lg transition-all duration-700 ease-in-out"
           style={{ width: `${(currentPage / 4) * 100}%` }} />
    </div>
  );

  const Page1 = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">📋 Job & Team Info</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          placeholder="Judul Pekerjaan (Job Title)"
          value={formData.jobTitle}
          onChange={(e) => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
          className="w-full p-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 shadow-lg transition-all"
        />
        <input
          type="text"
          placeholder="Lokasi Pekerjaan"
          value={formData.location}
          onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
          className="w-full p-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 shadow-lg transition-all"
        />
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
          className="w-full p-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 shadow-lg transition-all"
        />
        <input
          type="text"
          placeholder="Anggota Tim (pisahkan koma)"
          value={formData.teamMembers}
          onChange={(e) => setFormData(prev => ({ ...prev, teamMembers: e.target.value }))}
          className="w-full p-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 shadow-lg transition-all"
        />
      </div>
    </div>
  );

  const Page2 = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">⚠️ Identifikasi Bahaya (Hazards Grid)</h2>
      <button
        onClick={addHazard}
        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all mb-6"
      >
        ➕ Tambah Hazard
      </button>
      <div className="space-y-4 max-h-96 overflow-y-auto p-4 bg-gray-50 rounded-3xl shadow-inner">
        {formData.hazards.map((hazard) => (
          <div key={hazard.id} className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-500 hover:shadow-xl transition-all">
            <div className="flex justify-between items-start mb-4">
              <input
                type="text"
                placeholder={`Bahaya #${hazard.id} (e.g., jatuh, listrik)`}
                value={hazard.description}
                onChange={(e) => updateHazard(hazard.id, 'description', e.target.value)}
                className="flex-1 mr-4 p-3 border rounded-xl focus:ring-2 focus:ring-orange-400"
              />
              <button
                onClick={() => deleteHazard(hazard.id)}
                className="text-red-500 hover:text-red-700 font-bold text-xl p-2 hover:bg-red-100 rounded-xl transition-all"
              >
                🗑️
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
              <select
                value={hazard.likelihood}
                onChange={(e) => updateHazard(hazard.id, 'likelihood', e.target.value)}
                className="p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 bg-yellow-50"
              >
                <option value="Low">Rendah (Rare)</option>
                <option value="Medium">Sedang (Possible)</option>
                <option value="High">Tinggi (Likely)</option>
              </select>
              <select
                value={hazard.severity}
                onChange={(e) => updateHazard(hazard.id, 'severity', e.target.value)}
                className="p-3 border rounded-xl focus:ring-2 focus:ring-red-400 bg-red-50"
              >
                <option value="Low">Ringan</option>
                <option value="Medium">Sedang</option>
                <option value="High">Kritis</option>
              </select>
              <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold rounded-xl text-center shadow-md">
                {hazard.initialRisk}
              </div>
              <input
                type="text"
                placeholder="Kontrol (PPE, prosedur)"
                value={hazard.controls}
                onChange={(e) => updateHazard(hazard.id, 'controls', e.target.value)}
                className="p-3 border rounded-xl focus:ring-2 focus:ring-green-400 col-span-2"
              />
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl text-center shadow-md col-span-2 md:col-span-1">
                {hazard.residualRisk}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const Page3 = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">📊 Risk Matrix & Overall Assessment</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Likelihood x Severity Grid */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-3xl shadow-2xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Matriks Risiko</h3>
          <div className="grid grid-cols-3 gap-2 text-center font-bold bg-gray-200 p-2 rounded-xl mb-4">
            <div></div>
            <div>Sedang</div>
            <div>Tinggi</div>
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded p-2 font-bold">Rendah</div>
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded p-2">Low</div>
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded p-2">Medium</div>
            <div className="bg-gradient-to-r from-red-400 to-red-600 text-white rounded p-2 font-bold">Tinggi</div>
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded p-2">Medium</div>
            <div className="bg-gradient-to-r from-red-600 to-red-800 text-white rounded p-2 font-bold">High</div>
          </div>
        </div>
        {/* Overall Risk */}
        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 p-8 rounded-3xl shadow-2xl text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Risiko Keseluruhan</h3>
          <select
            value={formData.overallRisk}
            onChange={(e) => setFormData(prev => ({ ...prev, overallRisk: e.target.value }))}
            className="w-64 mx-auto p-6 text-3xl font-black rounded-3xl shadow-2xl border-4 focus:border-green-500 transition-all"
          >
            <option value="Low">🟢 LOW RISK - Lanjut</option>
            <option value="Medium">🟡 MEDIUM - Review</option>
            <option value="High">🔴 HIGH - STOP & Mitigasi</option>
          </select>
        </div>
      </div>
    </div>
  );

  const Page4 = () => (
    <div className="space-y-6 text-center">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">✅ Persetujuan & Sign Off</h2>
      <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Nama Supervisor/Penanggung Jawab"
          value={formData.supervisorApproval}
          onChange={(e) => setFormData(prev => ({ ...prev, supervisorApproval: e.target.value }))}
          className="w-full p-6 text-xl border-2 border-dashed border-gray-300 rounded-3xl focus:border-green-500 focus:ring-4 focus:ring-green-200 shadow-xl transition-all text-center mb-8"
        />
        <p className="text-lg text-gray-600 mb-8">Saya setuju semua kontrol telah diimplementasikan.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-6 bg-emerald-100 rounded-2xl font-bold text-emerald-800">Team Sign Off</div>
          <div className="p-6 bg-blue-100 rounded-2xl font-bold text-blue-800">Supervisor</div>
          <div className="p-6 bg-purple-100 rounded-2xl font-bold text-purple-800">HSE</div>
        </div>
      </div>
    </div>
  );

  const ResultsPage = ({ data }) => (
    <div className="space-y-8 text-center">
      <div className="text-6xl mb-8">🎉</div>
      <h1 className="text-4xl font-black bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent mb-4">
        JSA Berhasil Disubmit!
      </h1>
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-12 rounded-3xl shadow-2xl border-4 border-green-200">
        <p className="text-2xl font-bold mb-4">{data.jobTitle}</p>
        <p className="text-xl text-gray-700 mb-8">Status: <span className={`px-6 py-3 rounded-full font-bold text-xl ${data.overallRisk === 'Low' ? 'bg-green-200 text-green-800' : data.overallRisk === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-red-200 text-red-800'}`}>{data.overallRisk}</span></p>
        <p className="text-lg text-gray-600">Hazards: {data.hazards.length} | Lokasi: {data.location}</p>
      </div>
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => {
            setCurrentPage(1);
            setFormData({ jobTitle: '', location: '', date: new Date().toISOString().split('T')[0], teamMembers: '', hazards: [{ id: 1, description: '', likelihood: 'Low', severity: 'Low', initialRisk: 'Low', controls: '', residualRisk: 'Low' }], overallRisk: 'Low', supervisorApproval: '' });
            setSubmittedData(null);
          }}
          className="px-12 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl transition-all text-xl"
        >
          📝 JSA Baru
        </button>
      </div>
    </div>
  );

  if (submittedData) return <ResultsPage data={submittedData} />;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/50">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-5xl font-black bg-gradient-to-r from-gray-900 via-purple-900 to-orange-600 bg-clip-text text-transparent leading-tight">
            🔍 Job Safety Analysis (JSA)
          </h1>
          <div className="flex items-center gap-4 text-2xl font-bold">
            <span>{currentPage} / 4</span>
            <ProgressBar />
          </div>
        </div>

        <div className="mb-12 flex justify-center">
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-12 py-5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-3xl shadow-xl hover:shadow-2xl active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xl border-0 flex items-center gap-2"
            >
              ← Sebelumnya
            </button>
            <div className="w-20 h-1 bg-gray-300 rounded-full" />
            {currentPage === 4 ? (
              <button
                onClick={handleSubmit}
                className="px-12 py-5 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl active:scale-95 transition-all text-xl border-0 flex items-center gap-2"
              >
                ✅ Submit JSA
              </button>
            ) : (
              <button
                onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
                className="px-12 py-5 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl active:scale-95 transition-all text-xl border-0 flex items-center gap-2"
              >
                Selanjutnya →
              </button>
            )}
          </div>
        </div>

        {currentPage === 1 && <Page1 />}
        {currentPage === 2 && <Page2 />}
        {currentPage === 3 && <Page3 />}
        {currentPage === 4 && <Page4 />}
      </div>
    </div>
  );
};

export default JSAForm;

