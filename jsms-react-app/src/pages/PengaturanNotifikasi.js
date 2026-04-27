import React, { useState, useEffect } from 'react';

const PengaturanNotifikasi = () => {
  const [waNumber, setWaNumber] = useState('081389296287');  // Default // FITUR BARU

  // Load from localStorage // FITUR BARU
  useEffect(() => {
    const saved = localStorage.getItem('jsms_wa_number');
    if (saved) setWaNumber(saved);
  }, []);

  // Save to localStorage // FITUR BARU
  useEffect(() => {
    localStorage.setItem('jsms_wa_number', waNumber);
  }, [waNumber]);

  const handleSave = () => {
    alert('Nomor WhatsApp tersimpan: ' + waNumber);
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent text-center">// FITUR BARU: Pengaturan Notifikasi WhatsApp</h2>
      
      <div className="bg-white rounded-3xl shadow-2xl p-12">
        <h3 className="text-3xl font-bold mb-8 text-gray-800 text-center">Nomor Tujuan WhatsApp (Admin)</h3>
        <div className="space-y-6">
          <div>
            <label className="block font-bold text-lg mb-4 text-gray-700">Nomor WhatsApp</label>
            <input 
              type="tel" 
              value={waNumber} 
              onChange={e => setWaNumber(e.target.value)} 
              placeholder="081389296287"
              className="w-full p-6 text-2xl border-2 border-gray-300 rounded-3xl focus:border-blue-400 focus:ring-4 ring-blue-100 font-mono tracking-wider" 
            />
            <p className="text-sm text-gray-500 mt-2">Contoh: 081389296287 (wa afiz)</p>
          </div>
          <button 
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-6 rounded-3xl font-bold text-2xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all"
          >
            💾 Simpan Pengaturan
          </button>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-600">
        <p>⚠️ Fitur simulasi - pesan akan muncul sebagai alert saat tombol di halaman Notifikasi ditekan.</p>
      </div>
    </div>
  );
};

export default PengaturanNotifikasi;

