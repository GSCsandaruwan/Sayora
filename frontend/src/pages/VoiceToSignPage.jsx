<<<<<<< Updated upstream
﻿import React from 'react';

export default function VoiceToSignPage() {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-8 text-center text-[#64748B]">
      Voice to Sign interface — Coming soon...
=======
﻿import React, { useState } from 'react';
import {
  LayoutDashboard,
  Camera,
  Type,
  Mic,
  Square,
  Sparkles,
  RotateCcw,
  BookOpen,
  User,
  Settings,
  LogOut,
  Bell
} from 'lucide-react';

export default function VoiceToSignPage({ user = { name: 'Chathuni' }, onLogout, onNavigate }) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [signOutput, setSignOutput] = useState('No sign animation loaded yet.');

  const handleToggleRecord = () => {
    setIsRecording((prev) => !prev);
  };

  const handleConvert = () => {
    const trimmed = transcript.trim();
    if (!trimmed) {
      setSignOutput('Please enter or record a sentence first.');
      return;
    }
    // TODO: Connect Speech-to-Text / SLSL animation API here
    setSignOutput(`Ready to animate: "${trimmed}"`);
  };

  const handleReset = () => {
    setIsRecording(false);
    setTranscript('');
    setSignOutput('No sign animation loaded yet.');
  };

  const handleNav = (e, page) => {
    e.preventDefault();
    onNavigate?.(page);
  };

  const userName = user?.name || 'Chathuni';

  return (
    <div className="min-h-screen flex bg-[#F5F8FA] font-sans">
      {/* Common Sidebar (matches DashboardPage) */}
      <aside className="w-64 bg-[#142D4E] text-white flex flex-col justify-between hidden md:flex">
        <div>
          <div className="p-6 border-b border-white/10">
            <h1 className="text-[22px] font-bold tracking-wide">SAYORA</h1>
            <p className="text-[11px] text-slate-400">SLSL Bridge Platform</p>
          </div>

          <nav className="p-4 space-y-6 text-[14px]">
            <div>
              <a
                href="#dashboard"
                onClick={(e) => handleNav(e, 'dashboard')}
                className="flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-slate-300 hover:bg-white/10"
              >
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </a>
            </div>

            <div>
              <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Translation
              </p>
              <div className="space-y-1">
                <a
                  href="#sign-to-text"
                  onClick={(e) => handleNav(e, 'sign-to-text')}
                  className="flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10"
                >
                  <Camera className="w-4 h-4" /> Sign to Text
                </a>
                <a
                  href="#text-to-sign"
                  onClick={(e) => handleNav(e, 'text-to-sign')}
                  className="flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10"
                >
                  <Type className="w-4 h-4" /> Text to Sign
                </a>
                <a
                  href="#voice-to-sign"
                  onClick={(e) => handleNav(e, 'voice-to-sign')}
                  className="flex items-center gap-3 px-3 py-2 rounded-[8px] bg-[#0F766E] text-white font-medium"
                >
                  <Mic className="w-4 h-4" /> Voice to Sign
                </a>
              </div>
            </div>

            <div>
              <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Learning
              </p>
              <a
                href="#learning"
                onClick={(e) => handleNav(e, 'learning')}
                className="flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10"
              >
                <BookOpen className="w-4 h-4" /> Learning Center
              </a>
            </div>

            <div>
              <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Account
              </p>
              <div className="space-y-1">
                <a
                  href="#profile"
                  onClick={(e) => handleNav(e, 'profile')}
                  className="flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10"
                >
                  <User className="w-4 h-4" /> My Profile
                </a>
                <a
                  href="#settings"
                  onClick={(e) => handleNav(e, 'settings')}
                  className="flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10"
                >
                  <Settings className="w-4 h-4" /> Settings
                </a>
              </div>
            </div>
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 text-[14px] cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header (matches DashboardPage) */}
        <header className="h-16 bg-white border-b border-[#E2E8F0] px-6 flex items-center justify-between">
          <div>
            <h2 className="text-[20px] font-semibold text-[#142D4E]">Voice to Sign</h2>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" className="p-2 text-[#64748B] hover:text-[#142D4E]">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center text-[13px] font-semibold">
                {userName[0]}
              </div>
              <span className="text-[14px] font-medium text-[#1E293B] hidden sm:inline">
                {userName}
              </span>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="p-6 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
            <h3 className="text-[20px] font-bold text-[#142D4E]">Voice to Sign</h3>
            <p className="text-[14px] text-[#64748B] mt-1">
              Capture voice input and generate Sri Lankan Sign Language (SLSL) output.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Voice Input Section */}
            <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-[16px] font-semibold text-[#142D4E]">Voice Input</h4>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[13px] text-[#64748B] hover:text-[#142D4E] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>

              <textarea
                rows={5}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Transcript or test sentence..."
                className="w-full p-3 bg-[#F5F8FA] border border-[#E2E8F0] rounded-[8px] text-[14px] text-[#1E293B] focus:outline-none focus:border-[#0F766E]"
              />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleToggleRecord}
                  className={`flex-1 h-[40px] rounded-[8px] text-[14px] font-medium text-white flex items-center justify-center gap-2 cursor-pointer ${
                    isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-[#0F766E] hover:bg-[#0d655e]'
                  }`}
                >
                  {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {isRecording ? 'Stop' : 'Record'}
                </button>

                <button
                  type="button"
                  onClick={handleConvert}
                  className="h-[40px] px-4 bg-[#142D4E] hover:bg-[#0f223b] text-white text-[14px] font-medium rounded-[8px] flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#14B8A6]" /> Convert
                </button>
              </div>
            </div>

            {/* Sign Output Section */}
            <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 flex flex-col justify-between">
              <h4 className="text-[16px] font-semibold text-[#142D4E] mb-3">SLSL Output</h4>
              <div className="flex-1 min-h-[180px] bg-[#142D4E] text-white rounded-[12px] p-6 flex items-center justify-center text-center">
                <p className="text-[14px] text-slate-200">{signOutput}</p>
              </div>
            </div>
          </div>
        </main>
      </div>
>>>>>>> Stashed changes
    </div>
  );
}
