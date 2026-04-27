import React, { useState, useEffect, useContext, createContext } from 'react';
import 'leaflet/dist/leaflet.css';

// ==================== IMPOR SEMUA KOMPONEN ====================
import LoginPage from './pages/LoginPage';
import LandingPageElefante from './pages/LandingPageElefante';
import Dashboard from './pages/Dashboard';
import DashboardHSSE from './pages/DashboardHSSE';
import JamKerjaSelamat from './pages/JamKerjaSelamat';
import JamKerjaSelamatForm from './pages/JamKerjaSelamatForm';
import IncidentalTreatmentForm from './pages/IncidentalTreatmentForm';
import FitToWorkForm from './pages/FitToWorkForm';
import UserManagement from './pages/UserManagement';
import NotificationsPage from './pages/NotificationsPage';
import ManajemenAPD from './pages/ManajemenAPD';
import PengaturanNotifikasi from './pages/PengaturanNotifikasi';
import ManajemenKontraktor from './pages/ManajemenKontraktor';
import IzinKerja from './pages/IzinKerja';
import Insiden from './pages/Insiden';
import LaggingIndicator from './pages/LaggingIndicator';
import MedicalCase from './pages/MedicalCase';
import Pelatihan from './pages/Pelatihan';
import Placeholder from './pages/Placeholder';

// ========== KOMPONEN LAINNYA ==========
import AuditLogs from './pages/AuditLogs';
import JSAForm from './pages/JSAForm';
import Leaderboard from './pages/Leaderboard';
import NearMiss from './pages/NearMiss';
import Observasi from './pages/Observasi';
import QuickSafetyChecklist from './pages/QuickSafetyChecklist';
import Reports from './pages/Reports';
import SafetyMoments from './pages/SafetyMoments';
import Workflows from './pages/Workflows';
import ReelsPage from './pages/ReelsPage';
import Attendance from './pages/Attendance';
import HazardHub from './pages/HazardHub';

// ========== HALAMAN ILO K3 ==========
import OSHOverview from './pages/OSHOverview';
import OSHSystems from './pages/OSHSystems';
import LabourStandards from './pages/LabourStandards';
import SectorsHazards from './pages/SectorsHazards';
import OccupationalDiseases from './pages/OccupationalDiseases';
import PsychosocialRisks from './pages/PsychosocialRisks';
import OSHStatistics from './pages/OSHStatistics';
import OSHManagementSystems from './pages/OSHManagementSystems';
import PublicationsResources from './pages/PublicationsResources';
import VisionZero from './pages/VisionZero';
import GlobalStrategy from './pages/GlobalStrategy';

// ========== HALAMAN PROFIL ==========
import Profile from './pages/Profile';

// ========== HALAMAN PEMADAM / EVAKUASI ==========
import PemadamEvakuasi from './pages/PemadamEvakuasi';

// ========== HALAMAN GALERI ==========
import Galeri from './pages/Galeri';

// ========== HALAMAN BERITA ==========
import NewsPage from './pages/NewsPage';

import NotificationsModal from './components/NotificationsModal';

const UserContext = createContext();

const ROLES = {
  ADMIN: 'Admin',
  SUPERVISOR: 'Supervisor',
  KARYAWAN: 'Karyawan'
};

export { ROLES };

const dummyUsers = [
  { id: 1, name: 'Admin User', username: 'admin', password: 'admin', role: ROLES.ADMIN, createdAt: new Date().toISOString() },
  { id: 2, name: 'Supervisor User', username: 'sup', password: 'sup', role: ROLES.SUPERVISOR, createdAt: new Date().toISOString() },
  { id: 3, name: 'Karyawan User', username: 'kary', password: 'kary', role: ROLES.KARYAWAN, createdAt: new Date().toISOString() }
];

