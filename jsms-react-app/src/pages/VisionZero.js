import React, { useState } from 'react';
import { FaBullseye, FaCheckCircle, FaUsers, FaLightbulb, FaHandshake, FaChartLine, FaShieldAlt } from 'react-icons/fa';

const VisionZero = () => {
  const [activeRule, setActiveRule] = useState(0);

  const goldenRules = [
    {
      icon: FaBullseye,
      title: 'Kepemimpinan & Komitmen',
      desc: 'Kepemimpinan yang kuat dan komitmen yang tak terbatas dari semua level manajemen untuk keselamatan dan kesehatan.',
      actions: ['Tetapkan kebijakan K3 yang jelas', 'Alokasikan sumber daya yang cukup', 'Tunjukkan komitmen melalui tindakan', 'Libatkan pekerja dalam pengambilan keputusan']
    },
    {
      icon: FaUsers,
      title: 'Identifikasi Bahaya & Kontrol Risiko',
      desc: 'Identifikasi semua bahaya di tempat kerja dan implementasi kontrol risiko yang efektif menggunakan hierarki kontrol.',
      actions: ['Lakukan risk assessment rutin', 'Dokumentasikan semua bahaya', 'Terapkan hierarki kontrol', 'Review dan update kontrol secara berkala']
    },
    {
      icon: FaLightbulb,
      title: 'Kualifikasi & Pelatihan',
      desc: 'Pastikan semua pekerja memiliki kualifikasi dan pelatihan yang memadai untuk melakukan pekerjaan dengan aman.',
      actions: ['Assess kompetensi pekerja', 'Sediakan pelatihan K3', 'Dokumentasikan sertifikasi', 'Evaluasi efektivitas pelatihan']
    },
    {
      icon: FaHandshake,
      title: 'Kerja Sama & Komunikasi',
      desc: 'Bangun budaya kerja sama dan komunikasi terbuka antara manajemen dan pekerja tentang isu K3.',
      actions: ['Bentuk komite K3', 'Adakan safety meeting rutin', 'Sediakan saluran komunikasi terbuka', 'Libatkan pekerja dalam investigasi']
    },
    {
      icon: FaChartLine,
      title: 'Peningkatan Berkelanjutan',
      desc: 'Terus pantau, evaluasi, dan tingkatkan kinerja K3 melalui audit, review, dan pembelajaran dari insiden.',
      actions: ['Lakukan audit internal', 'Tinjau kinerja K3 berkala', 'Analisis tren insiden', 'Implementasi best practices']
    },
    {
      icon: FaShieldAlt,
      title: 'Keselamatan Proses & Produk',
      desc: 'Integrasikan keselamatan dalam semua proses bisnis dan desain produk dari awal.',
      actions: ['Safety by design', 'Proses aman secara inheren', 'Evaluasi lifecycle produk', 'Kolaborasi dengan pemasok']
    },
    {
      icon: FaCheckCircle,
      title: 'Kesiapsiagaan & Respons Darurat',
      desc: 'Siapkan rencana dan prosedur untuk menangani keadaan darurat secara efektif dan cepat.',
      actions: ['Rencana tanggap darurat', 'Latihan evakuasi rutin', 'Peralatan P3K lengkap', 'Koordinasi dengan pihak eksternal']
    }
  ];

  const commitments = [
    { title: 'Zero Fatalities', desc: 'Tidak ada kematian akibat kecelakaan kerja', icon: '💀' },
    { title: 'Zero Injuries', desc: 'Tidak ada cedera serius di tempat kerja', icon: '🤕' },
    { title: 'Zero Diseases', desc: 'Tidak ada penyakit akibat kerja', icon: '🦠' },
    { title: 'Zero Harm', desc: 'Tidak ada dampak negatif pada lingkungan', icon: '🌱' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-green-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-semibold">
            <FaBullseye /> Vision Zero
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Vision Zero
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Filosofi dan strategi global yang bertujuan mencapai nol kecelakaan, nol cedera, 
            dan nol penyakit akibat kerja melalui pencegahan yang proaktif dan sistematis.
          </p>
        </div>

        {/* Vision Zero Commitments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {commitments.map((item, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center border border-gray-100 dark:border-gray-700">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* 7 Golden Rules */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            7 Aturan Emas Vision Zero
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Rule Selector */}
            <div className="space-y-3">
              {goldenRules.map((rule, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveRule(idx)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
                    activeRule === idx
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activeRule === idx ? 'bg-white/20' : 'bg-green-100 dark:bg-green-900/30'
                  }`}>
                    <rule.icon className={activeRule === idx ? 'text-white' : 'text-green-600'} />
                  </div>
                  <div>
                    <p className="font-semibold">{rule.title}</p>
                    <p className={`text-xs ${activeRule === idx ? 'opacity-80' : 'text-gray-400'}`}>
                      Aturan {idx + 1}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Rule Detail */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                  {React.createElement(goldenRules[activeRule].icon, { className: 'text-3xl text-white' })}
                </div>
                <div>
                  <span className="text-sm text-green-600 dark:text-green-400 font-semibold">Aturan {activeRule + 1}</span>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{goldenRules[activeRule].title}</h3>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                {goldenRules[activeRule].desc}
              </p>
              <h4 className="font-bold text-gray-900 dark:text-white mb-4">Tindakan Utama:</h4>
              <div className="space-y-3">
                {goldenRules[activeRule].actions.map((action, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaCheckCircle className="text-white text-sm" />
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Principles */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Prinsip Dasar Vision Zero</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Semua Kecelakaan Bisa Dicegah', desc: 'Tidak ada kecelakaan yang "tak terhindari". Setiap kecelakaan memiliki penyebab yang dapat diidentifikasi dan dicegah.' },
              { title: 'Keselamatan adalah Investasi', desc: 'Investasi dalam K3 menghasilkan pengembalian berlipat melalui pengurangan biaya dan peningkatan produktivitas.' },
              { title: 'Tanggung Jawab Bersama', desc: 'Keselamatan adalah tanggung jawab bersama pemerintah, pengusaha, pekerja, dan masyarakat.' }
            ].map((principle, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-3">{principle.title}</h3>
                <p className="text-sm opacity-90">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Dampak Vision Zero
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { country: 'Jerman', result: '-60% kecelakaan fatal', period: '2000-2020', desc: 'Implementasi Vision Zero di sektor konstruksi dan manufaktur' },
              { country: 'Swedia', result: '-70% cedera kerja', period: '1995-2015', desc: 'Sistem K3 berbasis Vision Zero di seluruh sektor' },
              { country: 'Singapura', result: '-50% kecelakaan fatal', period: '2010-2020', desc: 'Workplace Safety & Health Vision Zero campaign' }
            ].map((story, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{story.country}</h3>
                <p className="text-2xl font-black text-green-600 dark:text-green-400 mb-2">{story.result}</p>
                <p className="text-sm text-gray-500 mb-3">{story.period}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{story.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisionZero;

