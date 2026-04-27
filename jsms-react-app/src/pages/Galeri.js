import React, { useState, useEffect } from 'react';
import { FaTimes, FaHeart, FaRegHeart, FaPlayCircle } from 'react-icons/fa';

const Galeri = () => {
  // Daftar gambar dari folder public/images (sesuai dengan yang Anda miliki)
  const imageFiles = [
    'kegiatankeselamatankerja2.jpg',
    'kegiatankeselamatankerja3.jpg',
    'kegiatankeselamatankerja4.jpg',
    'kegiatankeselamatankerja6.jpg',
    'kegiatankeselamatankerja7.jpg',
    'kegiatankeselamatankerja8.jpg',
    'mobilkebakaran.jpg',
    'mobilkebakaran2.jpg',
    'mobilkebakaran3.jpg',
    'mobilkebakaran4.jpg',
    'mobilkebakaran5.jpg'
  ];

  // Daftar video dari folder public/videos (contoh, sesuaikan jika ada)
  const videoFiles = [
    { name: 'vidiokeselamatan.mp4', title: 'Video Keselamatan Kerja', description: 'Pentingnya keselamatan di tempat kerja' }
  ];

  // Konversi gambar ke item gallery
  const imageItems = imageFiles.map((file, idx) => ({
    id: idx + 1,
    type: 'image',
    filename: file,
    title: file.replace(/\.[^/.]+$/, '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    category: 'Kegiatan',
    path: `/images/${encodeURIComponent(file)}`
  }));

  const videoItems = videoFiles.map((video, idx) => ({
    id: imageItems.length + idx + 1,
    type: 'video',
    filename: video.name,
    title: video.title,
    description: video.description,
    category: 'Safety',
    path: `/videos/${video.name}`
  }));

  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('semua');
  const [selectedItem, setSelectedItem] = useState(null);
  const [likedItems, setLikedItems] = useState({});

  // Shuffle urutan agar tidak monoton
  useEffect(() => {
    const allItems = [...imageItems, ...videoItems];
    const shuffled = allItems.sort(() => Math.random() - 0.5);
    setItems(shuffled);
    const savedLikes = localStorage.getItem('jsms_galeri_likes');
    if (savedLikes) setLikedItems(JSON.parse(savedLikes));
  }, []);

  useEffect(() => {
    localStorage.setItem('jsms_galeri_likes', JSON.stringify(likedItems));
  }, [likedItems]);

  const toggleLike = (id) => {
    setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems = items.filter(item => {
    if (filter === 'semua') return true;
    return item.type === filter;
  });

  // Efek masonry: variasi ukuran grid
  const getSizeClass = (index) => {
    const patterns = ['md:col-span-1', 'md:col-span-2', 'md:col-span-1 md:row-span-2', 'md:col-span-2 md:row-span-2'];
    return patterns[index % patterns.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            📸 Galeri Safety & Kegiatan
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Dokumentasi kegiatan keselamatan kerja, pelatihan, dan fasilitas pemadam kebakaran.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          <button onClick={() => setFilter('semua')} className={`px-6 py-2 rounded-full font-semibold transition-all ${filter === 'semua' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'}`}>Semua</button>
          <button onClick={() => setFilter('image')} className={`px-6 py-2 rounded-full font-semibold transition-all ${filter === 'image' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'}`}>📷 Gambar</button>
          <button onClick={() => setFilter('video')} className={`px-6 py-2 rounded-full font-semibold transition-all ${filter === 'video' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'}`}>🎥 Video</button>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-min gap-6">
          {filteredItems.map((item, idx) => {
            const sizeClass = getSizeClass(idx);
            const isLiked = likedItems[item.id] || false;
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer bg-white dark:bg-gray-800 ${sizeClass}`}
                onClick={() => setSelectedItem(item)}
              >
                {item.type === 'video' ? (
                  <div className="relative w-full h-full min-h-[200px] bg-gray-900">
                    <video src={item.path} className="w-full h-full object-cover" muted loop />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition">
                      <FaPlayCircle className="text-white text-5xl drop-shadow-lg" />
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.path}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found'; }}
                  />
                )}

                {/* Overlay info pada hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  <p className="text-gray-200 text-sm">{item.category}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-white text-xs bg-black/50 px-2 py-1 rounded-full">{item.type === 'video' ? '🎥 Video' : '📷 Gambar'}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(item.id);
                      }}
                      className="text-white hover:text-red-500 transition"
                    >
                      {isLiked ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                    </button>
                  </div>
                </div>

                {/* Badge like count */}
                <div className="absolute top-3 right-3 bg-black/50 rounded-full px-2 py-1 text-xs text-white">
                  {isLiked ? '❤️ 1' : '🤍 0'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Tidak ada konten yang ditemukan.</p>
          </div>
        )}
      </div>

      {/* Modal Preview */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black text-white p-2 rounded-full transition"
            >
              <FaTimes size={24} />
            </button>
            <div className="p-4 border-b dark:border-gray-700">
              <h2 className="text-2xl font-bold">{selectedItem.title}</h2>
              <p className="text-gray-600 dark:text-gray-400">{selectedItem.type === 'video' ? 'Video Safety' : 'Dokumentasi'}</p>
            </div>
            <div className="p-4 flex justify-center items-center max-h-[70vh] overflow-auto">
              {selectedItem.type === 'video' ? (
                <video src={selectedItem.path} controls autoPlay className="max-w-full max-h-[60vh] rounded-lg">
                  Browser tidak mendukung video.
                </video>
              ) : (
                <img
                  src={selectedItem.path}
                  alt={selectedItem.title}
                  className="max-w-full max-h-[60vh] object-contain rounded-lg"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/800x600?text=Image+Not+Found'; }}
                />
              )}
            </div>
            <div className="p-4 border-t dark:border-gray-700 flex justify-between items-center">
              <button
                onClick={() => toggleLike(selectedItem.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
                  likedItems[selectedItem.id]
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600'
                }`}
              >
                {likedItems[selectedItem.id] ? <FaHeart /> : <FaRegHeart />}
                {likedItems[selectedItem.id] ? 'Liked' : 'Like'}
              </button>
              <button
                onClick={() => setSelectedItem(null)}
                className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Galeri;