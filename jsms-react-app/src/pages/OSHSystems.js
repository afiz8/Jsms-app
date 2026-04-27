import React, { useState } from 'react';
import { FaBuilding, FaGavel, FaUsers, FaClipboardCheck, FaBalanceScale, FaHandshake } from 'react-icons/fa';

const OSHSystems = () => {
  const [activeTab, setActiveTab] = useState('policy');

  const tabs = [
    { id: 'policy', label: 'Kebijakan Nasional', icon: FaGavel },
    { id: 'program', label: 'Program Nasional', icon: FaClipboardCheck },
    { id: 'tripartite', label: 'Mekanisme Tripartit', icon: FaHandshake },
    { id: 'inspection', label: 'Inspeksi Kerja', icon: FaBuilding },
  ];

  const policyContent = {
    title: 'Kebijakan Nasional K3',
    description: 'Setiap negara harus memiliki kebijakan nasional yang jelas mengenai K3 untuk melindungi pekerja dan masyarakat.',
    items: [
      { title: 'Undang-Undang Dasar', desc: 'Kerangka hukum yang menetapkan hak dan kewajiban terkait K3, termasuk UU No. 1 Tahun 1970 tentang Keselamatan Kerja di Indonesia.' },
      { title: 'Regulasi Sektor', desc: 'Peraturan khusus untuk sektor-sektor berisiko tinggi seperti pertambangan, konstruksi, dan industri kimia.' },
      { title: 'Standar Nasional', desc: 'Standar teknis dan prosedur yang harus dipatuhi oleh semua pemberi kerja dan pekerja.' },
      { title: 'Penegakan Hukum', desc: 'Mekanisme sanksi dan penegakan untuk memastikan kepatuhan terhadap regulasi K3.' }
    ]
  };

  const programContent = {
    title: 'Program Nasional K3',
    description: 'Program konkret untuk implementasi kebijakan K3 di tingkat nasional.',
    items: [
      { title: 'Pengembangan Kapasitas', desc: 'Pelatihan dan sertifikasi untuk petugas K3, inspektur kerja, dan tenaga ahli.' },
      { title: 'Penyuluhan & Edukasi', desc: 'Kampanye kesadaran K3 untuk pekerja dan masyarakat umum.' },
      { title: 'Pengumpulan Data', desc: 'Sistem pelaporan dan statistik kecelakaan kerja untuk analisis dan perencanaan.' },
      { title: 'Penelitian & Pengembangan', desc: 'Riset untuk mengembangkan metode dan teknologi K3 yang lebih baik.' }
    ]
  };

  const tripartiteContent = {
    title: 'Mekanisme Tripartit',
    description: 'Kolaborasi antara pemerintah, pengusaha, dan serikat pekerja dalam pengambilan keputusan K3.',
    items: [
      { title: 'Dewan K3 Nasional', desc: 'Forum tripartit untuk membahas dan menetapkan kebijakan K3 nasional.' },
      { title: 'Komite K3 Perusahaan', desc: 'Komite di tingkat perusahaan yang terdiri dari manajemen dan perwakilan pekerja.' },
      { title: 'Konsultasi Sosial', desc: 'Dialog reguler antara pihak-pihak terkait untuk menyelesaikan isu K3.' },
      { title: 'Perundingan Bersama', desc: 'Negosiasi tentang kondisi kerja yang aman dalam perjanjian kerja bersama.' }
    ]
  };

  const inspectionContent = {
    title: 'Inspeksi Kerja',
    description: 'Sistem inspeksi untuk memastikan kepatuhan terhadap regulasi K3.',
    items: [
      { title: 'Inspeksi Rutin', desc: 'Pemeriksaan berkala di tempat kerja untuk mengidentifikasi pelanggaran dan bahaya.' },
      { title: 'Inspeksi Khusus', desc: 'Pemeriksaan mendalam setelah kecelakaan besar atau aduan dari pekerja.' },
      { title: 'Sanksi Administratif', desc: 'Teguran, peringatan tertulis, dan perintah perbaikan untuk pelanggaran.' },
      { title: 'Tindak Pidana', desc: 'Proses hukum untuk pelanggaran serius yang mengancam keselamatan pekerja.' }
    ]
  };

  const tabContent = { policy: policyContent, program: programContent, tripartite: tripartiteContent, inspection: inspectionContent };
  const current = tabContent[activeTab];

  const indonesiaFramework = [
    { level: 'Konstitusi', doc: 'UUD 1945 Pasal 27 & 28', desc: 'Hak setiap warga untuk bekerja dan mendapatkan perlakuan yang adil.' },
    { level: 'Undang-Undang', doc: 'UU No. 1/1970', desc: 'Keselamatan Kerja - dasar hukum utama K3 di Indonesia.' },
    { level: 'Peraturan Pemerintah', doc: 'PP No. 50/2012', desc: 'Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3).' },
    { level: 'Peraturan Menteri', doc: 'Permenaker No. 5/2018', desc: 'Pengembangan SMK3 dan sertifikasi.' },
    { level: 'Standar Nasional', doc: 'SNI ISO 45001:2018', desc: 'Standar sistem manajemen K3 internasional yang diadopsi.' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full text-sm font-semibold">
            <FaBalanceScale /> Sistem K3 Nasional
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Sistem K3 Nasional
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Kerangka kerja komprehensif yang mencakup kebijakan, program, dan mekanisme 
            untuk melindungi keselamatan dan kesehatan pekerja di tingkat nasional.
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="flex flex-wrap border-b border-gray-200 dark:border-gray-700">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-500 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <tab.icon /> {tab.label}
              </button>
            ))}
          </div>
          <div className="p-8 lg:p-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{current.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">{current.description}</p>
            <div className="grid md:grid-cols-2 gap-6">
              {current.items.map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-6 border border-emerald-100 dark:border-emerald-800/30">
                  <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-300 mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indonesia Framework */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Kerangka Regulasi K3 Indonesia
          </h2>
          <div className="space-y-4">
            {indonesiaFramework.map((item, idx) => (
              <div key={idx} className="flex items-start gap-6 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">{idx + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-semibold">
                      {item.level}
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white">{item.doc}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Components */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Komponen Utama Sistem K3 Nasional</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📋', title: 'Legislasi', desc: 'Hukum dan regulasi yang komprehensif' },
              { icon: '🏛️', title: 'Institusi', desc: 'Lembaga pemerintah dan non-pemerintah' },
              { icon: '👥', title: 'Partisipasi', desc: 'Keterlibatan semua pemangku kepentingan' },
              { icon: '📊', title: 'Data & Riset', desc: 'Sistem informasi dan penelitian' }
            ].map((comp, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-4xl mb-4">{comp.icon}</div>
                <h3 className="text-xl font-bold mb-2">{comp.title}</h3>
                <p className="text-sm opacity-90">{comp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OSHSystems;

