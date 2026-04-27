import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { FaChartBar, FaGlobe, FaSkull, FaHospital } from 'react-icons/fa';

const OSHStatistics = () => {
  const fatalityData = [
    { region: 'Asia', fatalities: 1.2 },
    { region: 'Afrika', fatalities: 0.6 },
    { region: 'Eropa', fatalities: 0.15 },
    { region: 'Amerika', fatalities: 0.35 },
    { region: 'Timur Tengah', fatalities: 0.18 },
    { region: 'Pasifik', fatalities: 0.08 }
  ];

  const trendData = [
    { year: '2018', fatalities: 2.9, injuries: 340 },
    { year: '2019', fatalities: 2.88, injuries: 355 },
    { year: '2020', fatalities: 2.7, injuries: 310 },
    { year: '2021', fatalities: 2.75, injuries: 330 },
    { year: '2022', fatalities: 2.78, injuries: 374 },
    { year: '2023', fatalities: 2.78, injuries: 374 }
  ];

  const sectorData = [
    { name: 'Konstruksi', value: 30, color: '#ef4444' },
    { name: 'Pertambangan', value: 15, color: '#f97316' },
    { name: 'Pertanian', value: 12, color: '#eab308' },
    { name: 'Manufaktur', value: 10, color: '#3b82f6' },
    { name: 'Transportasi', value: 8, color: '#8b5cf6' },
    { name: 'Lainnya', value: 25, color: '#6b7280' }
  ];

  const diseaseData = [
    { name: 'Pneumokoniosis', cases: 450000 },
    { name: 'Asma Kerja', cases: 380000 },
    { name: 'Hearing Loss', cases: 320000 },
    { name: 'Musculoskeletal', cases: 280000 },
    { name: 'Kanker', cases: 150000 },
    { name: 'Dermatitis', cases: 120000 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50/30 to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-cyan-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300 rounded-full text-sm font-semibold">
            <FaChartBar /> Statistik K3
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Statistik K3 Global
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Data dan statistik keselamatan dan kesehatan kerja dari seluruh dunia 
            untuk memahami skala dan tren masalah K3.
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: FaSkull, value: '2.78 Juta', label: 'Kematian/tahun', color: 'from-red-500 to-red-600' },
            { icon: FaHospital, value: '374 Juta', label: 'Cedera non-fatal/tahun', color: 'from-orange-500 to-orange-600' },
            { icon: FaGlobe, value: '$3.9 T', label: 'Biaya ekonomi global', color: 'from-blue-500 to-blue-600' },
            { icon: FaChartBar, value: '4%', label: 'PDB global hilang', color: 'from-green-500 to-green-600' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center">
              <div className={`w-14 h-14 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="text-2xl text-white" />
              </div>
              <p className="text-3xl font-black text-gray-900 dark:text-white mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Fatality by Region */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Kematian per Wilayah (Juta/tahun)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fatalityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="fatalities" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Trend Over Years */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Tren Kematian & Cedera (Juta)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="fatalities" stroke="#ef4444" strokeWidth={3} name="Kematian" />
                <Line type="monotone" dataKey="injuries" stroke="#3b82f6" strokeWidth={3} name="Cedera" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Sector Distribution */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Distribusi Kematian per Sektor (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Occupational Diseases */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Kasus Penyakit Akibat Kerja</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={diseaseData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={120} />
                <Tooltip />
                <Bar dataKey="cases" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Indonesia Stats */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Statistik K3 Indonesia</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '85,000+', label: 'Kecelakaan Kerja/tahun' },
              { value: '1,200+', label: 'Kematian/tahun' },
              { value: 'Rp 14 T', label: 'Biaya Ekonomi/tahun' },
              { value: '2.1%', label: 'PDB Hilang' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-3xl font-black mb-2">{stat.value}</p>
                <p className="text-sm opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Data Sources */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Sumber Data</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'ILO STAT', desc: 'Database statistik tenaga kerja ILO', url: 'ilostat.ilo.org' },
              { name: 'WHO Global Estimates', desc: 'Estimasi beban penyakit akibat kerja WHO', url: 'who.int' },
              { name: 'Kemenaker RI', desc: 'Data kecelakaan kerja Indonesia', url: 'kemnaker.go.id' }
            ].map((source, idx) => (
              <div key={idx} className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl p-6 border border-cyan-100 dark:border-cyan-800/30">
                <h3 className="text-lg font-bold text-cyan-700 dark:text-cyan-300 mb-2">{source.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{source.desc}</p>
                <p className="text-xs text-cyan-600 dark:text-cyan-400 font-mono">{source.url}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OSHStatistics;

