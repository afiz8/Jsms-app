import React, { useState, useEffect } from 'react';
import { FaEdit, FaTrash, FaSave, FaDownload, FaUpload, FaUndo, FaSearch, FaCog } from 'react-icons/fa';
import { exportAllContent, importAllContent } from '../utils/contentStorage';

const ContentAdminPage = () => {
  const [pages, setPages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState(null);
  const [editData, setEditData] = useState(null);
  const [importText, setImportText] = useState('');
  const [showImport, setShowImport] = useState(false);
  const [notif, setNotif] = useState(null);
  const PREFIX = 'jsms_content_';

  const pageList = [
    { id: 'osh-overview', name: 'OSH Overview', sections: ['stats', 'principles', 'scopeItems', 'benefits'] },
    { id: 'osh-systems', name: 'Sistem K3 Nasional', sections: ['components', 'pillars', 'indicators'] },
    { id: 'labour-standards', name: 'Standar Internasional', sections: ['conventions', 'framework'] },
    { id: 'sectors-hazards', name: 'Sektor & Bahaya', sections: ['sectors', 'hazards'] },
    { id: 'occupational-diseases', name: 'Penyakit Akibat Kerja', sections: ['diseases', 'prevention'] },
    { id: 'psychosocial-risks', name: 'Risiko Psikososial', sections: ['stress', 'harassment', 'violence', 'mental'] },
    { id: 'osh-statistics', name: 'Statistik K3', sections: ['globalStats', 'trends'] },
    { id: 'osh-management-systems', name: 'Sistem Manajemen K3', sections: ['systems', 'elements'] },
    { id: 'publications-resources', name: 'Publikasi & Sumber Daya', sections: ['publications', 'resources'] },
    { id: 'vision-zero', name: 'Vision Zero', sections: ['rules', 'principles'] },
    { id: 'global-strategy', name: 'Strategi Global', sections: ['goals', 'actions'] }
  ];

  useEffect(() => { loadPages(); }, []);

  const loadPages = () => {
    const loaded = [];
    pageList.forEach(page => {
      const pageData = { ...page, sections: [] };
      page.sections.forEach(section => {
        const key = PREFIX + page.id + '_' + section;
        const stored = localStorage.getItem(key);
        pageData.sections.push({
          id: section,
          key: key,
          hasData: !!stored,
          preview: stored ? stored.substring(0, 80) + '...' : 'Default'
        });
      });
      loaded.push(pageData);
    });
    setPages(loaded);
  };

  const showNotif = (message, type = 'success') => {
    setNotif({ message, type });
    setTimeout(() => setNotif(null), 3000);
  };

  const handleEdit = (pageId, sectionId) => {
    const key = PREFIX + pageId + '_' + sectionId;
    const stored = localStorage.getItem(key);
    setSelected({ pageId, sectionId, key });
    setEditData(stored ? JSON.parse(stored) : null);
  };

  const handleSave = () => {
    if (!selected || !editData) return;
    localStorage.setItem(selected.key, JSON.stringify(editData));
    showNotif('Konten tersimpan!');
    loadPages();
    setSelected(null);
    setEditData(null);
  };

  const handleDelete = (pageId, sectionId) => {
    if (!window.confirm('Reset ke default?')) return;
    localStorage.removeItem(PREFIX + pageId + '_' + sectionId);
    showNotif('Direset ke default.');
    loadPages();
  };

  const handleResetAll = () => {
    if (!window.confirm('RESET SEMUA KONTEN?')) return;
    pageList.forEach(p => p.sections.forEach(s => localStorage.removeItem(PREFIX + p.id + '_' + s)));
    showNotif('Semua direset!');
    loadPages();
  };

  const handleExport = () => {
    const data = exportAllContent();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jsms-backup-' + new Date().toISOString().split('T')[0] + '.json';
    a.click();
    showNotif('Backup di-download!');
  };

  const handleImport = () => {
    try {
      importAllContent(JSON.parse(importText));
      showNotif('Import berhasil!');
      setShowImport(false);
      setImportText('');
      loadPages();
    } catch (e) {
      showNotif('Gagal import!', 'error');
    }
  };

  const filtered = pages.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
            <FaCog className="text-orange-500" /> Kelola Konten ILO
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Edit konten halaman Topik K3 (ILO)</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
            <FaDownload /> Export
          </button>
          <button onClick={() => setShowImport(!showImport)} className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg">
            <FaUpload /> Import
          </button>
          <button onClick={handleResetAll} className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg">
            <FaUndo /> Reset All
          </button>
        </div>

      {notif && (
        <div className={'p-4 rounded-xl ' + (notif.type === 'error' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800')}>
          {notif.type === 'error' ? '⚠️ ' : '✅ '}{notif.message}
        </div>
      )}

      {showImport && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border">
          <h3 className="text-lg font-bold mb-4">Import JSON</h3>
          <textarea value={importText} onChange={e => setImportText(e.target.value)} placeholder="Paste JSON..." className="w-full h-32 p-4 border rounded-xl dark:bg-gray-700 font-mono text-sm" />
          <div className="flex gap-3 mt-4">
            <button onClick={handleImport} className="px-4 py-2 bg-green-600 text-white rounded-lg">Import</button>
            <button onClick={() => setShowImport(false)} className="px-4 py-2 bg-gray-500 text-white rounded-lg">Batal</button>
          </div>
      )}

      <div className="relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Cari..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 border rounded-xl dark:bg-gray-700" />
      </div>

      <div className="grid gap-6">
        {filtered.map(page => (
          <div key={page.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{page.name}</h2>
                <p className="text-sm text-gray-500">{page.id}</p>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                {page.sections.filter(s => s.hasData).length}/{page.sections.length} edited
              </span>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {page.sections.map(section => (
                  <div key={section.id} className={'p-4 rounded-xl border ' + (section.hasData ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200')}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold capitalize">{section.id}</span>
                      {section.hasData && <span className="w-3 h-3 bg-green-500 rounded-full"></span>}
                    </div>
                    <p className="text-xs text-gray-500 mb-3 truncate">{section.preview}</p>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(page.id, section.id)} className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg">
                        <FaEdit /> Edit
                      </button>
                      {section.hasData && (
                        <button onClick={() => handleDelete(page.id, section.id)} className="px-3 py-1.5 bg-red-500 text-white text-sm rounded-lg">
                          <FaTrash />
                        </button>
                      )}
                    </div>
                ))}
              </div>
          </div>
        ))}
      </div>

      {selected && editData && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-3xl max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Edit Konten</h3>
                <p className="text-sm text-gray-500">{selected.pageId} / {selected.sectionId}</p>
              </div>
              <button onClick={() => { setSelected(null); setEditData(null); }} className="text-gray-500 hover:text-gray-700 text-xl">✕</button>
            </div>
            <div className="p-6">
              <textarea value={JSON.stringify(editData, null, 2)} onChange={e => { try { setEditData(JSON.parse(e.target.value)); } catch (err) {} }} className="w-full h-80 p-4 border rounded-xl dark:bg-gray-700 font-mono text-sm" />
              <div className="flex gap-3 mt-4">
                <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg"><FaSave /> Simpan</button>
                <button onClick={() => { setSelected(null); setEditData(null); }} className="px-6 py-2 bg-gray-500 text-white rounded-lg">Batal</button>
              </div>
          </div>
      )}

      {filtered.length === 0 && <div className="text-center py-12 text-gray-500">Tidak ada halaman.</div>}
    </div>
  );
};

export default ContentAdminPage;
