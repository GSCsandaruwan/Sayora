import React, { useState } from 'react';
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

  const pageProps = {
    user: user || { name: 'Chathuni' },
    onLogout: handleLogout,
    onNavigate: setCurrentPage,
  };

  return (
    <>
      {currentPage === 'login' && (
        <LoginPage
          onNavigate={setCurrentPage}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {currentPage === 'register' && (
        <RegisterPage onNavigate={setCurrentPage} />
      )}
      {currentPage === 'dashboard' && <DashboardPage {...pageProps} />}
      {currentPage === 'sign-to-text' && <SignToTextPage {...pageProps} />}
      {currentPage === 'text-to-sign' && <TextToSignPage {...pageProps} />}
      {currentPage === 'voice-to-sign' && <VoiceToSignPage {...pageProps} />}
      {currentPage === 'learning' && <LearningCenterPage {...pageProps} />}
      {currentPage === 'profile' && <ProfilePage {...pageProps} />}
      {currentPage === 'settings' && <SettingsPage {...pageProps} />}
    </>
  );
}

export default App;
