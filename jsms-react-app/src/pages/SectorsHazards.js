import React, { useState } from 'react';
import { FaIndustry, FaHardHat, FaExclamationTriangle, FaShieldAlt } from 'react-icons/fa';

const SectorsHazards = () => {
  const [activeSector, setActiveSector] = useState('construction');

  const sectors = [
    {
      id: 'construction',
      name: 'Konstruksi',
      icon: '🏗️',
      riskLevel: 'Sangat Tinggi',
      color: 'from-red-500 to-red-600',
      stats: { fatalities: '30%', injuries: '25%', workers: '110 Juta' },
      hazards: [
        { name: 'Jatuh dari ketinggian', level: 'Critical', desc: 'Pekerjaan di scaffolding, atap, atau struktur tinggi tanpa pengaman' },
        { name: 'Tertimpa benda berat', level: 'High', desc: 'Material bangunan, peralatan, atau struktur yang jatuh' },
        { name: 'Terjepit/tertindih', level: 'High', desc: 'Mesin konstruksi, runtuhan tanah, atau struktur runtuh' },
        { name: 'Listrik', level: 'Medium', desc: 'Kabel listrik terbuka, kontak dengan saluran listrik' },
        { name: 'Debu silika', level: 'Medium', desc: 'Paparan debu dari pemotongan beton, batu, atau keramik' }
      ],
      controls: ['Penggunaan APD lengkap', 'Pagar pengaman dan safety net', 'Pelatihan working at height', 'Inspeksi peralatan rutin', 'Sistem izin kerja (PTW)']
    },
    {
      id: 'mining',
      name: 'Pertambangan',
      icon: '⛏️',
      riskLevel: 'Sangat Tinggi',
      color: 'from-orange-500 to-orange-600',
      stats: { fatalities: '15%', injuries: '20%', workers: '45 Juta' },
      hazards: [
        { name: 'Ledakan gas/ debu batubara', level: 'Critical', desc: 'Metana atau debu batubara yang terkumpul dan terbakar' },
        { name: 'Runtuhan tambang', level: 'Critical', desc: 'Keruntuhan atap atau dinding tambang bawah tanah' },
        { name: 'Bising', level: 'High', desc: 'Peralatan berat yang menghasilkan kebisingan >85 dB' },
        { name: 'Getaran', level: 'Medium', desc: 'Pengoperasian alat berat dan bor' },
        { name: 'Paparan kimia', level: 'Medium', desc: 'Asam, alkali, atau bahan kimia pengolahan mineral' }
      ],
      controls: ['Sistem ventilasi dan monitoring gas', 'Penyangga tambang (support)', 'Penggunaan ear muff/plug', 'Pengendalian debu basah', 'Protokol evakuasi darurat']
    },
    {
      id: 'agriculture',
      name: 'Pertanian',
      icon: '🌾',
      riskLevel: 'Tinggi',
      color: 'from-yellow-500 to-yellow-600',
      stats: { fatalities: '12%', injuries: '18%', workers: '1 Miliar' },
      hazards: [
        { name: 'Pestisida', level: 'High', desc: 'Paparan pestisida melalui kulit, pernapasan, atau ingestion' },
        { name: 'Mesin pertanian', level: 'High', desc: 'Traktor, mesin panen, dan peralatan mekanis lainnya' },
        { name: 'Panas/heat stress', level: 'Medium', desc: 'Bekerja di bawah sinar matahari langsung berjam-jam' },
        { name: 'Zoonosis', level: 'Medium', desc: 'Penyakit yang ditularkan dari hewan ke manusia' },
        { name: 'Posisi kerja ergonomis buruk', level: 'Low', desc: 'Membungkuk, berlutut, atau posisi tidak ergonomis' }
      ],
      controls: ['Pelatihan penggunaan pestisida aman', 'Penggunaan APD (sarung tangan, masker)', 'Jadwal kerja yang menghindari panas puncak', 'Vaksinasi hewan', 'Desain alat yang ergonomis']
    },
    {
      id: 'chemical',
      name: 'Industri Kimia',
      icon: '⚗️',
      riskLevel: 'Tinggi',
      color: 'from-purple-500 to-purple-600',
      stats: { fatalities: '8%', injuries: '12%', workers: '20 Juta' },
      hazards: [
        { name: 'Keracunan kimia', level: 'Critical', desc: 'Paparan bahan kimia beracun melalui inhalasi, kulit, atau mata' },
        { name: 'Ledakan/kebakaran', level: 'Critical', desc: 'Bahan kimia mudah terbakar atau reaktif' },
        { name: 'Korosi', level: 'Medium', desc: 'Asam dan basa kuat yang merusak kulit dan jaringan' },
        { name: 'Reaksi kimia tak terkendali', level: 'High', desc: 'Reaksi eksotermis atau pembentukan gas berbahaya' },
        { name: 'Pencemaran lingkungan', level: 'Medium', desc: 'Tumpahan atau emisi ke lingkungan' }
      ],
      controls: ['Engineering controls (ventilasi, enclosure)', 'Sistem deteksi gas dan alarm', 'Prosedur lock-out/tag-out', 'Pelatihan handling bahan kimia', 'Rencana tanggap darurat']
    },
    {
      id: 'manufacturing',
      name: 'Manufaktur',
      icon: '🏭',
      riskLevel: 'Medium-Tinggi',
      color: 'from-blue-500 to-blue-600',
      stats: { fatalities: '10%', injuries: '22%', workers: '460 Juta' },
      hazards: [
        { name: 'Mesin bergerak', level: 'High', desc: 'Bagian mesin yang berputar, bergerak, atau berputar' },
        { name: 'Noise', level: 'High', desc: 'Kebisingan dari proses produksi mekanis' },
        { name: 'Ergonomi', level: 'Medium', desc: 'Gerakan berulang, angkat berat, atau posisi statis' },
        { name: 'Paparan logam berat', level: 'Medium', desc: 'Timbal, merkuri, kadmium dalam proses produksi' },
        { name: 'Kelelahan', level: 'Low', desc: 'Shift panjang atau jam kerja berlebihan' }
      ],
      controls: ['Pengaman mesin (guard)', 'Kontrol kebisingan engineering', 'Rotasi pekerjaan', 'Pemeriksaan kesehatan berkala', 'Manajemen shift yang baik']
    },
    {
      id: 'healthcare',
      name: 'Kesehatan',
      icon: '🏥',
      riskLevel: 'Medium',
      color: 'from-teal-500 to-teal-600',
      stats: { fatalities: '3%', injuries: '15%', workers: '90 Juta' },
      hazards: [
        { name: 'Infeksi nosokomial', level: 'High', desc: 'Paparan patogen dari pasien atau lingkungan' },
        { name: 'Cedera punggung', level: 'High', desc: 'Mengangkat dan memindahkan pasien' },
        { name: 'Kekerasan', level: 'Medium', desc: 'Kekerasan verbal atau fisik dari pasien/keluarga' },
        { name: 'Radiasi', level: 'Medium', desc: 'Paparan radiasi dari peralatan medis' },
        { name: 'Stres', level: 'Medium', desc: 'Tekanan kerja tinggi dan beban emosional' }
      ],
      controls: ['Protokol PPE dan hand hygiene', 'Alat bantu pengangkut pasien', 'Pelatihan de-escalation', 'Monitoring dosis radiasi', 'Program kesehatan mental']
    }
  ];

  const currentSector = sectors.find(s => s.id === activeSector);

  const getLevelColor = (level) => {
    const colors = {
      'Critical': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
      'High': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
      'Medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
      'Low': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50/20 to-orange-50 dark:from-slate-900 dark:via-slate-900 dark:to-red-950/20">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-full text-sm font-semibold">
            <FaIndustry /> Sektor & Bahaya
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
            Sektor & Bahaya Spesifik
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Setiap sektor industri memiliki karakteristik bahaya yang unik. 
            Memahami bahaya spesifik sektor adalah kunci untuk pencegahan yang efektif.
          </p>
        </div>

        {/* Sector Selector */}
        <div className="flex flex-wrap justify-center gap-3">
          {sectors.map(sector => (
            <button
              key={sector.id}
              onClick={() => setActiveSector(sector.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all ${
                activeSector === sector.id
                  ? 'bg-gradient-to-r ' + sector.color + ' text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="text-xl">{sector.icon}</span>
              {sector.name}
            </button>
          ))}
        </div>

        {/* Sector Detail */}
        {currentSector && (
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            {/* Header */}
            <div className={`bg-gradient-to-r ${currentSector.color} p-8 text-white`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl">{currentSector.icon}</span>
                  <div>
                    <h2 className="text-3xl font-bold">{currentSector.name}</h2>
                    <p className="opacity-90">Tingkat Risiko: {currentSector.riskLevel}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-black">{currentSector.stats.fatalities}</p>
                    <p className="text-xs opacity-80">Kematian Global</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black">{currentSector.stats.injuries}</p>
                    <p className="text-xs opacity-80">Cedera Global</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black">{currentSector.stats.workers}</p>
                    <p className="text-xs opacity-80">Pekerja</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8">
              {/* Hazards */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FaExclamationTriangle className="text-red-500" /> Bahaya Utama
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {currentSector.hazards.map((hazard, idx) => (
                  <div key={idx} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-gray-900 dark:text-white">{hazard.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getLevelColor(hazard.level)}`}>
                        {hazard.level}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{hazard.desc}</p>
                  </div>
                ))}
              </div>

              {/* Controls */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FaShieldAlt className="text-green-500" /> Pengendalian Rekomendasi
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
                {currentSector.controls.map((control, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 border border-green-100 dark:border-green-800/30">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mb-3">
                      <span className="text-white text-sm font-bold">{idx + 1}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{control}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Global Stats */}
        <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Statistik Global K3 per Sektor</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <p className="text-4xl font-black mb-2">2.78 Juta</p>
              <p className="text-sm opacity-90">Kematian per Tahun</p>
              <p className="text-xs opacity-70 mt-2">Konstruksi & Pertambangan tertinggi</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <p className="text-4xl font-black mb-2">374 Juta</p>
              <p className="text-sm opacity-90">Cedera Non-Fatal</p>
              <p className="text-xs opacity-70 mt-2">Manufaktur & Pertanian terbanyak</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <p className="text-4xl font-black mb-2">$3.9 Triliun</p>
              <p className="text-sm opacity-90">Biaya Ekonomi</p>
              <p className="text-xs opacity-70 mt-2">4% PDB global hilang per tahun</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectorsHazards;

