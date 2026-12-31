import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import TextToSignPage from './pages/TextToSignPage';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard'); // test කරන්න 'dashboard' දාන්න

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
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

      {currentPage === 'dashboard' && (
        <DashboardPage
          user={user || { name: 'Chathuni' }}
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'text-to-sign' && (
        <TextToSignPage
          user={user || { name: 'Chathuni' }}
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}

export default App;