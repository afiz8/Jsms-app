import React, { useState } from 'react';
import { FaStethoscope, FaLungs, FaBrain, FaBone, FaEye, FaEarListen } from 'react-icons/fa';

const OccupationalDiseases = () => {
  const [activeCategory, setActiveCategory] = useState('respiratory');

  const categories = [
    { id: 'respiratory', name: 'Pernapasan', icon: FaLungs },
    { id: 'musculoskeletal', name: 'Muskuloskeletal', icon: FaBone },
    { id: 'dermatological', name: 'Kulit', icon: FaStethoscope },
    { id: 'neurological', name: 'Neurologis', icon: FaBrain },
    { id: 'sensory', name: 'Indra', icon: FaEye },
    { id: 'cancer', name: 'Kanker', icon: FaStethoscope }
  ];

  const diseases = {
    respiratory: [
      { name: 'Pneumokoniosis (Silikosis)', cause: 'Debu silika bebas', sectors: 'Pertambangan, Konstruksi', symptoms: 'Sesak napas, batuk kronis', prevention: 'Kontrol debu, masker respirator' },
      { name: 'Asbestosis', cause: 'Serat asbestos', sectors: 'Konstruksi, Perkapalan', symptoms: 'Sesak napas, nyeri dada', prevention: 'Penggantian material, enclosure' },
      { name: 'Byssinosis', cause: 'Debu kapas/tekstil', sectors: 'Industri Tekstil', symptoms: 'Sesak napas, mengi', prevention: 'Ventilasi, rotasi pekerjaan' },
      { name: 'Asma Kerja', cause: 'Alergen/sensitizer', sectors: 'Farmasi, Makanan', symptoms: 'Mengi, sesak, batuk', prevention: 'Substitusi bahan, PPE' }
    ],
    musculoskeletal: [
      { name: 'Low Back Pain', cause: 'Angkat berat, postur buruk', sectors: 'Logistik, Konstruksi', symptoms: 'Nyeri punggung bawah', prevention: 'Teknik angkat benar, mekanisasi' },
      { name: 'Carpal Tunnel Syndrome', cause: 'Gerakan berulang', sectors: 'Manufaktur, Perakitan', symptoms: 'Kesemutan, nyeri pergelangan', prevention: 'Istirahat, ergonomi, stretching' },
      { name: 'Tendinitis', cause: 'Overuse, gerakan repetitif', sectors: 'Industri, Pertanian', symptoms: 'Nyeri, bengkak tendon', prevention: 'Rotasi tugas, istirahat mikro' },
      { name: 'Epicondylitis', cause: 'Gerakan repetitif lengan', sectors: 'Assembly, Packaging', symptoms: 'Nyeri siku', prevention: 'Ergonomi, pelatihan' }
    ],
    dermatological: [
      { name: 'Dermatitis Kontak', cause: 'Iritan/alergen kimia', sectors: 'Kimia, Kesehatan', symptoms: 'Kemerahan, gatal, lepuh', prevention: 'Sarung tangan, barrier cream' },
      { name: 'Kromatosis', cause: 'Kromium heksavalen', sectors: 'Penyamakan, Galvanis', symptoms: 'Luka, perubahan warna kulit', prevention: 'PPE lengkap, hygiene' },
      { name: 'Fotodermatosis', cause: 'Paparan UV/ionisasi', sectors: 'Las, Pengelasan', symptoms: 'Luka bakar, pigmentasi', prevention: 'Pelindung UV, screen' }
    ],
    neurological: [
      { name: 'Neuropati Perifer', cause: 'Solven organik, timbal', sectors: 'Industri, Baterai', symptoms: 'Kesemutan, kelemahan', prevention: 'Ventilasi, monitoring' },
      { name: 'Encephalopathy', cause: 'Merkuri, timbal', sectors: 'Pertambangan, Kimia', symptoms: 'Gangguan memori, tremor', prevention: 'Substitusi, biological monitoring' },
      { name: 'Sindrom Organik', cause: 'Solven neurotoksik', sectors: 'Cat, Pembersih', symptoms: 'Pusing, gangguan konsentrasi', prevention: 'Ventilasi lokal, respirator' }
    ],
    sensory: [
      { name: 'Hearing Loss', cause: 'Kebisingan >85 dB', sectors: 'Manufaktur, Pertambangan', symptoms: 'Tuli progresif, tinitus', prevention: 'Ear plug/muff, enclose noise' },
      { name: 'Cataract', cause: 'Radiasi infra merah', sectors: 'Pengecoran, Kaca', symptoms: 'Kabur penglihatan', prevention: 'Kacamata pelindung' },
      { name: 'Retinopathy', cause: 'Radiasi laser/UV', sectors: 'Las, Medis', symptoms: 'Gangguan penglihatan', prevention: 'Pelindung muka khusus' }
    ],
    cancer: [
      { name: 'Mesothelioma', cause: 'Asbestos', sectors: 'Konstruksi, Perkapalan', symptoms: 'Sesak, nyeri dada', prevention: 'Eliminasi asbestos' },
      { name: 'Leukemia', cause: 'Benzena', sectors: 'Petrokimia, Plastik', symptoms: 'Lemas, infeksi berulang', prevention: 'Substitusi, monitoring' },
      { name: 'Kanker Kulit', cause: 'Arsenik, UV, PAH', sectors: 'Pertambangan, Kimia', symptoms: 'Lesi kulit abnormal', prevention: 'PPE, screen, hygiene' },
      { name: 'Kanker Paru', cause: 'Asbestos, radon, krom', sectors: 'Pertambangan, Metal', symptoms: 'Batuk darah, penurunan BB', prevention: 'Kontrol paparan, screening' }
    ]
  };

  const currentDiseases = diseases[activeCategory] || [];
  const currentCategory = categories.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-rose-50/30 to-pink-50 dark:from-slate-900 dark:via-slate-900 dark:to-rose-950/30">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Hero */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-300 rounded-full text-sm font-semibold">
            <FaStethoscope /> Penyakit Akibat Kerja
          </div>
          <h1 className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
            Penyakit Akibat Kerja
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Penyakit yang disebabkan oleh paparan faktor risiko di tempat kerja. 
            Identifikasi dini dan pencegahan adalah kunci untuk melindungi kesehatan pekerja jangka panjang.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center">
            <p className="text-4xl font-black text-rose-600 dark:text-rose-400 mb-2">2.4 Juta</p>
            <p className="text-gray-600 dark:text-gray-400">Kematian per Tahun</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center">
            <p className="text-4xl font-black text-pink-600 dark:text-pink-400 mb-2">160 Juta+</p>
            <p className="text-gray-600 dark:text-gray-400">Kasus Baru per Tahun</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center">
            <p className="text-4xl font-black text-purple-600 dark:text-purple-400 mb-2">$1.2 Triliun</p>
            <p className="text-gray-600 dark:text-gray-400">Biaya Ekonomi Global</p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
              }`}
            >
              <cat.icon /> {cat.name}
            </button>
          ))}
        </div>

        {/* Disease Cards */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Penyakit {currentCategory?.name}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {currentDiseases.map((disease, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{disease.name}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <span className="font-semibold text-rose-600 dark:text-rose-400 w-24 flex-shrink-0">Penyebab:</span>
                    <span className="text-gray-600 dark:text-gray-400">{disease.cause}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-semibold text-rose-600 dark:text-rose-400 w-24 flex-shrink-0">Sektor:</span>
                    <span className="text-gray-600 dark:text-gray-400">{disease.sectors}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-semibold text-rose-600 dark:text-rose-400 w-24 flex-shrink-0">Gejala:</span>
                    <span className="text-gray-600 dark:text-gray-400">{disease.symptoms}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-semibold text-green-600 dark:text-green-400 w-24 flex-shrink-0">Pencegahan:</span>
                    <span className="text-gray-600 dark:text-gray-400">{disease.prevention}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prevention Framework */}
        <div className="bg-gradient-to-r from-rose-600 to-pink-600 rounded-3xl p-8 lg:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Hierarki Pencegahan Penyakit Akibat Kerja</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { step: '1', title: 'Eliminasi', desc: 'Hilangkan bahaya sepenuhnya' },
              { step: '2', title: 'Substitusi', desc: 'Ganti dengan bahan yang lebih aman' },
              { step: '3', title: 'Engineering', desc: 'Ventilasi, enclosure, isolasi' },
              { step: '4', title: 'Administrasi', desc: 'Rotasi, jadwal, prosedur' },
              { step: '5', title: 'PPE', desc: 'Pelindung perorangan terakhir' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold">{item.step}</span>
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm opacity-90">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OccupationalDiseases;

