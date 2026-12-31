import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function LearningCenterPage({ user, onLogout, onNavigate }) {
  return (
    <div className="min-h-screen flex bg-[#F5F8FA] font-sans">
      <Sidebar activePage="learning" onNavigate={onNavigate} onLogout={onLogout} />
      <div className="flex-1 flex flex-col">
        <Header title="Learning Center" user={user} />
        <main className="p-6">
          <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-8 text-center text-[#64748B]">
            Learning Center interface — Coming soon...
          </div>
        </main>
      </div>
    </div>
  );
}
