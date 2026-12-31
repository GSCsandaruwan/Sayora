import React from 'react';
import { Bell } from 'lucide-react';

export default function Header({ title = 'Dashboard', user = { name: 'Chathuni' } }) {
  return (
    <header className="h-16 bg-white border-b border-[#E2E8F0] px-6 flex items-center justify-between">
      <div>
        <h2 className="text-[20px] font-semibold text-[#142D4E]">{title}</h2>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-[#64748B] hover:text-[#142D4E] cursor-pointer">
          <Bell className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center text-[13px] font-semibold">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <span className="text-[14px] font-medium text-[#1E293B] hidden sm:inline">
            {user?.name || 'User'}
          </span>
        </div>
      </div>
    </header>
  );
}
