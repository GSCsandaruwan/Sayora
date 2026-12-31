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

  const currentUser = user || { name: 'Sayora' };

  const pageProps = {
    user: currentUser,
    onLogout: handleLogout,
    onNavigate: setCurrentPage,
  };

  const pageTitles = {
    dashboard: 'Dashboard',
    'sign-to-text': 'Sign to Text',
    'text-to-sign': 'Text to Sign',
    'voice-to-sign': 'Voice to Sign',
    learning: 'Learning Center',
    profile: 'My Profile',
    settings: 'Settings',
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

  return (
    <>
      {currentPage === 'login' ? (
        <LoginPage
          onNavigate={setCurrentPage}
          onLoginSuccess={handleLoginSuccess}
        />
      ) : currentPage === 'register' ? (
        <RegisterPage onNavigate={setCurrentPage} />
      ) : (
        <div className="min-h-screen flex bg-[#F5F8FA] font-sans">
          <Sidebar
            activePage={currentPage}
            onNavigate={setCurrentPage}
            onLogout={handleLogout}
          />

          <div className="flex-1 flex flex-col min-w-0">
            <Header
              title={pageTitles[currentPage] || 'SAYORA'}
              user={currentUser || user || { name: 'Chathuni' }}
            />

            <main className="p-6 flex-1">
              {currentPage === 'dashboard' && <DashboardPage {...pageProps} />}
              {currentPage === 'sign-to-text' && <SignToTextPage {...pageProps} />}
              {currentPage === 'text-to-sign' && <TextToSignPage {...pageProps} />}
              {currentPage === 'voice-to-sign' && <VoiceToSignPage {...pageProps} />}
              {currentPage === 'learning' && <LearningCenterPage {...pageProps} />}
              {currentPage === 'profile' && <ProfilePage {...pageProps} />}
              {currentPage === 'settings' && <SettingsPage {...pageProps} />}
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
