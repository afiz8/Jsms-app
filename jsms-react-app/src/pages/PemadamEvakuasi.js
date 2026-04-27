// src/pages/PemadamEvakuasi.js
import React, { useState, useEffect } from 'react';

const PemadamEvakuasi = () => {
  // Data materi kursus (berdasarkan referensi)
  const materiList = [
    { id: 1, judul: 'Peran Petugas Pemadam Kebakaran', deskripsi: 'Memahami tanggung jawab dan wewenang fire marshal dalam pengawasan keselamatan kebakaran dan kepemimpinan evakuasi.' },
    { id: 2, judul: 'Koordinasi dengan Dinas Pemadam Kebakaran', deskripsi: 'Cara berkomunikasi dan bekerja sama dengan petugas pemadam kebakaran profesional saat terjadi insiden.' },
    { id: 3, judul: 'Tindakan Saat Menemukan Kebakaran', deskripsi: 'Langkah-langkah tepat yang harus diambil (Rescue, Alarm, Contain, Extinguish/Evacuate).' },
    { id: 4, judul: 'Peraturan Keselamatan Kebakaran', deskripsi: 'Tinjauan peraturan NFPA, OSHA, dan standar lokal yang berlaku di tempat kerja.' },
    { id: 5, judul: 'Kimia Api & Segitiga Api', deskripsi: 'Memahami elemen penyebab kebakaran (oksigen, panas, bahan bakar) dan reaksi berantai.' },
    { id: 6, judul: 'Penyebab Umum Kebakaran di Tempat Kerja', deskripsi: 'Identifikasi risiko seperti korsleting listrik, penumpukan bahan mudah terbakar, kelalaian manusia.' },
    { id: 7, judul: 'Tindakan Pencegahan Kebakaran', deskripsi: 'Housekeeping, penyimpanan bahan berbahaya, inspeksi rutin, dan pemeliharaan alat pemadam.' },
    { id: 8, judul: 'Latihan Kebakaran & Prosedur Evakuasi', deskripsi: 'Cara merencanakan dan melaksanakan latihan kebakaran, rute evakuasi, dan titik kumpul.' },
    { id: 9, judul: 'Penggunaan Alat Pemadam Api (APAR)', deskripsi: 'Jenis-jenis APAR (air, busa, bubuk, CO2) dan teknik PASS (Pull, Aim, Squeeze, Sweep).' }
  ];

  const [selectedMateri, setSelectedMateri] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  // Load chat messages dari localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem('jsms_fire_chat');
    if (savedMessages) setMessages(JSON.parse(savedMessages));
  }, []);

  useEffect(() => {
    localStorage.setItem('jsms_fire_chat', JSON.stringify(messages));
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    const userMsg = { id: Date.now(), text: newMessage, sender: 'user', time: new Date().toLocaleTimeString() };
    setMessages(prev => [...prev, userMsg]);
    setNewMessage('');
    setTimeout(() => {
      const autoReply = {
        id: Date.now() + 1,
        text: 'Terima kasih atas pesan Anda. Tim kami akan segera menghubungi Anda. 🔥',
        sender: 'support',
        time: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, autoReply]);
    }, 1000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      alert('Harap isi semua field.');
      return;
    }
    const inquiries = JSON.parse(localStorage.getItem('jsms_fire_inquiries') || '[]');
    inquiries.push({ ...contactForm, id: Date.now(), date: new Date().toISOString() });
    localStorage.setItem('jsms_fire_inquiries', JSON.stringify(inquiries));
    alert('Pertanyaan Anda telah terkirim. Kami akan membalas via email.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const openModal = (materi) => {
    setSelectedMateri(materi);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setSelectedMateri(null);
  };

  // Gambar lokal yang sudah disediakan
  const heroImage = '/images/mobilkebakaran.jpg';
  const galleryImages = [
    '/images/mobilkebakaran.jpg',
    '/images/mobilkebakaran2.jpg',
    '/images/mobilkebakaran3.jpg',
    '/images/mobilkebakaran4.jpg',
    '/images/mobilkebakaran5.jpg'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-orange-50">
      {/* Hero Section dengan gambar lokal mobilkebakaran.jpg */}
      <div className="relative w-full h-96 md:h-[500px] overflow-hidden">
        <img
          src={heroImage}
          alt="Mobil Pemadam Kebakaran"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/70 to-red-800/50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-4 drop-shadow-lg">🔥 Pemadam & Evakuasi Kebakaran</h1>
          <p className="text-xl md:text-2xl max-w-3xl font-medium">
            Pelatihan Fire Marshal – Menjadi petugas pemadam kebakaran internal yang kompeten dan siap evakuasi.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-12">
        {/* Target Peserta & Apa yang Dipelajari */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/50">
            <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">🎯 Ditujukan untuk</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Penanggung jawab keselamatan kebakaran di tempat kerja</li>
              <li>Petugas pemadam kebakaran yang ditunjuk (Fire Marshal)</li>
              <li>Karyawan yang perlu mengetahui cara menggunakan APAR</li>
              <li>Tim P3K dan evakuasi</li>
            </ul>
          </div>
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/50">
            <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">🧯 Apa yang akan dipelajari?</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Peran dan tanggung jawab Fire Marshal</li>
              <li>Prosedur evakuasi dan latihan kebakaran</li>
              <li>Kimia api dan penyebab kebakaran</li>
              <li>Penggunaan APAR dan selimut api</li>
              <li>Koordinasi dengan dinas pemadam kebakaran</li>
            </ul>
          </div>
        </div>

        {/* Daftar Materi Pelatihan - Grid */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">📚 Materi Pelatihan</h2>
            <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">{materiList.length} Topik</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materiList.map((materi) => (
              <div
                key={materi.id}
                onClick={() => openModal(materi)}
                className="bg-white/80 backdrop-blur rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-gray-100 hover:border-red-300 group overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-600 transition">{materi.judul}</h3>
                    <span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full">#{materi.id}</span>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-3">{materi.deskripsi}</p>
                  <div className="mt-4 flex justify-end">
                    <span className="text-red-500 text-sm font-medium group-hover:translate-x-1 transition">Baca selengkapnya →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Galeri Foto Kebakaran (semua gambar lokal) */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">📸 Galeri Keselamatan Kebakaran</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">
                <img src={img} alt={`Galeri kebakaran ${idx+1}`} className="w-full h-40 object-cover hover:scale-105 transition duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Kontak & Peta (UPT Pemadam Kebakaran Kec. Batu Ceper) */}
        <div className="grid md:grid-cols-2 gap-8 bg-white/90 backdrop-blur-xl rounded-3xl p-6 shadow-xl">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">📞 Kontak</h3>
            <div className="space-y-3 text-gray-700">
              <p className="flex items-start gap-2"><span className="font-semibold">📍 Alamat:</span> komplek pergudangan Pusat Niaga Terpadu, Jl. Daan Mogot No.KM 19,6, RT.001/RW.001, Poris Jaya, Kec. Batuceper, Kota Tangerang, Banten 15122</p>
              <p className="flex items-start gap-2"><span className="font-semibold">📞 Telepon:</span> (021) 5522366 / (021) 5522367</p>
              <p className="flex items-start gap-2"><span className="font-semibold">🌐 Google Maps:</span> <a href="https://maps.app.goo.gl/6ORfTYbgAGMi1TVm7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Lihat Lokasi</a></p>
              <p className="flex items-start gap-2"><span className="font-semibold">🕒 Buka:</span> 24 jam</p>
              <p className="flex items-start gap-2"><span className="font-semibold">⭐ Rating:</span> 4,9 (12 ulasan)</p>
            </div>
            <h4 className="text-xl font-bold mt-6 mb-3">🗺️ Peta Lokasi</h4>
            <div className="w-full h-64 rounded-xl overflow-hidden shadow-md">
              <iframe
                title="map"
                className="w-full h-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.270314124901!2d106.64514131501319!3d-6.198262995515085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fa1d1a7f2c5d%3A0x7d4c6b1e2a8f3e9b!2sJl.%20Daan%20Mogot%20KM%2019.6%2C%20Poris%20Jaya%2C%20Kec.%20Batuceper%2C%20Kota%20Tangerang%2C%20Banten%2015122!5e0!3m2!1sen!2sid!4v1714371234567!5m2!1sen!2sid"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">📩 Ajukan Pertanyaan</h3>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block font-medium mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full p-3 border rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full p-3 border rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Pesan</label>
                <textarea
                  rows="3"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full p-3 border rounded-xl"
                  required
                ></textarea>
              </div>
              <button type="submit" className="bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition w-full font-semibold">Kirim Pertanyaan</button>
            </form>
          </div>
        </div>

        {/* Tips Keselamatan */}
        <div className="bg-gradient-to-r from-red-700 to-orange-700 text-white rounded-3xl p-8 shadow-2xl">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">🚒 Tips Keselamatan Kebakaran</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3"><span className="text-2xl">1️⃣</span> Pastikan APAR terisi dan mudah dijangkau di setiap area.</div>
            <div className="flex items-start gap-3"><span className="text-2xl">2️⃣</span> Kenali jalur evakuasi dan titik kumpul terdekat.</div>
            <div className="flex items-start gap-3"><span className="text-2xl">3️⃣</span> Jangan panik, gunakan tangga darurat, jangan lift.</div>
            <div className="flex items-start gap-3"><span className="text-2xl">4️⃣</span> Matikan peralatan listrik sebelum meninggalkan ruangan.</div>
          </div>
        </div>
      </div>

      {/* Modal Detail Materi */}
      {modalOpen && selectedMateri && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white dark:bg-gray-800 p-5 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold">{selectedMateri.judul}</h2>
              <button onClick={closeModal} className="text-3xl leading-none">&times;</button>
            </div>
            <div className="p-6">
              <p className="mb-6 leading-relaxed">{selectedMateri.deskripsi}</p>
              <p className="text-sm text-gray-500 border-t pt-4 italic">Sumber: Workplace Risk Management – Fire Marshal Course</p>
            </div>
            <div className="p-6 pt-0 flex justify-end">
              <button onClick={closeModal} className="px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700">Tutup</button>
            </div>
          </div>
        </div>
      )}

      {/* Tombol Live Chat */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 bg-red-600 text-white p-4 rounded-full shadow-2xl hover:bg-red-700 transition z-40 flex items-center gap-2"
      >
        💬 Live Chat
      </button>

      {/* Modal Chat */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setChatOpen(false)}>
          <div className="bg-white rounded-3xl w-full max-w-md h-[500px] flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b bg-red-600 text-white rounded-t-3xl flex justify-between items-center">
              <h3 className="font-bold">💬 Dukungan Pelanggan</h3>
              <button onClick={() => setChatOpen(false)} className="text-white text-2xl leading-none">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t flex gap-2">
              <input
                type="text"
                placeholder="Tulis pesan..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1 p-2 border rounded-xl"
              />
              <button onClick={sendMessage} className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700">Kirim</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PemadamEvakuasi;