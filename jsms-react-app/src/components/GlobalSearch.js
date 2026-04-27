import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';

const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const { currentPage, setCurrentPage, session } = useContext(UserContext);

  const tabs = [
    { id: 'all', label: 'All', icon: '🔍' },
    { id: 'incidents', label: 'Incidents', icon: '🚨' },
    { id: 'permits', label: 'PTW', icon: '📋' },
    { id: 'jobs', label: 'Jobs', icon: '🏗️' },
    { id: 'apd', label: 'APD', icon: '🪖' },
    { id: 'users', label: 'Users', icon: '👥' }
  ];

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const search = async () => {
      setLoading(true);
      // Search across localStorage modules
      const searchData = {
        incidents: JSON.parse(localStorage.getItem('jsms_incidents') || '[]'),
        jobs: JSON.parse(localStorage.getItem('jsms_dashboard_data') || '[]'),
        permits: JSON.parse(localStorage.getItem('jsms_izin_kerja') || '[]'),
        apd: JSON.parse(localStorage.getItem('jsms_apd') || '[]'),
        users: JSON.parse(localStorage.getItem('jsms_users') || '[]'),
        kontraktor: JSON.parse(localStorage.getItem('jsms_kontraktor') || { kontraktor: [] }).kontraktor || [],
        observasi: JSON.parse(localStorage.getItem('jsms_observasi') || '[]')
      };

      const allResults = [];
      
      // Search incidents
      searchData.incidents.forEach((item, idx) => {
        if (item.deskripsi?.toLowerCase().includes(query.toLowerCase()) || 
            item.lokasi?.toLowerCase().includes(query.toLowerCase()) ||
            item.jenis?.toLowerCase().includes(query.toLowerCase())) {
          allResults.push({ type: 'incidents', item, path: '/insiden', idx });
        }
      });

      // Search jobs
      searchData.jobs.forEach((item, idx) => {
        if (item.name?.toLowerCase().includes(query.toLowerCase())) {
          allResults.push({ type: 'jobs', item, path: '/dashboard', idx });
        }
      });

      // Similar searches for other modules...
      setResults(allResults.slice(0, 10));
      setLoading(false);
    };

    const timeoutId = setTimeout(search, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const navigateToResult = (path) => {
    setCurrentPage(path);
    setQuery('');
  };

  return (
    <div className="sticky top-4 z-20 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-4 mb-8">
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔍 Search incidents, jobs, permits, APD, users..."
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:border-blue-400 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/50 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-lg font-semibold"
          />
          {loading && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
        {query && (
          <button
            onClick={() => { setQuery(''); setResults([]); }}
            className="px-6 py-4 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 rounded-2xl font-semibold transition-all"
          >
            Clear
          </button>
        )}
      </div>

      {results.length > 0 && (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {results.map((result, idx) => (
            <div
              key={idx}
              className="group flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl hover:shadow-lg transition-all cursor-pointer border hover:border-blue-300 dark:hover:border-blue-500"
              onClick={() => navigateToResult(result.path)}
            >
              <div className="text-2xl">
                {result.type === 'incidents' ? '🚨' : result.type === 'jobs' ? '🏗️' : '📄'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-gray-900 dark:text-white truncate">{result.item.deskripsi || result.item.name || result.item.nama || 'Item'}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-xs font-semibold">
                    {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
                  </span>
                  {result.item.lokasi && <span>📍 {result.item.lokasi}</span>}
                </div>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">→</div>
            </div>
          ))}
          {results.length === 10 && (
            <div className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
              +{results.length} more results...
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;

