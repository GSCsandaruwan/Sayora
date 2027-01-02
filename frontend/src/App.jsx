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

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  'sign-to-text': 'Sign to Text',
  'text-to-sign': 'Text to Sign',
  'voice-to-sign': 'Voice to Sign',
  learning: 'Learning Center',
  profile: 'My Profile',
  settings: 'Settings',
};

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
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
    onNavigate: setCurrentPage,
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
      default:
        return <DashboardPage {...pageProps} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F5F8FA] font-sans">
      <Sidebar
        activePage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={PAGE_TITLES[currentPage] || 'SAYORA'}
          user={currentUser}
          onNavigate={setCurrentPage}
        />

        <main className="p-6 flex-1 overflow-y-auto">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
