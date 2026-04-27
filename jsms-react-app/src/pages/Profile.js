import React, { useContext, useState, useRef } from 'react';
import { UserContext } from '../App';
import { FaUser, FaEnvelope, FaCalendarAlt, FaBuilding, FaMapMarkerAlt, FaPhone, FaGlobe, FaEdit, FaCheck, FaCamera } from 'react-icons/fa';

const Profile = () => {
  const { session, users, updateUser } = useContext(UserContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const fileInputRef = useRef(null);
  const [profilePic, setProfilePic] = useState(localStorage.getItem(`jsms_profile_pic_${session.userId}`) || null);

  // Data user yang login
  const currentUser = users.find(u => u.id === session.userId);
  const userRole = session.role || (currentUser?.role || 'Karyawan');

  const handleEdit = () => {
    if (isEditing) {
      // Simpan perubahan
      if (editedName && currentUser) {
        updateUser(session.userId, { ...currentUser, name: editedName });
      }
      setIsEditing(false);
    } else {
      setEditedName(currentUser?.name || '');
      setIsEditing(true);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setProfilePic(base64String);
        localStorage.setItem(`jsms_profile_pic_${session.userId}`, base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Data perusahaan (PT Elefante Infradigi Solution)
  const companyInfo = {
    name: 'PT Elefante Infradigi Solution',
    description: 'Perusahaan yang bergerak di bidang penyedia infrastruktur digital untuk layanan mandiri dan bisnis nirtunai, mendukung Industri 4.0 dan Logistik 4.0 melalui teknologi mutakhir dan kemitraan strategis dengan vendor terkemuka seperti Intel, Qualcomm, dan lainnya.',
    address: 'UL. PRZEMYSŁOWA 46, PL-05-240, TŁUSZCZ',
    phone: '+62 21 1234567',
    email: 'info@elefante.co.id',
    website: 'https://elefante.co.id',
    industry: 'Teknologi Informasi & IoT',
    founded: '2020',
  };

  return (
    <div className="p-6 space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Profil Saya</h1>
        <p className="text-gray-500 dark:text-gray-400">Informasi akun dan perusahaan</p>
      </div>

      {/* Card Profil Pengguna */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-32 relative">
          <div className="absolute -bottom-12 left-6">
            <div className="relative">
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="w-24 h-24 rounded-full border-4 border-white object-cover" />
              ) : (
                <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-300 flex items-center justify-center">
                  <FaUser className="text-gray-500 text-4xl" />
                </div>
              )}
              <button
                onClick={() => fileInputRef.current.click()}
                className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full hover:bg-blue-600"
                title="Ganti foto"
              >
                <FaCamera size={14} />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                accept="image/*"
                className="hidden"
              />
            </div>
          </div>
        </div>

        <div className="pt-16 pb-6 px-6">
          <div className="flex justify-between items-start">
            <div>
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="text-2xl font-bold border rounded px-2 py-1"
                  />
                </div>
              ) : (
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{currentUser?.name || 'Pengguna'}</h2>
              )}
              <p className="text-gray-500 dark:text-gray-400">{userRole}</p>
            </div>
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              {isEditing ? <FaCheck /> : <FaEdit />}
              {isEditing ? 'Simpan' : 'Edit Profil'}
            </button>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FaEnvelope className="text-gray-400" />
              <span>{currentUser?.username || session.userId}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FaCalendarAlt className="text-gray-400" />
              <span>Bergabung: {new Date(currentUser?.createdAt || Date.now()).toLocaleDateString('id-ID')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Perusahaan */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <FaBuilding className="text-blue-500 text-2xl" />
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Informasi Perusahaan</h2>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">{companyInfo.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{companyInfo.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                <FaMapMarkerAlt className="text-gray-400" />
                <span className="text-sm">{companyInfo.address}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                <FaPhone className="text-gray-400" />
                <span className="text-sm">{companyInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                <FaEnvelope className="text-gray-400" />
                <span className="text-sm">{companyInfo.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                <FaGlobe className="text-gray-400" />
                <a href={companyInfo.website} target="_blank" rel="noreferrer" className="text-sm text-blue-500 hover:underline">{companyInfo.website}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;