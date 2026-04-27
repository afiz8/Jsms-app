import React, { useState, useContext } from 'react';
import { UserContext } from '../App';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, setCurrentPage } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      setError('');
    } else {
      setError('Username atau password salah!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/30 to-slate-900 flex items-center justify-center p-6">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-12 max-w-md w-full shadow-2xl border border-white/60">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-4">
            JSMS HSSE
          </h1>
          <p className="text-xl text-gray-700">Job Safety Management System</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-orange-400 focus:ring-2 ring-orange-200 text-lg"
              placeholder="Masukkan username"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-orange-400 focus:ring-2 ring-orange-200 text-lg"
              placeholder="Masukkan password"
              required
            />
          </div>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}
          
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-2xl text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Masuk ke Sistem
          </button>
        </form>
        
        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl text-center">
          <p className="text-sm text-gray-600 mb-2">Demo Akun:</p>
          <div className="space-y-1 text-xs">
            <div><span className="font-semibold">Admin:</span> admin / admin</div>
            <div><span className="font-semibold">Supervisor:</span> sup / sup</div>
            <div><span className="font-semibold">Karyawan:</span> kary / kary</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

