import React from 'react';
import {
  LayoutDashboard,
  Camera,
  Type,
  Mic,
  BookOpen,
  User,
  Settings,
  LogOut,
  X,
  // [ADDED] History icon for the Translation History navigation link
  History,
} from 'lucide-react';

export default function Sidebar({
  activePage = 'dashboard',
  onNavigate,
  onLogout,
  isOpen = false,
  onClose,
}) {
  const navItemClass = (pageKey) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-[8px] transition cursor-pointer ${
      activePage === pageKey
        ? 'bg-[#0F766E] text-white font-medium'
        : 'text-slate-300 hover:bg-white/10'
    }`;

  return (
    <>
      {/* Dark overlay backdrop behind the drawer on mobile when open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Responsive drawer: fixed slide-in below lg (mobile/tablet), sticky visible at lg+ (desktop) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#142D4E] text-white flex flex-col justify-between h-screen transform transition-transform duration-300 ease-in-out shrink-0 lg:sticky lg:top-0 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Scrollable navigation area */}
        <div className="overflow-y-auto">
          {/* Logo */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div>
              <h1 className="text-[22px] font-bold tracking-wide">SAYORA</h1>
              {/* [CHANGED] Updated SLSL to ASL */}
              <p className="text-[11px] text-slate-400">ASL Bridge Platform</p>
            </div>
            {/* Close button visible only on mobile/tablet (below lg) */}
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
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
                {/* [ADDED] Translation History navigation button */}
                <button
                  onClick={() => onNavigate && onNavigate('history')}
                  className={`w-full ${navItemClass('history')}`}
                >
                  <History className="w-4 h-4" /> History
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
    </>
  );
}
