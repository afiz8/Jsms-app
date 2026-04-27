import React, { useState } from 'react';
import { FaCogs, FaCheckCircle, FaClipboardList, FaUsers, FaChartLine, FaShieldAlt } from 'react-icons/fa';

const OSHManagementSystems = () => {
  const [activeSystem, setActiveSystem] = useState('iso45001');

  const systems = [
    {
      id: 'iso45001',
      name: 'ISO 45001:2018',
      icon: '📋',
      color: 'from-blue-500 to-blue-600',
      description: 'Standar internasional untuk sistem manajemen K3 yang menggantikan OHSAS 18001. Berbasis High Level Structure (HLS) yang sama dengan ISO 9001 dan ISO 14001.',
      clauses: [
        { num: '4', title: 'Konteks Organisasi', desc: 'Memahami organisasi dan konteksnya, kebutuhan pihak terkait, ruang lingkup sistem' },
        { num: '5', title: 'Kepemimpinan', desc: 'Komitenmen kepemimpinan, kebijakan K3, peran, tanggung jawab, dan wewenang' },
        { num: '6', title: 'Perencanaan', desc: 'Tindakan untuk mengatasi risiko dan peluang, tujuan K3, perencanaan perubahan' },
        { num: '7', title: 'Dukungan', desc: 'Sumber daya, kompetensi, kesadaran, komunikasi, informasi terdokumentasi' },
        { num: '8', title: 'Operasi', desc: 'Perencanaan dan pengendalian operasi, persiapan darurat, eliminasi bahaya' },
        { num: '9', title: 'Evaluasi Kinerja', desc: 'Monitoring, pengukuran, analisis, evaluasi, audit internal, tinjauan manajemen' },
        { num: '10', title: 'Peningkatan', desc: 'Ketidaksesuaian, tindakan korektif, peningkatan berkelanjutan' }
      ],
      benefits: ['Mengurangi kecelakaan & penyakit', 'Meningkatkan kepatuhan hukum', 'Meningkatkan reputasi', 'Mengurangi biaya asuransi', 'Meningkatkan produktivitas']
    },
    {
      id: 'iloosh',
      name: 'ILO-OSH 2001',
      icon: '🏛️',
      color: 'from-emerald-500 to-emerald-600',
      description: 'Pedoman ILO untuk sistem manajemen K3 yang dirancang untuk membantu negara-negara anggota dalam mengembangkan sistem nasional dan perusahaan.',
      clauses: [
        { num: '3.1', title: 'Kebijakan Nasional', desc: 'Kerangka kerja kebijakan, program nasional, sistem inspeksi' },
        { num: '3.2', title: 'Sistem Perusahaan', desc: 'Kebijakan K3, organisasi, perencanaan & implementasi, evaluasi' },
        { num: '3.3', title: 'Partisipasi Pekerja', desc: 'Hak dan kewajiban pekerja, konsultasi, komite K3' },
        { num: '3.4', title: 'Kompetensi & Pelatihan', desc: 'Persyaratan kompetensi, program pelatihan, informasi' },
        { num: '3.5', title: 'Dokumentasi', desc: 'Sistem dokumentasi, catatan, manajemen dokumen' },
        { num: '3.6', title: 'Audit & Review', desc: 'Audit internal, tinjauan manajemen, tindak lanjut' }
      ],
      benefits: ['Sesuai dengan konvensi ILO', 'Fleksibel untuk semua ukuran', 'Mendorong partisipasi pekerja', 'Mendukung tripartit', 'Gratis untuk digunakan']
    },
    {
      id: 'smk3',
      name: 'SMK3 Indonesia',
      icon: '🇮🇩',
      color: 'from-red-500 to-red-600',
      description: 'Sistem Manajemen Keselamatan dan Kesehatan Kerja berdasarkan PP No. 50/2012 dan Permenaker No. 5/2018. Wajib untuk perusahaan dengan risiko tinggi.',
      clauses: [
        { num: '1', title: 'Kebijakan & Komitmen', desc: 'Kebijakan K3 ditandatangani direksi, komitmen sumber daya' },
        { num: '2', title: 'Perencanaan', desc: 'Identifikasi bahaya, penilaian risiko, program K3, rencana darurat' },
        { num: '3', title: 'Implementasi', desc: 'Struktur organisasi, pelatihan, komunikasi, dokumentasi, pengendalian operasional' },
        { num: '4', title: 'Pengukuran & Evaluasi', desc: 'Monitoring, investigasi insiden, audit internal, tinjauan manajemen' },
        { num: '5', title: 'Peningkatan', desc: 'Tindakan korektif, tindakan pencegahan, review berkala' }
      ],
      benefits: ['Kepatuhan regulasi Indonesia', 'Sertifikasi resmi Kemenaker', 'Mengurangi sanksi', 'Meningkatkan citra perusahaan', 'Akses ke proyek pemerintah']
    }
  ];

  const currentSystem = systems.find(s => s.id === activeSystem);

  const implementationSteps = [
    { step: '1', title: 'Komitenmen Kepemimpinan', desc: 'Dukungan penuh dari manajemen puncak' },
    { step: '2', title: 'Tim Pembentuk', desc: 'Bentuk tim lintas fungsi untuk implementasi' },
    { step: '3', title: 'Gap Analysis', desc: 'Evaluasi kondisi saat ini vs standar' },
    { step: '4', title: 'Perencanaan', desc: 'Rencana implementasi dengan timeline' },
    { step: '5', title: 'Dokumentasi', desc: 'Buat kebijakan, prosedur, dan instruksi' },
    { step: '6', title: 'Implementasi', desc: 'Jalankan sistem di seluruh organisasi' },
    { step: '7', title: 'Audit Internal', desc: 'Verifikasi efektivitas sistem' },
    { step: '8', title: 'Sertifikasi', desc: 'Audit eksternal oleh lembaga sertifikasi' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 rounded-full text-sm font-semibold">
            <FaCogs /> Sistem Manajemen K3
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Sistem Manajemen K3
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Kerangka kerja terstruktur untuk mengelola risiko K3, memastikan kepatuhan, 
            dan mendorong peningkatan berkelanjutan dalam keselamatan dan kesehatan kerja.
          </p>
        </div>

        {/* System Selector */}
        <div className="flex flex-wrap justify-center gap-3">
          {systems.map(sys => (
            <button
              key={sys.id}
              onClick={() => setActiveSystem(sys.id)}
              className={`flex items-center gap-2 px-6 py-4 rounded-xl font-semibold transition-all ${
                activeSystem === sys.id
                  ? 'bg-gradient-to-r ' + sys.color + ' text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="text-2xl">{sys.icon}</span>
              {sys.name}
            </button>
          ))}
        </div>

        {/* System Detail */}
        {currentSystem && (
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className={`bg-gradient-to-r ${currentSystem.color} p-8 text-white`}>
              <div className="flex items-center gap-4">
                <span className="text-5xl">{currentSystem.icon}</span>
                <div>
                  <h2 className="text-3xl font-bold">{currentSystem.name}</h2>
                  <p className="opacity-90 mt-2">{currentSystem.description}</p>
                </div>
              </div>
            </div>
            <div className="p-8">
              {/* Clauses */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Klausul/Komponen Utama</h3>
              <div className="space-y-4 mb-8">
                {currentSystem.clauses.map((clause, idx) => (
                  <div key={idx} className="flex gap-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-5">
                    <div className={`w-12 h-12 bg-gradient-to-r ${currentSystem.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold">{clause.num}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">{clause.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{clause.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Benefits */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Manfaat Implementasi</h3>
              <div className="grid md:grid-cols-5 gap-3">
                {currentSystem.benefits.map((benefit, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 text-center border border-green-100 dark:border-green-800/30">
                    <FaCheckCircle className="text-green-500 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Implementation Steps */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Langkah Implementasi Sistem Manajemen K3
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {implementationSteps.map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 relative">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white font-bold">{item.step}</span>
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Perbandingan Sistem Manajemen K3</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left p-4">Aspek</th>
                  <th className="text-left p-4">ISO 45001</th>
                  <th className="text-left p-4">ILO-OSH 2001</th>
                  <th className="text-left p-4">SMK3 Indonesia</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Fokus', 'Risiko & peluang', 'Pencegahan & partisipasi', 'Kepatuhan regulasi RI'],
                  ['Cakupan', 'Global', 'Global (ILO)', 'Indonesia'],
                  ['Sertifikasi', 'Ya (akreditasi)', 'Tidak wajib', 'Wajib (risiko tinggi)'],
                  ['Biaya', 'Berbayar', 'Gratis', 'Biaya audit Kemenaker'],
                  ['Struktur', 'HLS (10 klausul)', '5 komponen', '5 elemen'],
                  ['Partisipasi pekerja', 'Wajib', 'Sangat ditekankan', 'Wajib']
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/10">
                    {row.map((cell, i) => (
                      <td key={i} className="p-4">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OSHManagementSystems;

