import React, { useState, useContext } from 'react';
import { UserContext } from '../App';
import { FaEdit, FaSave, FaTimes, FaUndo } from 'react-icons/fa';

/**
 * EditableSection - Komponen reusable untuk konten yang bisa diedit Admin
 * 
 * Props:
 * - sectionId: string (unique ID untuk section ini)
 * - pageId: string (ID halaman, untuk localStorage key)
 * - title: string (judul section)
 * - defaultData: any (data default jika belum ada di localStorage)
 * - renderDisplay: (data) => JSX (fungsi render untuk mode tampilan)
 * - renderEdit: (data, setData) => JSX (fungsi render untuk mode edit)
 * - className: string (optional, class untuk wrapper)
 */
const EditableSection = ({ 
  sectionId, 
  pageId, 
  title, 
  defaultData, 
  renderDisplay, 
  renderEdit,
  className = ''
}) => {
  const { session } = useContext(UserContext);
  const isAdmin = session.role === 'Admin';
  
  const storageKey = `jsms_content_${pageId}_${sectionId}`;
  
  // Load data dari localStorage atau gunakan default
  const loadData = () => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return defaultData;
  };
  
  const [data, setData] = useState(loadData);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState(null);
  const [saved, setSaved] = useState(false);
  
  const handleEdit = () => {
    setEditData(JSON.parse(JSON.stringify(data))); // Deep copy
    setEditMode(true);
    setSaved(false);
  };
  
  const handleSave = () => {
    localStorage.setItem(storageKey, JSON.stringify(editData));
    setData(editData);
    setEditMode(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  
  const handleCancel = () => {
    setEditMode(false);
    setEditData(null);
  };
  
  const handleReset = () => {
    if (window.confirm('Yakin ingin mengembalikan ke data default? Semua perubahan akan hilang.')) {
      localStorage.removeItem(storageKey);
      setData(defaultData);
      setEditMode(false);
    }
  };
  
  return (
    <div className={`relative ${className}`}>
      {/* Admin Toolbar */}
      {isAdmin && (
        <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
          {saved && (
            <span className="px-3 py-1 bg-green-500 text-white text-xs rounded-full animate-pulse">
              ✓ Tersimpan
            </span>
          )}
          {!editMode ? (
            <button
              onClick={handleEdit}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg shadow-md transition-all"
              title="Edit konten"
            >
              <FaEdit /> Edit
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg shadow-md transition-all"
              >
                <FaSave /> Simpan
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 px-3 py-1.5 bg-gray-500 hover:bg-gray-600 text-white text-sm rounded-lg shadow-md transition-all"
              >
                <FaTimes /> Batal
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg shadow-md transition-all"
                title="Reset ke default"
              >
                <FaUndo />
              </button>
            </div>
          )}
        </div>
      )}
      
      {/* Content */}
      {editMode && isAdmin ? (
        <div className="border-2 border-blue-400 rounded-2xl p-6 bg-blue-50/50 dark:bg-blue-900/20">
          <h3 className="text-lg font-bold text-blue-700 dark:text-blue-300 mb-4 flex items-center gap-2">
            <FaEdit /> Mode Edit: {title}
          </h3>
          {renderEdit(editData, setEditData)}
        </div>
      ) : (
        renderDisplay(data)
      )}
    </div>
  );
};

export default EditableSection;

