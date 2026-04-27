import React from 'react';
import { FaArrowRight } from 'react-icons/fa'; // FITUR BARU: react-icons
import { useContext } from 'react';
import { UserContext } from '../App';

const LandingPage = () => {
  const { setCurrentPage } = useContext(UserContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-orange-50 dark:from-slate-900 dark:via-slate-900/50 dark:to-orange-950 text-gray-900 dark:text-gray-100">
      {/* Header // FITUR BARU */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-white">J</span>
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                JSMS HSSE
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Job Safety Management System</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('/login')}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
          >
            Masuk Sistem
            <FaArrowRight />
          </button>
        </div>
      </header>

      {/* Hero Section // FITUR BARU */}
      <section className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 bg-clip-text text-transparent leading-tight mb-6">
                Safety First,
                <br />
                <span className="text-5xl md:text-6xl">Always</span>
              </h2>
              <p className="text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                Sistem manajemen keselamatan kerja berbasis digital untuk{' '}
                <span className="font-bold text-orange-600 dark:text-orange-400">efisiensi & kepatuhan</span> standar industri.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
              <button
                onClick={() => setCurrentPage('/login')}
                className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-6 px-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 flex items-center gap-3 text-xl"
              >
                Mulai Sekarang
                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="border-3 border-gray-200 dark:border-slate-700 hover:border-orange-400 dark:hover:border-orange-500 font-bold py-6 px-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 text-xl bg-white dark:bg-slate-800/50 backdrop-blur-xl">
                Demo Fitur
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 dark:from-orange-500/20 dark:to-orange-600/30 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-orange-200/50 dark:border-orange-800/50">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-slate-700/50">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">📊</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 text-center">Dashboard Real-time</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Pantau KPI keselamatan 24/7</p>
                </div>
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-slate-700/50">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">🚨</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 text-center">Peringatan Dini</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Notifikasi risiko otomatis</p>
                </div>
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-slate-700/50">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">✅</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 text-center">Compliance 98%</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Audit & pelaporan lengkap</p>
                </div>
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-slate-700/50">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">🛡️</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 text-center">APD Manajemen</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">Tracking stok & kadaluarsa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section // FITUR BARU */}
      <section className="py-24 px-6 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h3 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 to-slate-900 dark:from-orange-400 dark:to-orange-500 bg-clip-text text-transparent mb-6">
              Fitur Unggulan JSMS
            </h3>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Solusi lengkap untuk manajemen HSSE yang terintegrasi dan user-friendly
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group hover:scale-105 transition-all duration-500">
              <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 dark:from-emerald-500/20 border border-emerald-200/50 dark:border-emerald-800/50 rounded-3xl p-10 text-center shadow-2xl group-hover:shadow-3xl">
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:rotate-6 transition-transform">
                  <span className="text-3xl font-bold text-white">📈</span>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Dashboard Dinamis</h4>
                <p className="text-lg text-gray-700 dark:text-gray-300">Pantau KPI utama secara real-time dengan grafik tren bulanan</p>
              </div>
            </div>
            <div className="group hover:scale-105 transition-all duration-500">
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 dark:from-blue-500/20 border border-blue-200/50 dark:border-blue-800/50 rounded-3xl p-10 text-center shadow-2xl group-hover:shadow-3xl">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:rotate-6 transition-transform">
                  <span className="text-3xl font-bold text-white">🚨</span>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Peringatan Dini</h4>
                <p className="text-lg text-gray-700 dark:text-gray-300">Deteksi risiko tinggi, APD kadaluarsa, dan compliance otomatis</p>
              </div>
            </div>
            <div className="group hover:scale-105 transition-all duration-500">
              <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 dark:from-purple-500/20 border border-purple-200/50 dark:border-purple-800/50 rounded-3xl p-10 text-center shadow-2xl group-hover:shadow-3xl">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:rotate-6 transition-transform">
                  <span className="text-3xl font-bold text-white">📱</span>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Multi-Platform</h4>
                <p className="text-lg text-gray-700 dark:text-gray-300">Akses penuh dari desktop, tablet, dan mobile dengan dark mode</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer // FITUR BARU */}
      <section className="py-20 px-6 bg-gradient-to-r from-orange-500/10 to-orange-600/10 dark:from-orange-500/20 border-t border-orange-200/50 dark:border-orange-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent mb-6">
            Siap Tingkatkan{' '}
            <span className="text-5xl">Safety</span>{' '}
            Perusahaan Anda?
          </h3>
          <p className="text-xl text-gray-800 dark:text-gray-200 mb-12 max-w-2xl mx-auto">
            Bergabunglah dengan ratusan perusahaan yang sudah mempercayai JSMS untuk manajemen HSSE mereka.
          </p>
          <button
            onClick={() => setCurrentPage('/login')}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-black py-6 px-12 rounded-3xl text-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-3 mx-auto flex items-center gap-4"
          >
            Mulai Gratis
            <FaArrowRight className="text-xl group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer // FITUR BARU */}
      <footer className="bg-gradient-to-t from-slate-950 to-slate-900/50 border-t border-slate-800/50 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; 2024 JSMS HSSE. Dibuat dengan ❤️ untuk keselamatan kerja Indonesia.</p>
          <p className="mt-2">PT Elefanteinfradigi Solution</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

