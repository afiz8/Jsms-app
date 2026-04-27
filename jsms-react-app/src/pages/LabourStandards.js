import React, { useState } from 'react';
import { FaBook, FaGlobe, FaCheckCircle, FaTimesCircle, FaFileContract } from 'react-icons/fa';

const LabourStandards = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  const conventions = [
    {
      number: 'C155',
      year: '1981',
      title: 'Keselamatan dan Kesehatan Kerja',
      desc: 'Konvensi utama ILO tentang K3 yang menetapkan kerangwa kerja untuk sistem manajemen K3 di tingkat nasional dan perusahaan.',
      status: 'ratified',
      ratifiedDate: '18 Juni 1986',
      keyPoints: ['Hak pekerja atas K3', 'Kewajiban pemberi kerja', 'Partisipasi pekerja', 'Penegakan hukum']
    },
    {
      number: 'C187',
      year: '2006',
      title: 'Kerangka Promosi K3',
      desc: 'Konvensi yang mempromosikan budaya pencegahan K3 melalui sistem manajemen yang efektif dan berkelanjutan.',
      status: 'ratified',
      ratifiedDate: '15 Juli 2015',
      keyPoints: ['Sistem manajemen K3', 'Pencegahan berkelanjutan', 'Budaya K3', 'Kerja sama internasional']
    },
    {
      number: 'C161',
      year: '1985',
      title: 'Layanan Kesehatan Kerja',
      desc: 'Konvensi tentang pelayanan kesehatan kerja untuk pekerja, termasuk pemeriksaan kesehatan dan konsultasi.',
      status: 'not-ratified',
      ratifiedDate: '-',
      keyPoints: ['Pemeriksaan kesehatan', 'Konsultasi medis', 'Rekam medis', 'Kerahasiaan data']
    },
    {
      number: 'C167',
      year: '1988',
      title: 'Keselamatan dan Kesehatan dalam Konstruksi',
      desc: 'Konvensi khusus untuk sektor konstruksi yang mengatur keselamatan di lokasi konstruksi.',
      status: 'not-ratified',
      ratifiedDate: '-',
      keyPoints: ['Perencanaan K3', 'Pelatihan pekerja', 'Peralatan aman', 'Koordinasi proyek']
    },
    {
      number: 'C176',
      year: '1995',
      title: 'Pencegahan Kecelakaan Major dalam Industri',
      desc: 'Konvensi tentang pencegahan kecelakaan besar dalam industri yang menangani bahan berbahaya.',
      status: 'not-ratified',
      ratifiedDate: '-',
      keyPoints: ['Identifikasi bahaya major', 'Sistem manajemen risiko', 'Rencana darurat', 'Pelaporan insiden']
    },
    {
      number: 'P155',
      year: '2002',
      title: 'Protokol K3 (C155)',
      desc: 'Protokol tambahan untuk Konvensi C155 yang memperkuat mekanisme pelaporan dan penegakan.',
      status: 'ratified',
      ratifiedDate: '15 Juli 2015',
      keyPoints: ['Pelaporan sistematis', 'Transparansi data', 'Akuntabilitas', 'Kerja sama regional']
    }
  ];

  const filteredConventions = filterStatus === 'all' 
    ? conventions 
    : conventions.filter(c => c.status === filterStatus);

  const recommendations = [
    { number: 'R164', title: 'Keselamatan dan Kesehatan Kerja', year: '1981' },
    { number: 'R194', title: 'Daftar Penyakit Akibat Kerja', year: '2002' },
    { number: 'R197', title: 'Kerangka Promosi K3', year: '2006' },
    { number: 'R192', title: 'Pencegahan Kecelakaan Major', year: '1993' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full text-sm font-semibold">
            <FaGlobe /> Standar Internasional
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">
            Standar Ketenagakerjaan ILO
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Konvensi dan rekomendasi ILO yang menetapkan standar minimum untuk keselamatan dan kesehatan kerja 
            di seluruh dunia, yang menjadi acuan bagi negara-negara anggota.
          </p>
        </div>

        {/* Filter */}
        <div className="flex justify-center gap-3">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'ratified', label: 'Diratifikasi' },
            { id: 'not-ratified', label: 'Belum Diratifikasi' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterStatus(f.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                filterStatus === f.id
                  ? 'bg-amber-500 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Conventions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredConventions.map((conv, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                  <FaFileContract className="text-2xl text-white" />
                </div>
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                  conv.status === 'ratified' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' 
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                }`}>
                  {conv.status === 'ratified' ? <FaCheckCircle /> : <FaTimesCircle />}
                  {conv.status === 'ratified' ? 'Diratifikasi' : 'Belum'}
                </div>
              </div>
              <div className="mb-3">
                <span className="text-2xl font-black text-amber-600 dark:text-amber-400">{conv.number}</span>
                <span className="text-sm text-gray-400 ml-2">({conv.year})</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{conv.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{conv.desc}</p>
              {conv.status === 'ratified' && (
                <p className="text-xs text-green-600 dark:text-green-400 font-medium mb-3">
                  Diratifikasi: {conv.ratifiedDate}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {conv.keyPoints.map((point, i) => (
                  <span key={i} className="px-2 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 rounded text-xs">
                    {point}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <FaBook className="text-amber-500" /> Rekomendasi ILO Terkait K3
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl">
                <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{rec.number}</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{rec.title}</h4>
                  <p className="text-sm text-gray-500">Tahun {rec.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Indonesia Status */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">Status Ratifikasi Indonesia</h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <p className="text-4xl font-black mb-2">3</p>
              <p className="text-sm opacity-90">Konvensi Diratifikasi</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <p className="text-4xl font-black mb-2">3</p>
              <p className="text-sm opacity-90">Belum Diratifikasi</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <p className="text-4xl font-black mb-2">50%</p>
              <p className="text-sm opacity-90">Tingkat Ratifikasi</p>
            </div>
          </div>
          <p className="text-center mt-6 text-sm opacity-80">
            Indonesia telah meratifikasi C155, C187, dan P155. Ratifikasi konvensi tambahan 
            akan memperkuat perlindungan K3 bagi pekerja Indonesia.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LabourStandards;