const App = () => {
  const [currentPage, setCurrentPage] = useState('/');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [kontraktorList, setKontraktorList] = useState([]);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [session, setSession] = useState({ loggedIn: false, role: null, userId: null });
  const [darkMode, setDarkMode] = useState(false);

  // LOAD & SAVE
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('jsms_darkMode');
    if (savedDarkMode !== null) setDarkMode(JSON.parse(savedDarkMode));

    const savedUsers = localStorage.getItem('jsms_users');
    const savedAssessments = localStorage.getItem('jsms_assessments');
    const savedNotifs = localStorage.getItem('jsms_notifications');
    const savedSession = localStorage.getItem('jsms_session');
    const savedKontraktor = localStorage.getItem('jsms_kontraktor');

    if (savedUsers) {
      try { setUsers(JSON.parse(savedUsers)); } catch(e) { setUsers(dummyUsers); }
    } else {
      localStorage.setItem('jsms_users', JSON.stringify(dummyUsers));
      setUsers(dummyUsers);
    }

    if (savedAssessments) try { setAssessments(JSON.parse(savedAssessments)); } catch(e) { setAssessments([]); }
    if (savedNotifs) try { setNotifications(JSON.parse(savedNotifs)); } catch(e) { setNotifications([]); }
    if (savedKontraktor) try { setKontraktorList(JSON.parse(savedKontraktor).kontraktor || []); } catch(e) { setKontraktorList([]); }

    if (savedSession) {
      try {
        const parsed = JSON.parse(savedSession);
        if (parsed.loggedIn) {
          setSession(parsed);
          setCurrentPage('/dashboard');
        }
      } catch(e) { setSession({ loggedIn: false, role: null, userId: null }); }
    }
    setIsDataLoaded(true);
  }, []);

  useEffect(() => {
    if (isDataLoaded) localStorage.setItem('jsms_darkMode', JSON.stringify(darkMode));
  }, [darkMode, isDataLoaded]);

  useEffect(() => {
    if (!isDataLoaded) return;
    localStorage.setItem('jsms_users', JSON.stringify(users));
    localStorage.setItem('jsms_assessments', JSON.stringify(assessments));
    localStorage.setItem('jsms_notifications', JSON.stringify(notifications));
    localStorage.setItem('jsms_kontraktor', JSON.stringify({ kontraktor: kontraktorList }));
    localStorage.setItem('jsms_session', JSON.stringify(session));
  }, [users, assessments, notifications, session, isDataLoaded, kontraktorList]);

  useEffect(() => {
    if (!isDataLoaded) return;
    const newNotifs = [];
    assessments.forEach((ass) => {
      const daysDiff = Math.floor((new Date() - new Date(ass.date)) / (1000*60*60*24));
      if (daysDiff >= 14) newNotifs.push({ id: Date.now()+Math.random(), message: `Assessment ${ass.name} expires soon`, date: new Date().toISOString(), read: false });
      if (ass.status === 'Unfit') newNotifs.push({ id: Date.now()+Math.random(), message: `Unfit assessment for ${ass.name}`, date: new Date().toISOString(), read: false });
    });
    const apdData = localStorage.getItem('jsms_apd');
    if (apdData) {
      const apdList = JSON.parse(apdData);
      apdList.forEach(apd => {
        if (apd.stok === 0) newNotifs.push({ id: Date.now()+Math.random(), message: `Stok ${apd.nama} habis!`, date: new Date().toISOString(), read: false });
        if (apd.tanggalKadaluarsa) {
          const daysToExpiry = Math.floor((new Date(apd.tanggalKadaluarsa) - new Date()) / (1000*60*60*24));
          if (daysToExpiry <= 7 && daysToExpiry > 0) newNotifs.push({ id: Date.now()+Math.random(), message: `${apd.nama} kadaluarsa dalam ${daysToExpiry} hari`, date: new Date().toISOString(), read: false });
        }
      });
    }
    setNotifications(prev => [...newNotifs, ...prev.filter(n => !newNotifs.some(nn => nn.message === n.message))]);
  }, [assessments, isDataLoaded]);

  // AUTH FUNCTIONS
  const login = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setSession({ loggedIn: true, role: user.role, userId: user.id });
      setCurrentPage('/dashboard');
      return true;
    }
    return false;
  };

  const logout = () => {
    setSession({ loggedIn: false, role: null, userId: null });
    setCurrentPage('/');
  };

  const addUser = (userData) => {
    const newUser = { ...userData, id: Date.now(), createdAt: new Date().toISOString() };
    setUsers([...users, newUser]);
  };

  const updateUser = (id, updated) => {
    setUsers(users.map(u => u.id === id ? { ...u, ...updated } : u));
  };

  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
    if (session.userId === id) logout();
  };

  const calculateStatus = (data) => {
    const isSehatFisik = data.healthPhysical === 'Yes';
    const isMentalStabil = data.healthMental === 'Yes';
    const allChecks = data.apdComplete && data.toolsOk && data.certValid;
    const noJantung = !data.hasJantungDisease;
    const noMenular = !data.hasMenularDisease;
    if (isSehatFisik && isMentalStabil && allChecks && noJantung && noMenular) return 'Fit';
    if (data.riskScale === 'Low' && (isSehatFisik || isMentalStabil) && allChecks) return 'Fit with Note';
    return 'Unfit';
  };

  const saveAssessment = (assData) => {
    const newAss = { ...assData, id: Date.now(), date: new Date().toISOString(), status: calculateStatus(assData) };
    setAssessments([newAss, ...assessments.slice(0, 50)]);
  };

  // ==================== HAK AKSES ====================
  const canAccess = (page) => {
    if (!session.loggedIn) return page === '/login' || page === '/';
    const role = session.role;

    const iloPages = [
      '/osh-overview', '/osh-systems', '/labour-standards',
      '/sectors-hazards', '/occupational-diseases', '/psychosocial-risks',
      '/osh-statistics', '/osh-management-systems', '/publications-resources',
      '/vision-zero', '/global-strategy'
    ];

    const adminOnlyPages = [
      '/users',
      '/audit-logs',
      '/pengaturan-notifikasi'
    ];

    const supervisorOnlyPages = [
      '/jam-kerja-selamat',
      '/jam-kerja-selamat-form',
      '/izin-kerja',
      '/insiden',
      '/near-miss',
      '/observasi-page',
      '/manajemen-apd',
      '/kontraktor'
    ];

    const basePages = [
      '/dashboard',
      '/medical-case',
      '/fit-to-work',
      '/notifications',
      '/quick-safety-checklist',
      '/reports',
      '/safety-moments',
      '/workflows',
      '/reels',
      '/attendance',
      '/hazard-hub',
      '/lagging-indicator',
      '/pelatihan',
      '/asset',
      '/verifikasi-volume',
      '/dist-bbm-vhs',
      '/dist-bbm-franco',
      '/observasi',
      '/emergency-readiness',
      '/meeting-komunikasi',
      '/pelatihan-pemadam',
      '/pelatihan-swP',
      '/pelatihan-refresh-stk',
      '/pelatihan-fleet-safety',
      '/profile',
      '/galeri',
      '/news',
      ...iloPages
    ];

    if (role === ROLES.KARYAWAN) {
      return basePages.includes(page);
    }

    if (role === ROLES.SUPERVISOR) {
      const supervisorPages = [...basePages, ...supervisorOnlyPages];
      return supervisorPages.includes(page);
    }

    if (role === ROLES.ADMIN) {
      const adminPages = [...basePages, ...supervisorOnlyPages, ...adminOnlyPages];
      return adminPages.includes(page);
    }

    return false;
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const contextValue = {
    session, login, logout, users, addUser, updateUser, deleteUser,
    assessments, saveAssessment, calculateStatus, notifications, setNotifications,
    kontraktorList, setKontraktorList, showNotifPanel, setShowNotifPanel, canAccess, currentPage, setCurrentPage,
    sidebarOpen, setSidebarOpen, isDataLoaded,
    darkMode, toggleDarkMode
  };

  // ==================== SIDEBAR ====================
  const Sidebar = () => {
    const { currentPage, setCurrentPage, sidebarOpen, setSidebarOpen, session, logout, notifications, setShowNotifPanel } = useContext(UserContext);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [openMenus, setOpenMenus] = useState({});

    const toggleSubmenu = (name) => {
      setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
    };

    const menuStructure = [
      { name: 'Beranda', icon: '🏠', path: '/' },
      {
        name: 'Transaksi',
        icon: '💰',
        submenu: [
          { name: 'Verifikasi Volume', path: '/verifikasi-volume' },
          { name: 'Dist. BBM (VHS)', path: '/dist-bbm-vhs' },
          { name: 'Dist. BBM (Franco)', path: '/dist-bbm-franco' },
          { name: 'Asset', path: '/asset' }
        ]
      },
      {
        name: 'HSSE',
        icon: '🛡️',
        submenu: [
          { name: 'Dashboard HSSE', path: '/dashboard' },
          ...(session.role !== ROLES.KARYAWAN ? [
            { name: 'Lagging Indicator', submenu: [{ name: 'Jam Kerja Selamat', path: '/jam-kerja-selamat' }] },
            { name: 'Izin Kerja (PTW)', path: '/izin-kerja' },
            { name: 'Laporan Insiden', path: '/insiden' },
            { name: 'Near Miss', path: '/near-miss' },
            { name: 'Observasi', path: '/observasi-page' }
          ] : []),
          { name: 'Medical Case', path: '/medical-case' },
          { name: 'Pelatihan', submenu: [
              { name: 'Pemadam / Evakuasi', path: '/pelatihan-pemadam' },
              { name: 'Safe Work Practice', path: '/pelatihan-swP' },
              { name: 'Refresh STK', path: '/pelatihan-refresh-stk' },
              { name: 'Fleet Safety', path: '/pelatihan-fleet-safety' }
            ]
          },
          { name: 'Fit to Work', path: '/fit-to-work' },
          ...(session.role !== ROLES.KARYAWAN ? [
            { name: 'Manajemen APD', path: '/manajemen-apd' },
            { name: 'Manajemen Kontraktor', path: '/kontraktor' }
          ] : []),
          ...(session.role === ROLES.ADMIN ? [
            { name: 'User Management', path: '/users' },
            { name: 'Pengaturan Notifikasi', path: '/pengaturan-notifikasi' },
            { name: 'Audit Logs', path: '/audit-logs' }
          ] : []),
          { name: 'JSA Form', path: '/jsa-form' },
          { name: 'Leaderboard', path: '/leaderboard' },
          { name: 'Quick Safety Checklist', path: '/quick-safety-checklist' },
          { name: 'Reports', path: '/reports' },
          { name: 'Safety Moments', path: '/safety-moments' },
          { name: 'Workflows', path: '/workflows' },
          { name: 'Safety Reels', path: '/reels', icon: '🎥' },
          { name: 'Absensi', path: '/attendance', icon: '📋' },
          { name: 'Hazard Hub', path: '/hazard-hub', icon: '⚠️' },
          { name: 'Emergency Readiness', path: '/emergency-readiness' },
          { name: 'Meeting/Komunikasi', path: '/meeting-komunikasi' }
        ]
      },
      {
        name: 'Topik K3 (ILO)',
        icon: '📚',
        submenu: [
          { name: 'OSH Overview', path: '/osh-overview' },
          { name: 'Sistem K3 Nasional', path: '/osh-systems' },
          { name: 'Standar Internasional', path: '/labour-standards' },
          { name: 'Sektor & Bahaya', path: '/sectors-hazards' },
          { name: 'Penyakit Akibat Kerja', path: '/occupational-diseases' },
          { name: 'Risiko Psikososial', path: '/psychosocial-risks' },
          { name: 'Statistik K3', path: '/osh-statistics' },
          { name: 'Sistem Manajemen K3', path: '/osh-management-systems' },
          { name: 'Publikasi & Sumber Daya', path: '/publications-resources' },
          { name: 'Vision Zero', path: '/vision-zero' },
          { name: 'Strategi Global', path: '/global-strategy' }
        ]
      },
      { name: 'Profil', icon: '👤', path: '/profile' },
      { name: 'Galeri', icon: '🖼️', path: '/galeri' },
      { name: 'Berita', icon: '📰', path: '/news' },
      { name: 'Logout', icon: '🚪', path: '/login', onClick: logout }
    ];

    const renderMenu = (items, level = 0) => {
      return items.map((item, idx) => {
        const hasSubmenu = item.submenu && item.submenu.length > 0;
        const paddingLeft = level === 0 ? 'pl-4' : `pl-${8 + level * 4}`;

        if (hasSubmenu) {
          const isOpen = openMenus[item.name] || false;
          return (
            <div key={idx}>
              <div onClick={() => toggleSubmenu(item.name)} className={`flex items-center justify-between p-3 rounded-xl cursor-pointer hover:bg-gray-700 transition-colors ${paddingLeft}`}>
                <div className="flex items-center gap-3">
                  {item.icon && <span className="text-xl">{item.icon}</span>}
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="text-sm">{isOpen ? '▼' : '►'}</span>
              </div>
              {isOpen && <div className="ml-4">{renderMenu(item.submenu, level + 1)}</div>}
            </div>
          );
        }

        return (
          <button
            key={idx}
            onClick={() => {
              if (item.onClick) item.onClick();
              if (item.path) setCurrentPage(item.path);
              setSidebarOpen(false);
            }}
            className={`flex items-center w-full p-3 rounded-xl transition-all hover:bg-gray-700 ${paddingLeft} ${
              currentPage === item.path ? 'bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg' : ''
            }`}
          >
            {item.icon && <span className="text-xl mr-3">{item.icon}</span>}
            <span className="font-medium">{item.name}</span>
          </button>
        );
      });
    };

    return (
      <div className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white min-h-screen transition-all duration-300 fixed left-0 top-0 z-40 ${isCollapsed ? 'w-20' : 'w-64'}`}>
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <button onClick={() => setIsCollapsed(!isCollapsed)} className="text-white p-2 rounded-lg hover:bg-gray-700">{isCollapsed ? '→' : '←'}</button>
          {!isCollapsed && (
            <button onClick={() => setShowNotifPanel(true)} className="relative p-2 hover:bg-gray-700 rounded-lg">
              🔔
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
          )}
        </div>
        {!isCollapsed && (
          <div className="px-6 py-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">JSMS HSSE</h1>
            <p className="text-gray-400 text-sm">Job Safety System</p>
            <p className="text-orange-400 font-semibold mt-2">{session.role}</p>
          </div>
        )}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)]">
          {renderMenu(menuStructure)}
        </nav>
        {!isCollapsed && <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-500">v2.0</div>}
        <NotificationsModal />
      </div>
    );
  };

  // ==================== ROUTES ====================
  const Routes = () => {
    const { currentPage, session, canAccess } = useContext(UserContext);
    if (!session.loggedIn && currentPage === '/') return <LandingPageElefante />;
    if (!canAccess(currentPage)) return <LoginPage />;

    const pageMap = {
      '/': <LandingPageElefante />,
      '/login': <LoginPage />,
      '/dashboard': <DashboardHSSE />,
      '/jam-kerja-selamat': <JamKerjaSelamat />,
      '/jam-kerja-selamat-form': <JamKerjaSelamatForm />,
      '/medical-case': <MedicalCase />,
      '/fit-to-work': <FitToWorkForm />,
      '/users': <UserManagement />,
      '/notifications': <NotificationsPage />,
      '/manajemen-apd': <ManajemenAPD />,
      '/pengaturan-notifikasi': <PengaturanNotifikasi />,
      '/kontraktor': <ManajemenKontraktor />,
      '/izin-kerja': <IzinKerja />,
      '/insiden': <Insiden />,
      '/lagging-indicator': <LaggingIndicator />,
      '/pelatihan': <Pelatihan />,
      '/verifikasi-volume': <Placeholder title="Verifikasi Volume" />,
      '/dist-bbm-vhs': <Placeholder title="Dist. BBM (VHS)" />,
      '/dist-bbm-franco': <Placeholder title="Dist. BBM (Franco)" />,
      '/asset': <Placeholder title="Asset" />,
      '/observasi': <Placeholder title="Observasi (Lama)" />,
      '/emergency-readiness': <Placeholder title="Emergency Readiness" />,
      '/meeting-komunikasi': <Placeholder title="Meeting/Komunikasi" />,
      '/pelatihan-pemadam': <PemadamEvakuasi />,
      '/pelatihan-swP': <Placeholder title="Safe Work Practice" />,
      '/pelatihan-refresh-stk': <Placeholder title="Refresh STK" />,
      '/pelatihan-fleet-safety': <Placeholder title="Fleet Safety" />,
      '/quick-safety-checklist': <QuickSafetyChecklist />,
      '/reports': <Reports />,
      '/safety-moments': <SafetyMoments />,
      '/workflows': <Workflows />,
      '/audit-logs': <AuditLogs />,
      '/jsa-form': <JSAForm />,
      '/leaderboard': <Leaderboard />,
      '/near-miss': <NearMiss />,
      '/observasi-page': <Observasi />,
      '/reels': <ReelsPage />,
      '/attendance': <Attendance />,
      '/hazard-hub': <HazardHub />,
      '/osh-overview': <OSHOverview />,
      '/osh-systems': <OSHSystems />,
      '/labour-standards': <LabourStandards />,
      '/sectors-hazards': <SectorsHazards />,
      '/occupational-diseases': <OccupationalDiseases />,
      '/psychosocial-risks': <PsychosocialRisks />,
      '/osh-statistics': <OSHStatistics />,
      '/osh-management-systems': <OSHManagementSystems />,
      '/publications-resources': <PublicationsResources />,
      '/vision-zero': <VisionZero />,
      '/global-strategy': <GlobalStrategy />,
      '/profile': <Profile />,
      '/galeri': <Galeri />,
      '/news': <NewsPage />,
    };

    return pageMap[currentPage] || (session.loggedIn ? <DashboardHSSE /> : <LandingPageElefante />);
  };

  return (
    <UserContext.Provider value={contextValue}>
      <div className={darkMode ? 'dark' : ''}>
        <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-slate-900 to-slate-950' : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-orange-50'} flex`}>
          {session.loggedIn && <Sidebar />}
          {sidebarOpen && session.loggedIn && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />}
          <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full pt-24 md:pt-0 overflow-y-auto">
            <Routes />
          </main>
        </div>
      </div>
    </UserContext.Provider>
  );
};

export { UserContext };
export default App;