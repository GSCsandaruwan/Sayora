import React, { useState, useRef, useEffect } from 'react';
// [CHANGED] Added Menu icon for mobile sidebar toggle
import { Bell, CheckCircle2, Info, Menu } from 'lucide-react';

// [CHANGED] Added onMenuClick prop to open the sidebar on mobile
export default function Header({ title = 'Dashboard', user, onNavigate, onMenuClick }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  // [CHANGED] Converted comment to English
  // Sample notifications (can be loaded from backend later)
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Welcome to SAYORA!',
      desc: 'Your account is ready for SLSL translation.',
      time: 'Just now',
      read: false,
      type: 'success',
    },
    {
      id: 2,
      title: 'Profile Setup',
      desc: 'Update your phone number and bio in My Profile.',
      time: '10m ago',
      read: false,
      type: 'info',
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // [CHANGED] Converted comment to English
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleProfileClick = () => {
    if (onNavigate) {
      onNavigate('profile');
    }
  };

  const displayName = user?.name || 'User';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header
      style={{ backgroundColor: '#FFFFFF' }}
      // [CHANGED] Adjusted horizontal padding for mobile (px-4 md:px-6)
      className="h-[68px] bg-white border-b border-[#E2E8F0] px-4 md:px-6 flex items-center justify-between sticky top-0 z-30"
    >
      {/* [CHANGED] Wrapped menu button and title in a flex container */}
      <div className="flex items-center gap-3 min-w-0">
        {/* [ADDED] Hamburger menu button (visible only on mobile/tablet below lg) */}
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-[#64748B] hover:text-[#142D4E] hover:bg-[#F5F8FA] rounded-lg transition cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* [CHANGED] Slightly smaller font size on mobile (text-[18px] md:text-[20px]) and truncate if long */}
        <h2 className="text-[18px] md:text-[20px] font-semibold text-[#142D4E] truncate">{title}</h2>
      </div>

      {/* Right Side: Notifications + Profile */}
      {/* [CHANGED] Adjusted gap for mobile (gap-2 sm:gap-4) */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Notification Bell & Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setShowNotifications((prev) => !prev)}
            className="relative p-2 text-[#64748B] hover:text-[#142D4E] hover:bg-[#F5F8FA] rounded-full transition cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#DC2626] rounded-full" />
            )}
          </button>

          {showNotifications && (
            <div
              style={{ backgroundColor: '#FFFFFF' }}
              // [CHANGED] Responsive width so dropdown fits on small phone screens without overflowing
              className="absolute right-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 bg-white border border-[#E2E8F0] rounded-[12px] shadow-lg overflow-hidden z-50"
            >
              <div
                style={{ backgroundColor: '#FFFFFF' }}
                className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between"
              >
                <h3 className="text-[14px] font-semibold text-[#142D4E]">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="text-[12px] text-[#0F766E] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-[#E2E8F0]">
                {notifications.length === 0 ? (
                  <p className="p-4 text-[13px] text-[#64748B] text-center">
                    No notifications yet.
                  </p>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      style={{ backgroundColor: item.read ? '#FFFFFF' : '#F5F8FA' }}
                      className={`px-4 py-3 flex items-start gap-3 transition ${
                        item.read ? 'bg-white' : 'bg-[#F5F8FA]'
                      }`}
                    >
                      {item.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0" />
                      ) : (
                        <Info className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-[#1E293B]">{item.title}</p>
                        <p className="text-[12px] text-[#64748B] mt-0.5">{item.desc}</p>
                        <p className="text-[11px] text-[#94A3B8] mt-1">{item.time}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Button */}
        <button
          type="button"
          onClick={handleProfileClick}
          className="flex items-center gap-2.5 px-2 py-1.5 rounded-full hover:bg-[#F5F8FA] transition cursor-pointer"
          title="Go to My Profile"
        >
          <div className="w-8 h-8 rounded-full bg-[#142D4E] text-white text-[13px] font-semibold flex items-center justify-center shrink-0">
            {initial}
          </div>
          <span className="text-[14px] font-medium text-[#1E293B] hidden sm:inline">
            {displayName}
          </span>
        </button>
      </div>
    </header>
  );
}
