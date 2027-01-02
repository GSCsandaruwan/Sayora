import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import SignToTextPage from './pages/SignToTextPage';
import TextToSignPage from './pages/TextToSignPage';
import VoiceToSignPage from './pages/VoiceToSignPage';
import LearningCenterPage from './pages/LearningCenterPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import HistoryPage from './pages/HistoryPage';


const PAGE_TITLES = {
  dashboard: 'Dashboard',
  'sign-to-text': 'Sign to Text',
  'text-to-sign': 'Text to Sign',
  'voice-to-sign': 'Voice to Sign',
  learning: 'Learning Center',
  profile: 'My Profile',
  settings: 'Settings',
  history: 'Translation History',

};

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);
  // [ADDED] State to control sidebar open/close on mobile screens
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    // [ADDED] Close mobile sidebar when logging out
    setIsSidebarOpen(false);
    setCurrentPage('login');
  };

  // [ADDED] Navigate to a page and automatically close the mobile sidebar
  const handleNavigate = (page) => {
    setCurrentPage(page);
    setIsSidebarOpen(false);
  };

  if (currentPage === 'login') {
    return (
      <LoginPage
        onNavigate={setCurrentPage}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  if (currentPage === 'register') {
    return <RegisterPage onNavigate={setCurrentPage} />;
  }

  const currentUser = user || { name: 'Sandaruwan' };

  const pageProps = {
    user: currentUser,
    onLogout: handleLogout,
    // [CHANGED] Use handleNavigate instead of setCurrentPage so mobile sidebar auto-closes
    onNavigate: handleNavigate,
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage {...pageProps} />;
      case 'sign-to-text':
        return <SignToTextPage {...pageProps} />;
      case 'text-to-sign':
        return <TextToSignPage {...pageProps} />;
      case 'voice-to-sign':
        return <VoiceToSignPage {...pageProps} />;
      case 'learning':
        return <LearningCenterPage {...pageProps} />;
      case 'profile':
        return <ProfilePage {...pageProps} />;
      case 'settings':
        return <SettingsPage {...pageProps} />;
      case 'history':
        return <HistoryPage {...pageProps} />;

      default:
        return <DashboardPage {...pageProps} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F5F8FA] font-sans">
      <Sidebar
        activePage={currentPage}
        // [CHANGED] Use handleNavigate and pass mobile open/close props (isOpen, onClose)
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={PAGE_TITLES[currentPage] || 'SAYORA'}
          user={currentUser}
          // [CHANGED] Use handleNavigate and pass onMenuClick to open sidebar on mobile
          onNavigate={handleNavigate}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* [CHANGED] Responsive padding (p-4 md:p-6) and overflow-x-hidden to prevent horizontal scroll on mobile */}
        <main className="p-4 md:p-6 flex-1 overflow-y-auto overflow-x-hidden">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
