import React, { useState, useEffect, useCallback } from 'react';
import { FaCalendarAlt, FaEye, FaTimes, FaShare, FaBookmark, FaRegBookmark, FaSync, FaExternalLinkAlt } from 'react-icons/fa';

// Data berita dengan URL sumber asli (contoh sumber terpercaya)
const staticNews = [
  {
    id: 1,
    title: 'Peraturan Baru Keselamatan Kerja di Sektor Konstruksi',
    summary: 'Pemerintah mengeluarkan Permenaker terbaru tentang standar K3 di proyek konstruksi.',
    content: 'Jakarta – Kementerian Ketenagakerjaan merilis Peraturan Menteri No. 12/2025 tentang Keselamatan dan Kesehatan Kerja (K3) pada Sektor Konstruksi. Regulasi ini mengatur kewajiban APD, pelatihan, dan audit rutin.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&h=400&fit=crop',
    date: new Date().toISOString(),
    category: 'Regulasi',
    author: 'Kemnaker',
    views: 1240,
    sourceUrl: 'https://www.hukumonline.com/berita/a/peraturan-baru-keselamatan-kerja-konstruksi' // contoh link
  },
  {
    id: 2,
    title: 'Kecelakaan Kerja Akibat Tidak Gunakan Helm Safety',
    summary: 'Insiden di pabrik sawit akibat kelalaian APD, 3 pekerja luka bakar.',
    content: 'PT Sawit Jaya melaporkan kebakaran mesin yang menyebabkan 3 pekerja luka bakar. Investigasi awal menunjukkan tidak digunakannya helm dan sarung tangan tahan panas.',
    image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&h=400&fit=crop',
    date: new Date().toISOString(),
    category: 'Insiden',
    author: 'Tim Investigasi',
    views: 987,
    sourceUrl: 'https://kumparan.com/berita/kecelakaan-kerja-tanpa-helm'
  },
  {
    id: 3,
    title: 'Pelatihan Fire Marshal Batch 3 Sukses Digelar',
    summary: 'PT Elefante bekerjasama dengan Damkar gelar pelatihan fire marshal.',
    content: 'Kegiatan berlangsung 3 hari, peserta mendapatkan materi teori dan praktik evakuasi serta penggunaan APAR.',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c4d904bf?w=800&h=400&fit=crop',
    date: new Date().toISOString(),
    category: 'Pelatihan',
    author: 'Humas Elefante',
    views: 532,
    sourceUrl: 'https://elefante.co.id/news/pelatihan-fire-marshal-batch-3'
  },
  {
    id: 4,
    title: 'Peringatan Hari K3 Nasional 2025',
    summary: 'Menteri Ketenagakerjaan membuka acara Hari K3 dengan tema digitalisasi K3.',
    content: 'Acara dihadiri ribuan peserta secara hybrid. Direktur Jenderal menekankan pentingnya integrasi teknologi dalam pemantauan K3.',
    image: 'https://images.unsplash.com/photo-1573628455169-1a9b0b0b0b0b?w=800&h=400&fit=crop',
    date: new Date().toISOString(),
    category: 'Acara',
    author: 'Kemnaker',
    views: 2310,
    sourceUrl: 'https://www.detik.com/berita/hari-k3-nasional-2025'
  },
  {
    id: 5,
    title: 'Tips Aman Bekerja di Ketinggian',
    summary: '7 tips penting untuk pekerja di ketinggian, dari inspeksi alat hingga prosedur darurat.',
    content: 'Bekerja di ketinggian memiliki risiko fatal. Pastikan selalu periksa tali, gunakan full body harness, dan pahami prosedur evakuasi.',
    image: 'https://images.unsplash.com/photo-1581092335871-5e0c1a4d3b3b?w=800&h=400&fit=crop',
    date: new Date().toISOString(),
    category: 'Tips',
    author: 'Ahli K3',
    views: 1543,
    sourceUrl: 'https://www.kompas.com/tips-aman-bekerja-di-ketinggian'
  }
];

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [selectedNews, setSelectedNews] = useState(null);
  const [bookmarks, setBookmarks] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fungsi untuk mengacak dan mengambil berita terbaru (simulasi)
  const refreshNews = useCallback(() => {
    const shuffled = [...staticNews].sort(() => Math.random() - 0.5);
    const updated = shuffled.map(item => ({
      ...item,
      date: new Date().toISOString(),
      views: item.views + Math.floor(Math.random() * 100)
    }));
    setNews(updated);
    setLastUpdated(new Date().toLocaleTimeString('id-ID'));
  }, []);

  // Load bookmarks dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem('jsms_news_bookmarks');
    if (saved) setBookmarks(JSON.parse(saved));
    refreshNews();
  }, [refreshNews]);

  useEffect(() => {
    localStorage.setItem('jsms_news_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Auto refresh setiap 30 detik
  useEffect(() => {
    const interval = setInterval(() => {
      refreshNews();
    }, 30000);
    return () => clearInterval(interval);
  }, [refreshNews]);

  const toggleBookmark = (id) => {
    setBookmarks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  // Fungsi untuk membuka link di tab baru
  const openSourceUrl = (url) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              📰 Berita K3 Terkini
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Update berita keselamatan kerja - Berganti otomatis setiap 30 detik
            </p>
            {lastUpdated && <p className="text-xs text-gray-400 mt-1">Update terakhir: {lastUpdated}</p>}
          </div>
          <button
            onClick={refreshNews}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 flex items-center gap-2"
          >
            <FaSync /> Refresh Berita
          </button>
        </div>

        {/* Grid Berita */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Gambar (bisa diklik untuk buka modal) */}
              <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => setSelectedNews(item)}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition duration-500 hover:scale-105"
                  onError={(e) => e.target.src = 'https://via.placeholder.com/400x200?text=News'}
                />
                <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                  {item.category}
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-2">
                  <span className="flex items-center gap-1"><FaCalendarAlt /> {formatDate(item.date)}</span>
                  <span className="flex items-center gap-1"><FaEye /> {item.views}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                  {item.summary}
                </p>
                <div className="flex justify-between items-center mt-auto">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{item.author}</span>
                    <button
                      onClick={() => openSourceUrl(item.sourceUrl)}
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
                      title="Baca di sumber asli"
                    >
                      <FaExternalLinkAlt size={12} /> Sumber
                    </button>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleBookmark(item.id); }}
                    className="text-gray-400 hover:text-yellow-500 transition"
                  >
                    {bookmarks[item.id] ? <FaBookmark className="text-yellow-500" /> : <FaRegBookmark />}
                  </button>
                </div>
                {/* Tombol Baca Selengkapnya (membuka modal) */}
                <button
                  onClick={() => setSelectedNews(item)}
                  className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                >
                  Baca Selengkapnya →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detail Berita dengan tombol ke sumber asli */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setSelectedNews(null)}>
          <div className="relative bg-white dark:bg-gray-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black text-white p-2 rounded-full transition"
            >
              <FaTimes />
            </button>
            <img src={selectedNews.image} alt={selectedNews.title} className="w-full h-64 object-cover" />
            <div className="p-6">
              <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
                <span><FaCalendarAlt className="inline mr-1" /> {formatDate(selectedNews.date)}</span>
                <span><FaEye className="inline mr-1" /> {selectedNews.views}</span>
                <span className="bg-blue-100 text-blue-800 px-2 rounded-full">{selectedNews.category}</span>
              </div>
              <h2 className="text-2xl font-bold mb-4">{selectedNews.title}</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">{selectedNews.content}</p>
              <div className="flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => openSourceUrl(selectedNews.sourceUrl)}
                  className="px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition flex items-center gap-2"
                >
                  <FaExternalLinkAlt /> Baca di Sumber Asli
                </button>
                <button
                  onClick={() => toggleBookmark(selectedNews.id)}
                  className={`px-4 py-2 rounded-full flex items-center gap-2 transition ${bookmarks[selectedNews.id] ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
                >
                  {bookmarks[selectedNews.id] ? <FaBookmark /> : <FaRegBookmark />} Simpan
                </button>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsPage;