import React, { useState, useEffect, useContext, useMemo } from 'react';
import { UserContext } from '../App';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import RiskHeatmap from '../components/RiskHeatmap';
import ShareButton from '../components/ShareButton'; // FITUR BARU: tombol bagikan

const DashboardHSSE = () => {
  const { notifications, setNotifications } = useContext(UserContext);
  
  // State untuk jobs (CRUD)
  const [jobs, setJobs] = useState([]);
  const [jobName, setJobName] = useState('');
  const [jobWorkers, setJobWorkers] = useState(0);
  const [jobStatus, setJobStatus] = useState('Pending');
  const [jobRisk, setJobRisk] = useState('Low');
  const [editingId, setEditingId] = useState(null);

  // State untuk data eksternal (peringatan dini)
  const [kontraktorList, setKontraktorList] = useState([]);
  const [apdList, setApdList] = useState([]);
  const [izinList, setIzinList] = useState([]);
  const [insidenList, setInsidenList] = useState([]);
  const [observasiList, setObservasiList] = useState([]);
  const [checklistList, setChecklistList] = useState([]);
  const [isOffline, setIsOffline] = useState(false);

  // Load jobs dari localStorage
  useEffect(() => {
    const stored = localStorage.getItem('jsms_dashboard_data');
    if (stored) {
      setJobs(JSON.parse(stored));
    } else {
      const sample = [
        { id: 1, name: 'Pembangunan Jalan', workers: 25, status: 'Completed', risk: 'Medium', date: '2025-03-01' },
        { id: 2, name: 'Perawatan Mesin', workers: 10, status: 'In Progress', risk: 'High', date: '2025-03-10' },
        { id: 3, name: 'Inspeksi Rutin', workers: 5, status: 'Pending', risk: 'Low', date: '2025-03-15' },
      ];
      setJobs(sample);
      localStorage.setItem('jsms_dashboard_data', JSON.stringify(sample));
    }
  }, []);

  // Simpan jobs ke localStorage
  useEffect(() => {
    if (jobs.length > 0) {
      localStorage.setItem('jsms_dashboard_data', JSON.stringify(jobs));
    }
  }, [jobs]);

  // Load data eksternal untuk peringatan dini
  useEffect(() => {
    const kontraktorRaw = localStorage.getItem('jsms_kontraktor');
    if (kontraktorRaw) {
      try {
        const data = JSON.parse(kontraktorRaw);
        setKontraktorList(data.kontraktor || []);
      } catch(e) { setKontraktorList([]); }
    }
    const apdRaw = localStorage.getItem('jsms_apd');
    if (apdRaw) {
      try { setApdList(JSON.parse(apdRaw)); } catch(e) { setApdList([]); }
    }
    const izinRaw = localStorage.getItem('jsms_izin_kerja');
    if (izinRaw) {
      try { setIzinList(JSON.parse(izinRaw)); } catch(e) { setIzinList([]); }
    }
    const insidenRaw = localStorage.getItem('jsms_incidents');
    if (insidenRaw) {
      try { setInsidenList(JSON.parse(insidenRaw)); } catch(e) { setInsidenList([]); }
    }
    const observasiRaw = localStorage.getItem('jsms_observasi');
    if (observasiRaw) {
      try { setObservasiList(JSON.parse(observasiRaw)); } catch(e) { setObservasiList([]); }
    }
    const checklistRaw = localStorage.getItem('jsms_checklists');
    if (checklistRaw) {
      try { setChecklistList(JSON.parse(checklistRaw)); } catch(e) { setChecklistList([]); }
    }
  }, []);

  // Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Statistik jobs
  const totalJobs = jobs.length;
  const totalIncidents = jobs.filter(job => job.risk === 'High').length + insidenList.length + observasiList.filter(o => o.type === 'Negative').length;
  const totalChecklists = checklistList.length;
  const checklistPassRate = totalChecklists > 0 ? Math.round(
    checklistList.reduce((sum, cl) => sum + cl.passRate, 0) / totalChecklists
  ) : 0;
  const totalWorkers = jobs.reduce((sum, job) => sum + (job.workers || 0), 0);
  const completedJobs = jobs.filter(job => job.status === 'Completed').length;
  const compliance = totalJobs === 0 ? 0 : Math.round((completedJobs / totalJobs) * 100);

  // Data grafik berdasarkan status
  const chartData = [
    { name: 'Pending', value: jobs.filter(j => j.status === 'Pending').length },
    { name: 'In Progress', value: jobs.filter(j => j.status === 'In Progress').length },
    { name: 'Completed', value: jobs.filter(j => j.status === 'Completed').length },
  ];

  // Data grafik tren insiden per bulan
  const incidentTrend = useMemo(() => {
    const months = {};
    insidenList.forEach(inc => {
      const month = inc.tanggal ? inc.tanggal.substring(0,7) : new Date(inc.createdAt).toISOString().substring(0,7);
      months[month] = (months[month] || 0) + 1;
    });
    return Object.entries(months).map(([month, count]) => ({ month, count })).sort((a,b) => a.month.localeCompare(b.month));
  }, [insidenList]);

  // Peringatan dini
  const earlyWarnings = useMemo(() => {
    const warnings = [];
    if (checklistPassRate < 90) warnings.push(`Checklist pass rate rendah: ${checklistPassRate}% (target >90%)`);
    const recentFailed = checklistList.filter(cl => cl.passRate < 80 && new Date(cl.timestamp) > new Date(Date.now() - 7*24*60*60*1000));
    if (recentFailed.length > 0) warnings.push(`${recentFailed.length} checklist gagal minggu ini`);
    kontraktorList.forEach(k => {
      if (k.rating && k.rating < 3) warnings.push(`Kontraktor ${k.namaPerusahaan || k.nama} rating ${k.rating} (<3)`);
    });
    apdList.forEach(apd => {
      if (apd.stok === 0) warnings.push(`Stok ${apd.nama} habis!`);
      if (apd.tanggalKadaluarsa) {
        const expiry = new Date(apd.tanggalKadaluarsa);
        const diffDays = Math.ceil((expiry - new Date()) / (1000 * 60 * 60 * 24));
        if (diffDays <= 7 && diffDays > 0) warnings.push(`${apd.nama} kadaluarsa dalam ${diffDays} hari`);
      }
    });
    izinList.forEach(izin => {
      if (izin.riskLevel === 'High' && izin.status === 'Menunggu') warnings.push(`Izin kerja ${izin.jenis} di ${izin.lokasi} (High Risk) menunggu approval`);
    });
    const recentNeg = observasiList.filter(obs => obs.type === 'Negative' && new Date(obs.date) > new Date(Date.now() - 7*24*60*60*1000));
    if (recentNeg.length > 0) warnings.push(`${recentNeg.length} observasi negative dalam 7 hari terakhir`);
    jobs.forEach(job => {
      if (job.status === 'Pending' && job.date) {
        const daysDiff = Math.floor((new Date() - new Date(job.date)) / (1000*60*60*24));
        if (daysDiff > 7) warnings.push(`Job "${job.name}" pending lebih dari 7 hari`);
      }
    });
    return warnings.slice(0,5);
  }, [kontraktorList, apdList, izinList, jobs, checklistList, checklistPassRate, observasiList]);

  // Peta risiko per site (simulasi)
  const sitesRisk = [
    { name: 'Site A', risk: 'Low', color: 'bg-green-100 text-green-800' },
    { name: 'Site B', risk: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'Site C', risk: 'High', color: 'bg-red-100 text-red-800' },
    { name: 'Site D', risk: 'Low', color: 'bg-green-100 text-green-800' },
  ];

  // CRUD jobs handlers
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jobName.trim()) return alert('Nama job harus diisi');
    if (editingId !== null) {
      setJobs(jobs.map(job => job.id === editingId ? {
        ...job,
        name: jobName,
        workers: Number(jobWorkers),
        status: jobStatus,
        risk: jobRisk
      } : job));
      setEditingId(null);
    } else {
      const newJob = {
        id: Date.now(),
        name: jobName,
        workers: Number(jobWorkers),
        status: jobStatus,
        risk: jobRisk,
        date: new Date().toISOString().split('T')[0]
      };
      setJobs([...jobs, newJob]);
      setNotifications([{ id: Date.now(), message: `Job baru ditambahkan: ${jobName}`, date: new Date().toISOString(), read: false }, ...notifications]);
    }
    setJobName('');
    setJobWorkers(0);
    setJobStatus('Pending');
    setJobRisk('Low');
  };

  const handleEdit = (job) => {
    setJobName(job.name);
    setJobWorkers(job.workers);
    setJobStatus(job.status);
    setJobRisk(job.risk);
    setEditingId(job.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus job ini?')) {
      setJobs(jobs.filter(job => job.id !== id));
    }
  };

  // Pesan untuk dibagikan
  const shareMessage = `Dashboard HSSE JSMS\nTotal Jobs: ${totalJobs}\nIncidents: ${totalIncidents}\nCompliance: ${compliance}%\nTotal Workers: ${totalWorkers}\nChecklists: ${totalChecklists} (pass rate ${checklistPassRate}%)`;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard HSSE</h1>
        <ShareButton title="Dashboard HSSE" text={shareMessage} buttonText="Bagikan Dashboard" />
      </div>

      {/* Offline Status */}
      {isOffline && (
        <div className="bg-orange-100 dark:bg-orange-900/50 border border-orange-300 p-4 rounded-xl shadow-lg">
          <div className="flex items-center gap-2 text-orange-800 dark:text-orange-200">
            <span className="text-xl">📴</span>
            <strong>OFFLINE MODE</strong>
            <span className="ml-auto text-sm">(Data saved locally)</span>
          </div>
        </div>
      )}

      {/* Kartu Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <div className="text-3xl font-bold">{totalJobs}</div>
          <div className="text-gray-500">Total Jobs</div>
          <div className="text-green-500 text-sm">+12%</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <div className="text-3xl font-bold">{totalIncidents}</div>
          <div className="text-gray-500">Incidents</div>
          <div className="text-red-500 text-sm">-2%</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <div className="text-3xl font-bold">{totalChecklists}</div>
          <div className="text-gray-500">Checklists</div>
          <div className="text-blue-500 text-sm">New</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <div className="text-3xl font-bold">{compliance}%</div>
          <div className="text-gray-500">Compliance</div>
          <div className="text-green-500 text-sm">+5%</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <div className="text-3xl font-bold">{totalWorkers}</div>
          <div className="text-gray-500">Workers</div>
          <div className="text-blue-500 text-sm">+3</div>
        </div>
      </div>

      {/* Peringatan Dini */}
      {earlyWarnings.length > 0 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-500 p-4 rounded-xl shadow">
          <h3 className="font-bold text-yellow-800 dark:text-yellow-300 flex items-center gap-2">
            <span>⚠️</span> Peringatan Dini
          </h3>
          <ul className="list-disc list-inside text-sm text-yellow-700 dark:text-yellow-200 mt-2">
            {earlyWarnings.map((w, idx) => <li key={idx}>{w}</li>)}
          </ul>
        </div>
      )}

      {/* Risk Heatmap */}
      <RiskHeatmap 
        data={jobs.map(job => ({
          likelihood: job.risk === 'High' ? 5 : job.risk === 'Medium' ? 3 : 1,
          consequence: 3
        }))} 
      />

      {/* Peta Risiko per Site */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-3">🗺️ Peta Risiko per Site</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sitesRisk.map(site => (
            <div key={site.name} className={`p-4 rounded-xl text-center font-bold ${site.color}`}>
              {site.name}<br />Risiko {site.risk}
            </div>
          ))}
        </div>
      </div>

      {/* Form Input Job */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">{editingId ? 'Edit Job' : 'Tambah Job Baru'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
          <input type="text" placeholder="Nama Job" value={jobName} onChange={e => setJobName(e.target.value)} className="border p-2 rounded dark:bg-gray-700" required />
          <input type="number" placeholder="Jumlah Pekerja" value={jobWorkers} onChange={e => setJobWorkers(Number(e.target.value))} className="border p-2 rounded dark:bg-gray-700" min="0" />
          <select value={jobStatus} onChange={e => setJobStatus(e.target.value)} className="border p-2 rounded dark:bg-gray-700">
            <option>Pending</option><option>In Progress</option><option>Completed</option>
          </select>
          <select value={jobRisk} onChange={e => setJobRisk(e.target.value)} className="border p-2 rounded dark:bg-gray-700">
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editingId ? 'Update' : 'Tambah'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setJobName(''); setJobWorkers(0); setJobStatus('Pending'); setJobRisk('Low'); }} className="bg-gray-500 text-white px-4 py-2 rounded">Batal</button>
          )}
        </form>
      </div>

      {/* Daftar Job (Tabel) */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow overflow-x-auto">
        <h2 className="text-xl font-semibold mb-3">Daftar Job</h2>
        <table className="min-w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Nama Job</th><th>Pekerja</th><th>Status</th><th>Risiko</th><th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id} className="border-b">
                <td className="p-2">{job.name}</td><td className="p-2">{job.workers}</td><td className="p-2">{job.status}</td><td className="p-2">{job.risk}</td>
                <td className="p-2">
                  <button onClick={() => handleEdit(job)} className="text-blue-600 mr-2">Edit</button>
                  <button onClick={() => handleDelete(job.id)} className="text-red-600">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Grafik Tren Insiden per Bulan */}
      {incidentTrend.length > 0 && (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-3">📈 Tren Insiden per Bulan</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={incidentTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Grafik Status Job */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">Distribusi Status Job</h2>
        {jobs.length === 0 ? (
          <div className="text-center text-gray-500">Belum ada data. Tambahkan job melalui form di atas.</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default DashboardHSSE;