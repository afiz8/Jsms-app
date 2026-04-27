import React from 'react';
import { FaGlobe, FaBullseye, FaRocket, FaCalendarAlt, FaUsers, FaHandshake, FaChartLine } from 'react-icons/fa';

const GlobalStrategy = () => {
  const pillars = [
    {
      icon: FaBullseye,
      title: 'Akses Universal',
      desc: 'Pastikan semua pekerja memiliki akses ke sistem perlindungan K3 yang efektif, termasuk pekerja informal dan migran.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FaHandshake,
      title: 'Kemitraan Global',
      desc: 'Bangun kemitraan internasional yang kuat antara pemerintah, organisasi pekerja, pengusaha, dan masyarakat sipil.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FaChartLine,
      title: 'Pencegahan Berkelanjutan',
      desc: 'Terapkan pendekatan berbasis risiko dan pencegahan primer untuk mengurangi beban kecelakaan dan penyakit akibat kerja.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: FaUsers,
      title: 'Partisipasi & Dialog',
      desc: 'Dorong partisipasi aktif pekerja dan perwakilan mereka dalam pengambilan keputusan terkait K3.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const goals = [
    { target: '2025', title: 'Pengurangan Kematian', desc: 'Mengurangi jumlah kematian akibat kecelakaan kerja sebesar 20%', progress: 65 },
    { target: '2025', title: 'Pengurangan Penyakit', desc: 'Mengurangi beban penyakit akibat kerja sebesar 15%', progress: 55 },
    { target: '2030', title: 'Akses Universal K3', desc: 'Semua pekerja terlindungi oleh sistem K3 yang memadai', progress: 40 },
    { target: '2030', title: 'Kultur Pencegahan', desc: 'Budaya pencegahan K3 menjadi norma di semua tempat kerja', progress: 45 }
  ];

  const actions = [
    { phase: 'Jangka Pendek (2024-2025)', items: ['Ratifikasi konvensi ILO tambahan', 'Penguatan inspeksi kerja', 'Peningkatan data K3', 'Pelatihan manajer K3 massal'] },
    { phase: 'Jangka Menengah (2025-2028)', items: ['Integrasi K3 dalam pendidikan', 'Pengembangan teknologi K3', 'Kerja sama regional', 'Sertifikasi SMK3 universal'] },
    { phase: 'Jangka Panjang (2028-2030)', items: ['Mencapai Vision Zero', 'Sistem K3 berkelanjutan', 'Pembagian best practices global', 'Monitoring evaluasi berkala'] }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/30 to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-100 dark:bg-sky-900/30 text-sky-800 dark:text-sky-300 rounded-full text-sm font-semibold">
            <FaGlobe /> Strategi Global
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Strategi Global K3 ILO
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Kerangka aksi global untuk mencapai tempat kerja yang aman dan sehat bagi semua 
            melalui kolaborasi internasional dan komitmen nasional.
          </p>
        </div>

        {/* SDG Connection */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            K3 dalam Tujuan Pembangunan Berkelanjutan (SDGs)
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-6 text-center border border-red-100 dark:border-red-800/30">
              <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-white">3.8</span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">SDG 3.8</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Cakupan kesehatan universal termasuk perlindungan risiko keuangan</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-6 text-center border border-blue-100 dark:border-blue-800/30">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-white">8.8</span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">SDG 8.8</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Melindungi hak pekerja dan keselamatan di tempat kerja</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-6 text-center border border-green-100 dark:border-green-800/30">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-black text-white">12.8</span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">SDG 12.8</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pola konsumsi dan produksi yang berkelanjutan</p>
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Empat Pilar Strategi Global
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className={`w-14 h-14 bg-gradient-to-r ${pillar.color} rounded-xl flex items-center justify-center mb-6`}>
                  <pillar.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{pillar.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Goals & Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Tujuan & Kemajuan Strategis
          </h2>
          <div className="space-y-6">
            {goals.map((goal, idx) => (
              <div key={idx} className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 rounded-full text-xs font-semibold">
                      Target {goal.target}
                    </span>
                    <h3 className="font-bold text-gray-900 dark:text-white">{goal.title}</h3>
                  </div>
                  <span className="text-2xl font-black text-sky-600 dark:text-sky-400">{goal.progress}%</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{goal.desc}</p>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-sky-500 to-blue-500 h-3 rounded-full transition-all"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Plan */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Rencana Aksi
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {actions.map((action, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <FaCalendarAlt className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{action.phase}</h3>
                </div>
                <ul className="space-y-3">
                  {action.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="text-sky-500 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-sky-600 to-blue-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">Bergabung dalam Gerakan Global</h2>
          <p className="text-center text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Setiap organisasi dapat berkontribusi pada strategi global K3 dengan mengimplementasikan 
            sistem manajemen K3 yang efektif dan berbagi best practices.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <FaRocket className="text-3xl mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Mulai Implementasi</h3>
              <p className="text-sm opacity-90">Terapkan SMK3 atau ISO 45001 di organisasi Anda</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <FaUsers className="text-3xl mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Libatkan Pekerja</h3>
              <p className="text-sm opacity-90">Dorong partisipasi aktif semua pekerja dalam K3</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <FaGlobe className="text-3xl mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Bagikan Pengalaman</h3>
              <p className="text-sm opacity-90">Ceritakan keberhasilan K3 Anda untuk menginspirasi yang lain</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalStrategy;

