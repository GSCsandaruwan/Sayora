import React, { useState } from 'react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import LearningCenterPage from './pages/LearningCenterPage'; // Learning Center Page
import SignToTextPage from "./pages/SignToTextPage";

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

  return (
    <>
      {/* Login Page */}
      {currentPage === 'login' && (
        <LoginPage
          onNavigate={setCurrentPage}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Register Page */}
      {currentPage === 'register' && (
        <RegisterPage onNavigate={setCurrentPage} />
      )}

      {/* Dashboard Page */}
      {currentPage === 'dashboard' && (
        <DashboardPage
          user={user || { name: 'Chathuni' }}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
        />
      )}

      {/* Learning Center Page */}
      {currentPage === 'learning' && (
        <LearningCenterPage
          user={user || { name: 'Chathuni' }}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
        />
      )}

      {/* sign to text */}

      {currentPage === 'sign-to-text' && (
  <SignToTextPage onNavigate={setCurrentPage} />
)}
    </>
  );
}

export default App;
