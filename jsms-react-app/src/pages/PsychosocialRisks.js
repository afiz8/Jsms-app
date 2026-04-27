import React, { useState } from 'react';
import { FaBrain, FaHeart, FaUsers, FaExclamationTriangle, FaShieldAlt } from 'react-icons/fa';

const PsychosocialRisks = () => {
  const [activeTab, setActiveTab] = useState('stress');

  const tabs = [
    { id: 'stress', label: 'Stres Kerja', icon: FaExclamationTriangle },
    { id: 'harassment', label: 'Pelecehan', icon: FaUsers },
    { id: 'violence', label: 'Kekerasan', icon: FaShieldAlt },
    { id: 'mental', label: 'Kesehatan Mental', icon: FaBrain }
  ];

  const content = {
    stress: {
      title: 'Stres Kerja',
      description: 'Stres kerja adalah respons fisik dan emosional yang merusak ketika persyaratan pekerjaan tidak sesuai dengan kemampuan, sumber daya, atau kebutuhan pekerja.',
      causes: [
        'Beban kerja berlebihan (overload)',
        'Tuntutan waktu yang ketat',
        'Kurangnya kontrol atas pekerjaan',
        'Konflik peran dan ambiguitas',
        'Ketidakpastian pekerjaan',
        'Kurangnya dukungan sosial',
        'Diskriminasi dan ketidakadilan'
      ],
      effects: [
        'Gangguan tidur dan kelelahan',
        'Gangguan pencernaan',
        'Penyakit kardiovaskular',
        'Gangguan kecemasan dan depresi',
        'Penurunan produktivitas',
        'Absenteeism dan turnover tinggi'
      ],
      prevention: [
        'Redesign pekerjaan (job redesign)',
        'Pelatihan manajemen stres',
        'Fleksibilitas jam kerja',
        'Program Employee Assistance (EAP)',
        'Komunikasi terbuka',
        'Pengakuan dan reward'
      ]
    },
    harassment: {
      title: 'Pelecehan di Tempat Kerja',
      description: 'Perilaku yang tidak diinginkan yang dilakukan dengan tujuan atau efek melukai martabat seseorang dan menciptakan lingkungan kerja yang mengintimidasi, bermusuhan, atau menghina.',
      types: [
        { name: 'Pelecehan Seksual', desc: 'Perilaku seksual yang tidak diinginkan, komentar, atau sentuhan' },
        { name: 'Pelecehan Verbal', desc: 'Penghinaan, ejekan, atau komentar merendahkan' },
        { name: 'Pelecehan Non-Verbal', desc: 'Gerakan, ekspresi, atau tindakan mengintimidasi' },
        { name: 'Pelecehan Online', desc: 'Cyberbullying, pesan tidak diinginkan di media digital' },
        { name: 'Pelecehan Kuasa', desc: 'Abuse of power oleh atasan terhadap bawahan' }
      ],
      prevention: [
        'Kebijakan zero tolerance',
        'Pelatihan kesadaran untuk semua level',
        'Mekanisme pelaporan yang aman',
        'Investigasi cepat dan adil',
        'Sanksi yang konsisten',
        'Dukungan untuk korban'
      ]
    },
    violence: {
      title: 'Kekerasan di Tempat Kerja',
      description: 'Insiden di mana seseorang diserang, diancam, atau mengalami kekerasan dalam kaitannya dengan pekerjaannya.',
      types: [
        { name: 'Kekerasan Fisik', desc: 'Pukulan, tendangan, atau serangan fisik lainnya' },
        { name: 'Kekerasan Psikologis', desc: 'Ancaman, intimidasi, atau pelecehan emosional' },
        { name: 'Kekerasan dari Pihak Ketiga', desc: 'Serangan dari pelanggan, pasien, atau pengunjung' },
        { name: 'Kekerasan Internal', desc: 'Konflik antar rekan kerja atau atasan-bawahan' }
      ],
      highRisk: ['Kesehatan', 'Keamanan', 'Transportasi', 'Perhotelan', 'Pendidikan', 'Layanan Publik'],
      prevention: [
        'Penilaian risiko kekerasan',
        'Protokol keamanan fisik',
        'Pelatihan penanganan konflik',
        'Tombol darurat dan alarm',
        'Prosedur evakuasi',
        'Dukungan pasca-kejadian'
      ]
    },
    mental: {
      title: 'Kesehatan Mental di Tempat Kerja',
      description: 'Kondisi di mana pekerja dapat menyadari potensi dirinya, mengatasi tekanan normal, bekerja produktif, dan berkontribusi pada komunitasnya.',
      issues: [
        { name: 'Burnout', desc: 'Kelelahan emosional, depersonalisasi, dan berkurangnya pencapaian pribadi' },
        { name: 'Depresi', desc: 'Perasaan sedih berkepanjangan, kehilangan minat, dan gangguan fungsi' },
        { name: 'Kecemasan', desc: 'Kekhawatiran berlebihan yang mengganggu aktivitas sehari-hari' },
        { name: 'PTSD', desc: 'Gangguan stres pasca trauma akibat kejadian traumatis di tempat kerja' },
        { name: 'Substansi Abuse', desc: 'Ketergantungan alkohol atau obat-obatan sebagai coping mechanism' }
      ],
      strategies: [
        'Destigmatisasi kesehatan mental',
        'Akses ke konseling profesional',
        'Program mindfulness dan relaksasi',
        'Work-life balance policies',
        'Pelatihan manajer untuk deteksi dini',
        'Peer support programs'
      ]
    }
  };

  const current = content[activeTab];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 dark:bg-violet-900/30 text-violet-800 dark:text-violet-300 rounded-full text-sm font-semibold">
            <FaBrain /> Risiko Psikososial
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Risiko Psikososial
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Faktor-faktor di tempat kerja yang dapat mempengaruhi kesehatan mental dan kesejahteraan psikologis pekerja. 
            Isu ini semakin diakui sebagai bagian integral dari K3.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { value: '12 Miliar', label: 'Hari Kerja Hilang/tahun', color: 'from-violet-500 to-violet-600' },
            { value: '$1 Triliun', label: 'Biaya Ekonomi Global', color: 'from-purple-500 to-purple-600' },
            { value: '15%', label: 'Pekerja Mengalami Masalah', color: 'from-pink-500 to-pink-600' },
            { value: '4:1', label: 'ROI Investasi Kesehatan Mental', color: 'from-rose-500 to-rose-600' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <FaHeart className="text-white" />
              </div>
              <p className="text-2xl font-black text-gray-900 dark:text-white mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          ))}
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
                    ? 'bg-violet-500 text-white'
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

            {activeTab === 'stress' && (
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-red-700 dark:text-red-300 mb-4">Penyebab</h3>
                  <ul className="space-y-2">
                    {current.causes.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="text-red-500 mt-1">•</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-orange-700 dark:text-orange-300 mb-4">Dampak</h3>
                  <ul className="space-y-2">
                    {current.effects.map((e, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="text-orange-500 mt-1">•</span> {e}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-green-700 dark:text-green-300 mb-4">Pencegahan</h3>
                  <ul className="space-y-2">
                    {current.prevention.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="text-green-500 mt-1">•</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {(activeTab === 'harassment' || activeTab === 'violence') && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Jenis-jenis</h3>
                  <div className="space-y-3">
                    {current.types.map((t, i) => (
                      <div key={i} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                        <h4 className="font-bold text-violet-700 dark:text-violet-300">{t.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{t.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Pencegahan</h3>
                  <div className="space-y-3">
                    {current.prevention.map((p, i) => (
                      <div key={i} className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                        <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm font-bold">{i + 1}</span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{p}</p>
                      </div>
                    ))}
                  </div>
                  {activeTab === 'violence' && (
                    <div className="mt-6">
                      <h4 className="font-bold text-gray-900 dark:text-white mb-3">Sektor Berisiko Tinggi</h4>
                      <div className="flex flex-wrap gap-2">
                        {current.highRisk.map((s, i) => (
                          <span key={i} className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-xs font-semibold">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'mental' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Isu Kesehatan Mental</h3>
                  <div className="space-y-3">
                    {current.issues.map((issue, i) => (
                      <div key={i} className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-xl p-4 border border-violet-100 dark:border-violet-800/30">
                        <h4 className="font-bold text-violet-700 dark:text-violet-300">{issue.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{issue.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Strategi Intervensi</h3>
                  <div className="space-y-3">
                    {current.strategies.map((s, i) => (
                      <div key={i} className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4">
                        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm font-bold">{i + 1}</span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{s}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Framework */}
        <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Kerangka Kerja ILO untuk Kesehatan Mental</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4">🛡️ Perlindungan</h3>
              <p className="text-sm opacity-90">Melindungi pekerja dari faktor risiko psikososial melalui kebijakan dan praktik kerja yang aman.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4">📢 Promosi</h3>
              <p className="text-sm opacity-90">Mempromosikan kesehatan mental positif melalui budaya kerja yang mendukung dan program kesejahteraan.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4">🤝 Dukungan</h3>
              <p className="text-sm opacity-90">Menyediakan dukungan bagi pekerja yang mengalami masalah kesehatan mental melalui layanan profesional.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PsychosocialRisks;

