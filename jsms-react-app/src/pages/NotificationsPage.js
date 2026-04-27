import React, { useContext, useState } from 'react';
import { UserContext } from '../App';

const NotificationsPage = () => {
  const { notifications, setNotifications } = useContext(UserContext);
  const [filter, setFilter] = useState('all');

  const markRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? {...n, read: true} : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifs = filter === 'all' ? notifications : notifications.filter(n => n.type === filter && !n.read);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-black bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent text-center mb-12">
          🔔 Notifications ({notifications.length})
        </h1>
        
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl mb-8 border border-orange-200">
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            <button onClick={() => setFilter('all')} className={`px-8 py-3 rounded-2xl font-bold transition-all ${filter === 'all' ? 'bg-orange-500 text-white shadow-xl' : 'bg-orange-100 hover:bg-orange-200'}`}>
              All ({notifications.length})
            </button>
            <button onClick={() => setFilter('unread')} className={`px-8 py-3 rounded-2xl font-bold transition-all ${filter === 'unread' ? 'bg-orange-500 text-white shadow-xl' : 'bg-orange-100 hover:bg-orange-200'}`}>
              Unread ({unreadCount})
            </button>
            <button onClick={() => setFilter('expiry')} className={`px-8 py-3 rounded-2xl font-bold transition-all ${filter === 'expiry' ? 'bg-orange-500 text-white shadow-xl' : 'bg-orange-100 hover:bg-orange-200'}`}>
              Expiry
            </button>
            <button onClick={() => setFilter('violation')} className={`px-8 py-3 rounded-2xl font-bold transition-all ${filter === 'violation' ? 'bg-orange-500 text-white shadow-xl' : 'bg-orange-100 hover:bg-orange-200'}`}>
              Violations
            </button>
          </div>
          
          {filteredNotifs.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">📭</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No notifications</h3>
              <p className="text-gray-500">Everything is running smoothly!</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredNotifs.map((notif) => (
                <div key={notif.id} className={`p-6 rounded-2xl shadow-lg transition-all hover:shadow-xl border-l-4 ${
                  notif.read 
                    ? 'bg-white/70 border-gray-300 hover:bg-white' 
                    : 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-400 hover:from-orange-100 hover:to-red-100 shadow-orange-200'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-3 h-3 rounded-full mt-1 mr-4 ${notif.read ? 'bg-gray-400' : 'bg-orange-500 animate-pulse'}`} />
                    <span className="text-xs text-gray-500">{new Date(notif.date).toLocaleString()}</span>
                    {!notif.read && (
                      <button
                        onClick={() => markRead(notif.id)}
                        className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-xs font-bold hover:bg-orange-300 transition-all ml-2"
                      >
                        Mark Read
                      </button>
                    )}
                  </div>
                  <h4 className="font-bold text-xl text-gray-900 mb-2">{notif.type?.toUpperCase()}</h4>
                  <p className="text-gray-700 leading-relaxed">{notif.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="text-center">
          <button 
            onClick={() => setNotifications([])}
            className="px-8 py-4 bg-gray-500 hover:bg-gray-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
          >
            Clear All Notifications
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;

