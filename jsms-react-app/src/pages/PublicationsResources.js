import React, { useState } from 'react';
import { FaBook, FaFilePdf, FaVideo, FaExternalLinkAlt, FaDownload } from 'react-icons/fa';

const PublicationsResources = () => {
  const [activeCategory, setActiveCategory] = useState('publications');

  const categories = [
    { id: 'publications', label: 'Publikasi ILO', icon: FaBook },
    { id: 'regulations', label: 'Regulasi Indonesia', icon: FaFilePdf },
    { id: 'videos', label: 'Video & Training', icon: FaVideo },
    { id: 'links', label: 'Link Eksternal', icon: FaExternalLinkAlt }
  ];

  const resources = {
    publications: [
      { title: 'OSH Management System: A Tool for Continual Improvement', type: 'Guideline', year: '2021', desc: 'Panduan ILO untuk implementasi sistem manajemen K3' },
      { title: 'Encyclopaedia of Occupational Health and Safety', type: 'Reference', year: '2022', desc: 'Ensiklopedia komprehensif tentang K3' },
      { title: 'Safety and Health at Work: A Vision for Sustainable Prevention', type: 'Report', year: '2023', desc: 'Laporan visi pencegahan berkelanjutan' },
      { title: 'Psychosocial Risks at Work', type: 'Guide', year: '2022', desc: 'Panduan manajemen risiko psikososial' },
      { title: 'Vision Zero: 7 Golden Rules', type: 'Brochure', year: '2023', desc: 'Brosur 7 aturan emas Vision Zero' },
      { title: 'OSH in Global Supply Chains', type: 'Report', year: '2021', desc: 'K3 dalam rantai pasok global' }
    ],
    regulations: [
      { title: 'UU No. 1 Tahun 1970 - Keselamatan Kerja', type: 'Undang-Undang', year: '1970', desc: 'Dasar hukum utama K3 di Indonesia' },
      { title: 'PP No. 50 Tahun 2012 - SMK3', type: 'Peraturan Pemerintah', year: '2012', desc: 'Sistem Manajemen Keselamatan dan Kesehatan Kerja' },
      { title: 'Permenaker No. 5 Tahun 2018', type: 'Permenaker', year: '2018', desc: 'Pengembangan dan penerapan SMK3' },
      { title: 'Permenaker No. 8 Tahun 2020', type: 'Permenaker', year: '2020', desc: 'Pengendalian risiko psikososial' },
      { title: 'SNI ISO 45001:2018', type: 'Standar Nasional', year: '2018', desc: 'Standar sistem manajemen K3 internasional' },
      { title: 'Permenaker No. 2 Tahun 2023', type: 'Permenaker', year: '2023', desc: 'Pencegahan dan penanganan kekerasan/ pelecehan' }
    ],
    videos: [
      { title: 'Introduction to ISO 45001', type: 'Training Video', duration: '45 min', desc: 'Pengenalan standar ISO 45001' },
      { title: 'Hazard Identification Techniques', type: 'Tutorial', duration: '30 min', desc: 'Teknik identifikasi bahaya' },
      { title: 'Emergency Response Drill', type: 'Simulation', duration: '20 min', desc: 'Simulasi tanggap darurat' },
      { title: 'Mental Health at Work', type: 'Webinar', duration: '60 min', desc: 'Kesehatan mental di tempat kerja' },
      { title: 'Vision Zero Fundamentals', type: 'Training', duration: '40 min', desc: 'Dasar-dasar Vision Zero' },
      { title: 'Incident Investigation', type: 'Tutorial', duration: '35 min', desc: 'Teknik investigasi kecelakaan' }
    ],
    links: [
      { title: 'ILO Safety & Health', url: 'ilo.org/safety', desc: 'Portal K3 resmi ILO' },
      { title: 'Kemenaker RI', url: 'kemnaker.go.id', desc: 'Kementerian Ketenagakerjaan Indonesia' },
      { title: 'WHO Occupational Health', url: 'who.int/occupational_health', desc: 'Program kesehatan kerja WHO' },
      { title: 'ISO 45001 Resources', url: 'iso.org/iso-45001', desc: 'Sumber daya ISO 45001' },
      { title: 'Vision Zero', url: 'visionzero.global', desc: 'Global campaign Vision Zero' },
      { title: 'OSH Wiki', url: 'oshwiki.eu', desc: 'Ensiklopedia K3 online' }
    ]
  };

  const currentResources = resources[activeCategory] || [];

  const getTypeColor = (type) => {
    const colors = {
      'Guideline': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      'Reference': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      'Report': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      'Guide': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
      'Brochure': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
      'Undang-Undang': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
      'Peraturan Pemerintah': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
      'Permenaker': 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300',
      'Standar Nasional': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
      'Training Video': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300',
      'Tutorial': 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300',
      'Simulation': 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300',
      'Webinar': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full text-sm font-semibold">
            <FaBook /> Publikasi & Sumber Daya
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent">
            Publikasi & Sumber Daya
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Kumpulan publikasi, regulasi, video training, dan sumber daya lainnya 
            untuk mendukung implementasi K3 di tempat kerja.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
              }`}
            >
              <cat.icon /> {cat.label}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentResources.map((resource, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all">
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(resource.type)}`}>
                  {resource.type}
                </span>
                {activeCategory === 'links' ? (
                  <FaExternalLinkAlt className="text-amber-500" />
                ) : (
                  <FaDownload className="text-amber-500 cursor-pointer" />
                )}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{resource.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{resource.desc}</p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                {resource.year && <span>📅 {resource.year}</span>}
                {resource.duration && <span>⏱️ {resource.duration}</span>}
                {resource.url && <span className="text-amber-600">{resource.url}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Access */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Akses Cepat</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'ILO OSH Portal', desc: 'Akses publikasi dan data K3 global', action: 'Kunjungi' },
              { title: 'Kemenaker e-Registration', desc: 'Registrasi dan sertifikasi SMK3', action: 'Daftar' },
              { title: 'OSH Training Center', desc: 'Pelatihan online dan sertifikasi', action: 'Pelajari' },
              { title: 'Incident Reporting', desc: 'Laporkan kecelakaan kerja', action: 'Laporkan' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm opacity-90 mb-4">{item.desc}</p>
                <button className="px-4 py-2 bg-white text-amber-600 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors">
                  {item.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicationsResources;

