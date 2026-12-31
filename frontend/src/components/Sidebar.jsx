import React from 'react';
import {
  LayoutDashboard,
  Camera,
  Type,
  Mic,
  BookOpen,
  User,
  Settings,
  LogOut
} from 'lucide-react';

export default function Sidebar({ activePage = 'dashboard', onNavigate, onLogout }) {
  const getLinkClass = (pageName) => {
    const base = 'flex items-center gap-3 px-3 py-2.5 rounded-[8px] transition-colors cursor-pointer';
    if (activePage === pageName) {
      return `${base} bg-[#0F766E] text-white font-medium`;
    }
    return `${base} text-slate-300 hover:bg-white/10`;
  };

  const handleClick = (e, page) => {
    e.preventDefault();
    if (onNavigate) onNavigate(page);
  };

  return (
    <aside className="w-64 bg-[#142D4E] text-white flex flex-col justify-between hidden md:flex min-h-screen shrink-0">
      <div>
        <div className="p-6 border-b border-white/10">
          <h1 className="text-[22px] font-bold tracking-wide">SAYORA</h1>
          <p className="text-[11px] text-slate-400">SLSL Bridge Platform</p>
        </div>

        <nav className="p-4 space-y-6 text-[14px]">
          <div>
            <a href="#dashboard" onClick={(e) => handleClick(e, 'dashboard')} className={getLinkClass('dashboard')}>
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </a>
          </div>

          <div>
            <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Translation
            </p>
            <div className="space-y-1">
              <a href="#sign-to-text" onClick={(e) => handleClick(e, 'sign-to-text')} className={getLinkClass('sign-to-text')}>
                <Camera className="w-4 h-4" /> Sign to Text
              </a>
              <a href="#text-to-sign" onClick={(e) => handleClick(e, 'text-to-sign')} className={getLinkClass('text-to-sign')}>
                <Type className="w-4 h-4" /> Text to Sign
              </a>
              <a href="#voice-to-sign" onClick={(e) => handleClick(e, 'voice-to-sign')} className={getLinkClass('voice-to-sign')}>
                <Mic className="w-4 h-4" /> Voice to Sign
              </a>
            </div>
          </div>

          <div>
            <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Learning
            </p>
            <a href="#learning" onClick={(e) => handleClick(e, 'learning')} className={getLinkClass('learning')}>
              <BookOpen className="w-4 h-4" /> Learning Center
            </a>
          </div>

          <div>
            <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Account
            </p>
            <div className="space-y-1">
              <a href="#profile" onClick={(e) => handleClick(e, 'profile')} className={getLinkClass('profile')}>
                <User className="w-4 h-4" /> My Profile
              </a>
              <a href="#settings" onClick={(e) => handleClick(e, 'settings')} className={getLinkClass('settings')}>
                <Settings className="w-4 h-4" /> Settings
              </a>
            </div>
          </div>
        </nav>
      </div>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 text-[14px] cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>
  );
}