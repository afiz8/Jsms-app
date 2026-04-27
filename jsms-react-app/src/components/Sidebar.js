import React, { useState, useContext } from 'react';
import {
  FaBars3, FaXmark, FaChevronLeft, FaChevronRight, FaBell,
  FaUserCog, FaClock, FaMedkit, FaCheckCircle, FaShieldAlt,
  FaUsers, FaPhone, FaSignOutAlt, FaChartBar, FaMoon, FaSun,
  FaEye, // Safety Observasi
  FaClipboardList, // Audit
  FaSitemap, // Workflows
  FaTrophy, // Leaderboard
  FaLightbulb, // Safety Moments
  FaExclamationTriangle, // Near Miss
  FaVideo // <-- TAMBAHKAN untuk Safety Reels
} from 'react-icons/fa';

import { UserContext } from '../App';
import NotificationsModal from './NotificationsModal';

const Sidebar = () => {
  const {
    currentPage, setCurrentPage, sidebarOpen, setSidebarOpen,
    session, logout, notifications, setShowNotifPanel,
    darkMode, toggleDarkMode
  } = useContext(UserContext);

  const [isCollapsed, setIsCollapsed] = useState(false);

  // Menu items dengan akses berdasarkan role
  const menuItems = [
    { name: 'Dashboard HSSE', path: '/dashboard', icon: FaChartBar, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Jam Kerja Selamat', path: '/jam-kerja-selamat', icon: FaClock, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Incidental Treatment', path: '/medical-case', icon: FaMedkit, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Fit to Work', path: '/fit-to-work', icon: FaCheckCircle, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Izin Kerja (PTW)', path: '/izin-kerja', icon: FaFileAlt, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Laporan Insiden', path: '/insiden', icon: FaExclamationTriangle, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Safety Observasi', path: '/observasi', icon: FaEye, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Near Miss Reporting', path: '/near-miss', icon: FaExclamationTriangle, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Safety Leaderboard', path: '/leaderboard', icon: FaTrophy, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Safety Moments', path: '/safety-moments', icon: FaLightbulb, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Job Safety Analysis (JSA)', path: '/jsa', icon: FaClipboardList, roles: ['Admin', 'Supervisor', 'Karyawan'] },

    { name: 'Manajemen APD', path: '/manajemen-apd', icon: FaShieldAlt, roles: ['Admin', 'Supervisor'] },
    { name: 'Manajemen Kontraktor', path: '/kontraktor', icon: FaUsers, roles: ['Admin', 'Supervisor'] },
    { name: 'Reports & Export', path: '/reports', icon: FaChartBar, roles: ['Admin', 'Supervisor'] },
    { name: 'User Management', path: '/users', icon: FaUserCog, roles: ['Admin'] },
    { name: 'Audit Logs', path: '/audit-logs', icon: FaClipboardList, roles: ['Admin'] },
    { name: 'Workflows', path: '/workflows', icon: FaSitemap, roles: ['Admin', 'Supervisor'] },
    // ========== TAMBAHAN MENU SAFETY REELS ==========
    { name: 'Safety Reels', path: '/reels', icon: FaVideo, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    // ================================================
    { name: 'Pengaturan Notifikasi', path: '/pengaturan-notifikasi', icon: FaPhone, roles: ['Admin'] },

    { name: 'Notifications', path: '/notifications', icon: FaBell, roles: ['Admin', 'Supervisor', 'Karyawan'] },
    { name: 'Logout', path: '/login', onClick: logout, icon: FaSignOutAlt, roles: ['Admin', 'Supervisor', 'Karyawan'] }
  ];

  // Filter menu berdasarkan role user yang sedang login
  const filteredMenu = menuItems.filter(item =>
    item.roles.includes(session.role)
  );

  return (
    <>
      {/* Sidebar container */}
      <div className={`bg-gradient-to-b from-gray-900 to-gray-800 dark:from-slate-900 dark:to-slate-950 text-white min-h-screen transition-all duration-300 fixed left-0 top-0 z-40 ${isCollapsed ? 'w-20' : 'w-64'}`}>
        {/* Header: collapse toggle + notif & dark mode */}
        <div className="p-6 border-b border-gray-700 dark:border-slate-800 flex justify-between items-center">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-white hover:text-gray-300 p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-slate-800 transition-colors"
          >
            {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </button>
          <div className="flex items-center gap-3">
            {/* Notifikasi */}
            <button
              onClick={() => setShowNotifPanel(true)}
              className="relative p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-slate-800 transition-colors"
            >
              <FaBell className="text-xl" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute -top-2 -right-1 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center text-white font-bold">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-slate-800 transition-colors"
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? <FaSun className="text-yellow-400 text-xl" /> : <FaMoon className="text-slate-400 text-xl" />}
            </button>
          </div>
        </div>

        {/* Logo & role */}
        {!isCollapsed && (
          <div className="px-6 py-6 border-b border-gray-700 dark:border-slate-800">
            <h1 className="text-2xl font-black bg-gradient-to-r from-orange-400 to-orange-600 dark:from-orange-300 dark:to-orange-500 bg-clip-text text-transparent flex items-center gap-3 mb-2">
              JSMS HSSE
            </h1>
            <p className="text-gray-400 dark:text-gray-500 text-sm">Job Safety System</p>
            {session.role && (
              <p className="text-orange-400 dark:text-orange-300 font-semibold mt-2 text-sm bg-orange-500/20 px-3 py-1 rounded-full inline-block">
                {session.role}
              </p>
            )}
          </div>
        )}

        {/* Menu items */}
        <nav className="p-4 space-y-2 overflow-y-auto flex-1">
          {filteredMenu.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                setCurrentPage(item.path);
                if (item.onClick) item.onClick();
                if (sidebarOpen) setSidebarOpen(false);
              }}
              className={`flex items-center p-4 rounded-2xl transition-all duration-300 hover:bg-gray-700 dark:hover:bg-slate-800 hover:shadow-lg hover:translate-x-1 group w-full text-left font-semibold ${
                currentPage === item.path
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 dark:from-orange-400 dark:to-orange-500 shadow-xl border-r-4 border-orange-400 dark:border-orange-300'
                  : ''
              }`}
              title={isCollapsed ? item.name : undefined}
            >
              <item.icon className={`text-2xl mr-4 text-orange-400 group-hover:scale-110 transition-transform flex-shrink-0 ${currentPage === item.path ? 'text-white' : ''}`} />
              {!isCollapsed && <span>{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* Footer */}
        {!isCollapsed && (
          <div className="p-6 border-t border-gray-700 dark:border-slate-800 text-center text-xs text-gray-500 dark:text-gray-400 space-y-1">
            <p>v2.2 - Enhanced</p>
            <p className="text-orange-500 dark:text-orange-400">Dark Mode Ready</p>
          </div>
        )}
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Komponen modal notifikasi (akan muncul saat tombol bel diklik) */}
      <NotificationsModal />
    </>
  );
};

export default Sidebar;