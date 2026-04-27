import React, { useState, useEffect } from 'react';
import VideoFeed from '../components/VideoFeed';
import UploadVideo from '../components/UploadVideo';
import { FaPlusCircle } from 'react-icons/fa';

// VIDEO YOUTUBE SHORTS ANDA
const SAFETY_REELS_SAMPLES = [
  {
    id: 1001,
    title: "⚠️ bahaya,pastikan safety harness terpasang dengan benar",
    description: "seorang pekerja merokok ,mematikan rokok,lalu berjalan ke mesin jahit.",
    url: "https://youtube.com/shorts/GN-uua-qKM8",
    likesCount: 0,
    liked: false,
    comments: [],
  },
  {
    id: 1002,
    title: "🚧 Kecelakaan Kerja Akibat Lalai APD",
    description: "Pentingnya Alat Pelindung Diri (APD).",
    url: "https://youtube.com/shorts/6-EHvmf8MMQ",
    likesCount: 0,
    liked: false,
    comments: [],
  },
  {
    id: 1003,
    title: "🔥 Simulasi Evakuasi Kecelakaan kerja",
    description: "Kenali jalur evakuasi dan titik kumpul.",
    url: "https://youtube.com/shorts/tGc1WTMzbuk",
    likesCount: 0,
    liked: false,
    comments: [],
  }
];

const ReelsPage = () => {
  const [videos, setVideos] = useState([]);
  const [showUpload, setShowUpload] = useState(false);

  const loadVideos = () => {
    const stored = localStorage.getItem('jsms_reels_videos');
    if (stored && JSON.parse(stored).length > 0) {
      setVideos(JSON.parse(stored));
    } else {
      localStorage.setItem('jsms_reels_videos', JSON.stringify(SAFETY_REELS_SAMPLES));
      setVideos(SAFETY_REELS_SAMPLES);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  const handleLike = (videoId) => {
    const updated = videos.map(v =>
      v.id === videoId
        ? { ...v, liked: !v.liked, likesCount: v.liked ? v.likesCount - 1 : v.likesCount + 1 }
        : v
    );
    setVideos(updated);
    localStorage.setItem('jsms_reels_videos', JSON.stringify(updated));
  };

  const handleShare = (video) => {
    navigator.clipboard.writeText(`Tonton video safety: ${video.title}\n${video.url}`);
    alert('Link video disalin! Bisa dibagikan ke WhatsApp dll.');
  };

  return (
    <div className="relative h-screen bg-black">
      <button
        onClick={() => setShowUpload(true)}
        className="fixed bottom-24 right-4 z-50 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        <FaPlusCircle size={28} />
      </button>
      {showUpload && (
        <UploadVideo
          onClose={() => setShowUpload(false)}
          onVideoUploaded={loadVideos}
        />
      )}
      {videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-white text-center p-6">
          <div className="text-6xl mb-4">📱</div>
          <p className="text-2xl font-bold">Belum ada video</p>
          <p className="text-gray-400 mt-2">Klik + untuk upload video</p>
        </div>
      ) : (
        <VideoFeed videos={videos} onLike={handleLike} onShare={handleShare} />
      )}
    </div>
  );
};

export default ReelsPage;