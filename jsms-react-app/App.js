import React, { useState, useEffect, useContext, createContext } from 'react';
import LoginPage from './pages/LoginPage';
import NotificationsModal from './components/NotificationsModal';
import LandingPage from './pages/LandingPage';
import DashboardHSSE from './pages/DashboardHSSE';
import JamKerjaSelamatForm from './pages/JamKerjaSelamatForm';
import IncidentalTreatmentForm from './pages/IncidentalTreatmentForm';
import FitToWorkForm from './pages/FitToWorkForm';
import UserManagement from './pages/UserManagement';
import NotificationsPage from './pages/NotificationsPage';
import ManajemenAPD from './pages/ManajemenAPD';
import PengaturanNotifikasi from './pages/PengaturanNotifikasi';
import ManajemenKontraktor from './pages/ManajemenKontraktor';
import Sidebar from './components/Sidebar';
import 'leaflet/dist/leaflet.css';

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
  const [currentPage, setCurrentPage] = useState('/login');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [kontraktorList, setKontraktorList] = useState([]);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [session, setSession] = useState({ loggedIn: false, role: null, userId: null });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('jsms_darkMode');
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    }

    const savedUsers = localStorage.getItem('jsms_users');
    const savedAssessments = localStorage.getItem('jsms_assessments');
    const savedNotifs = localStorage.getItem('jsms_notifications');
    const savedSession = localStorage.getItem('jsms_session');
    const savedKontraktor = localStorage.getItem('jsms_kontraktor');

    if (savedUsers) {
      try {
        setUsers(JSON.parse(savedUsers));
      } catch (e) { 
        setUsers(dummyUsers); 
      }
    } else {
      localStorage.setItem('jsms_users', JSON.stringify(dummyUsers));
      setUsers(dummyUsers);
    }

    if (savedAssessments) {
      try { 
        setAssessments(JSON.parse(savedAssessments)); 
      } catch (e) { 
        setAssessments([]); 
      }
    }

    if (savedNotifs) {
      try { 
        setNotifications(JSON.parse(savedNotifs)); 
      } catch (e) { 
        setNotifications([]); 
      }
    }

    if (savedSession) {
      try {
        const parsed = JSON.parse(savedSession);
        if (parsed.loggedIn) {
          setSession(parsed);
          setCurrentPage('/dashboard');
        }
      } catch (e) { 
        setSession({ loggedIn: false, role: null, userId: null }); 
      }
    }

    if (savedKontraktor) {
      try {
        const data = JSON.parse(savedKontraktor);
        setKontraktorList(data.kontraktor || []);
      } catch (e) { 
        setKontraktorList([]); 
      }
    }

    setIsDataLoaded(true);
  }, []);

  useEffect(() => {
    if (isDataLoaded) {
      localStorage.setItem('jsms_darkMode', JSON.stringify(darkMode));
    }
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
      const assDate = new Date(ass.date);
      const daysDiff = Math.floor((new Date() - assDate) / (1000 * 60 * 60 * 24));
      if (daysDiff >= 14) {
        newNotifs.push({ id: Date.now() + Math.random(), type: 'expiry', message: `Assessment ${ass.name} expires soon (H-${21-daysDiff})`, date: new Date().toISOString(), read: false });
      }
      if (ass.status === 'Unfit') {
        newNotifs.push({ id: Date.now() + Math.random(), type: 'violation', message: `Unfit assessment for ${ass.name}, check duty`, date: new Date().toISOString(), read: false });
      }
    });

    const apdData = localStorage.getItem('jsms_apd');
    if (apdData) {
      const apdList = JSON.parse(apdData);
      apdList.forEach(apd => {
        const expiryDate = new Date(apd.tanggalKadaluarsa);
        const daysToExpiry = Math.floor((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
        if (apd.stok === 0) {
          newNotifs.push({ id: Date.now() + Math.random(), type: 'apd_stock', message: `Stok ${apd.nama} habis (0)!`, date: new Date().toISOString(), read: false });
        }
        if (daysToExpiry <= 7 && daysToExpiry > 0) {
          newNotifs.push({ id: Date.now() + Math.random(), type: 'apd_expiry', message: `${apd.nama} kadaluarsa dalam ${daysToExpiry} hari`, date: new Date().toISOString(), read: false });
        }
      });
    }
    setNotifications(prev => [...newNotifs, ...prev.filter(n => !newNotifs.some(nn => nn.message === n.message))]);
  }, [assessments, isDataLoaded]);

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
    setCurrentPage('/login');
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

    if (isSehatFisik && isMentalStabil && allChecks && noJantung && noMenular) {
      return 'Fit';
    } else if (data.riskScale === 'Low' && (isSehatFisik || isMentalStabil) && allChecks) {
      return 'Fit with Note';
    }
    return 'Unfit';
  };

  const saveAssessment = (assData) => {
    const newAss = { ...assData, id: Date.now(), date: new Date().toISOString(), status: calculateStatus(assData) };
    setAssessments([newAss, ...assessments.slice(0, 50)]);
  };

  const canAccess = (page) => {
    if (!session.loggedIn) return page === '/login';
    if (session.role === ROLES.ADMIN) return true;
    if (session.role === ROLES.SUPERVISOR) return !['/users', '/pengaturan-notifikasi'].includes(page);
    if (session.role === ROLES.KARYAWAN) return ['/dashboard', '/fit-to-work', '/notifications'].includes(page);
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

  const Sidebar = () => {
    const { currentPage, setCurrentPage, sidebarOpen, setSidebarOpen, session, logout, notifications, setShowNotifPanel } = useContext(UserContext);
    const [isCollapsed, setIsCollapsed] = useState(false);

    const menuItems = [
      { name: 'Dashboard HSSE', path: '/dashboard', icon: '📊' },
      { name: 'Jam Kerja Selamat', path: '/jam-kerja-selamat', icon: '⏰' },
      { name: 'Incidental Treatment', path: '/medical-case', icon: '🏥' },
      { name: 'Fit to Work', path: '/fit-to-work', icon: '✅' },
      ...(session.role === 'Admin' || session.role === 'Supervisor' ? [
        { name: 'Manajemen APD', path: '/manajemen-apd', icon: '🛡️' },
        { name: 'Manajemen Kontraktor', path: '/kontraktor', icon: '🏗️' }
      ] : []),
      ...(session.role === 'Admin' ? [
        { name: 'User Management', path: '/users', icon: '👥' },
        { name: 'Pengaturan Notifikasi', path: '/pengaturan-notifikasi', icon: '📱' }
      ] : []),
      { name: 'Notifications', path: '/notifications', icon: '🔔' },
      { name: 'Logout', path: '/login', onClick: logout, icon: '🚪' }
    ];

    return (
      <div className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white min-h-screen transition-all duration-300 fixed left-0 top-0 z-40 ${isCollapsed ? 'w-20' : 'w-64'}`}>
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <button onClick={() => setIsCollapsed(!isCollapsed)} className="text-white hover:text-gray-300 p-2 rounded-lg hover:bg-gray-700 transition-colors">
            {isCollapsed ? '→' : '←'}
          </button>
          {!isCollapsed && (
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setShowNotifPanel(true)}>
              <span className="text-xl">🔔</span>
              <span className="bg-red-500 rounded-full px-2 py-0.5 text-xs">{notifications.filter(n => !n.read).length}</span>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <div className="px-6 py-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">JSMS HSSE</h1>
            <p className="text-gray-400 text-sm mt-1">Job Safety System</p>
            <p className="text-orange-400 font-semibold mt-2">{session.role}</p>
          </div>
        )}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)]">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                setCurrentPage(item.path);
                if (item.onClick) item.onClick();
                setSidebarOpen(false);
              }}
              className={`flex items-center p-4 rounded-xl transition-all duration-200 hover:bg-gray-700 hover:shadow-lg hover:translate-x-1 group w-full ${
                currentPage === item.path ? 'bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg border-r-4 border-orange-400' : 'hover:bg-white/10'
              }`}
            >
              <span className="text-2xl mr-3 group-hover:scale-110 transition-transform">{item.icon}</span>
              {!isCollapsed && <span className="font-semibold">{item.name}</span>}
            </button>
          ))}
        </nav>
        {!isCollapsed && (
          <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-500">
            v2.0
          </div>
        )}
        <NotificationsModal />
      </div>
    );
  };

  const Routes = () => {
    const { currentPage, session, canAccess } = useContext(UserContext);
    if (!session.loggedIn && currentPage === '/') {
      return <LandingPage />;
    }
    if (!canAccess(currentPage)) return <LoginPage />;

    switch (currentPage) {
      case '/':
        return <LandingPage />;
      case '/login': 
        return <LoginPage />;
      case '/dashboard': 
        return <DashboardHSSE />;
      case '/jam-kerja-selamat': 
        return <JamKerjaSelamatForm />;
      case '/medical-case': 
        return <IncidentalTreatmentForm />;
      case '/fit-to-work': 
        return <FitToWorkForm />;
      case '/users': 
        return <UserManagement />;
      case '/notifications': 
        return <NotificationsPage />;
      case '/manajemen-apd': 
        return <ManajemenAPD />;
      case '/pengaturan-notifikasi': 
        return <PengaturanNotifikasi />;
      case '/kontraktor': 
        return <ManajemenKontraktor />;
      default: 
        return session.loggedIn ? <DashboardHSSE /> : <LandingPage />;
    }
  };

  return (
    <UserContext.Provider value={contextValue}>
      <div className={darkMode ? 'dark' : ''}>
        <div className={`min-h-screen ${
          darkMode 
            ? 'bg-gradient-to-br from-slate-900 via-slate-900/50 to-slate-950' 
            : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-orange-50'
        } flex`}>
          {session.loggedIn && <Sidebar />}
          {sidebarOpen && session.loggedIn && (
            <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
          )}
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