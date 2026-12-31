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
  const navItemClass = (pageKey) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-[8px] transition cursor-pointer ${
      activePage === pageKey
        ? 'bg-[#0F766E] text-white font-medium'
        : 'text-slate-300 hover:bg-white/10'
    }`;

  return (
    <aside className="w-64 bg-[#142D4E] text-white flex flex-col justify-between hidden md:flex h-screen sticky top-0 shrink-0">
      <div>
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <h1 className="text-[22px] font-bold tracking-wide">SAYORA</h1>
          <p className="text-[11px] text-slate-400">SLSL Bridge Platform</p>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-6 text-[14px]">
          <div>
            <button
              onClick={() => onNavigate && onNavigate('dashboard')}
              className={`w-full ${navItemClass('dashboard')}`}
            >
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>
          </div>

          <div>
            <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Translation
            </p>
            <div className="space-y-1">
              <button
                onClick={() => onNavigate && onNavigate('sign-to-text')}
                className={`w-full ${navItemClass('sign-to-text')}`}
              >
                <Camera className="w-4 h-4" /> Sign to Text
              </button>
              <button
                onClick={() => onNavigate && onNavigate('text-to-sign')}
                className={`w-full ${navItemClass('text-to-sign')}`}
              >
                <Type className="w-4 h-4" /> Text to Sign
              </button>
              <button
                onClick={() => onNavigate && onNavigate('voice-to-sign')}
                className={`w-full ${navItemClass('voice-to-sign')}`}
              >
                <Mic className="w-4 h-4" /> Voice to Sign
              </button>
            </div>
          </div>

          <div>
            <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Learning
            </p>
            <button
              onClick={() => onNavigate && onNavigate('learning')}
              className={`w-full ${navItemClass('learning')}`}
            >
              <BookOpen className="w-4 h-4" /> Learning Center
            </button>
          </div>

          <div>
            <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Account
            </p>
            <div className="space-y-1">
              <button
                onClick={() => onNavigate && onNavigate('profile')}
                className={`w-full ${navItemClass('profile')}`}
              >
                <User className="w-4 h-4" /> My Profile
              </button>
              <button
                onClick={() => onNavigate && onNavigate('settings')}
                className={`w-full ${navItemClass('settings')}`}
              >
                <Settings className="w-4 h-4" /> Settings
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Logout Button */}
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
