import React from 'react';
import { Camera, Type, Mic, BookOpen, ArrowRight } from 'lucide-react';

<<<<<<< Updated upstream
export default function DashboardPage({ user = { name: 'Chathuni' }, onLogout, onNavigate}) {
=======
export default function DashboardPage({ user = { name: 'Chathuni' }, onLogout, onNavigate }) {
>>>>>>> Stashed changes
  const quickActions = [
    {
      title: 'Sign to Text',
      desc: 'Translate live SLSL gestures via camera into English text.',
      btnText: 'Launch Camera',
      icon: <Camera className="w-6 h-6 text-[#14B8A6]" />,
      page: 'sign-to-text'
    },
    {
      title: 'Text to Sign',
      desc: 'Convert typed English words into sign language animation.',
      btnText: 'Translate Text',
      icon: <Type className="w-6 h-6 text-[#14B8A6]" />,
      page: 'text-to-sign'
    },
    {
      title: 'Voice to Sign',
      desc: 'Speak in real-time to generate sign language movements.',
      btnText: 'Open Voice Mode',
      icon: <Mic className="w-6 h-6 text-[#14B8A6]" />,
      page: 'voice-to-sign'
    },
    {
      title: 'Learning Center',
      desc: 'Practice Sri Lankan Sign Language gestures & SLSL dictionary.',
      btnText: 'Start Learning',
      icon: <BookOpen className="w-6 h-6 text-[#14B8A6]" />,
<<<<<<< Updated upstream
      page: 'learning',
      onClick: () => onNavigate && onNavigate('learning') // Learning Center link
=======
      page: 'learning'
>>>>>>> Stashed changes
    }
  ];

  const recentActivities = [
    { mode: 'Sign to Text', text: 'Hello → Greeting Sign', time: 'Today, 10:14 AM', status: '98% Confirmed' },
    { mode: 'Text to Sign', text: 'How are you? → SLSL Animation', time: 'Yesterday, 4:32 PM', status: 'Completed' },
    { mode: 'Voice to Sign', text: 'Thank you → SLSL Animation', time: 'Yesterday, 2:15 PM', status: 'Completed' }
  ];

  return (
<<<<<<< Updated upstream
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
        <h3 className="text-[22px] font-bold text-[#142D4E]">
          Welcome back, {user.name}! 👋
        </h3>
        <p className="text-[14px] text-[#64748B] mt-1">
          AI-Powered Sri Lankan Sign Language (SLSL) Communication Platform — bridge the gap instantly.
        </p>
        <div className="inline-block mt-3 px-3 py-1 bg-[#F5F8FA] border border-[#E2E8F0] rounded-full text-[12px] font-medium text-[#1E293B]">
          Total Translations: 1,428 • Accuracy Rate: 98.4%
=======
    <div className="min-h-screen flex bg-[#F5F8FA] font-sans">
      {/* Common Sidebar */}
      <aside className="w-64 bg-[#142D4E] text-white flex flex-col justify-between hidden md:flex">
        <div>
          <div className="p-6 border-b border-white/10">
            <h1 className="text-[22px] font-bold tracking-wide">SAYORA</h1>
            <p className="text-[11px] text-slate-400">SLSL Bridge Platform</p>
          </div>

          <nav className="p-4 space-y-6 text-[14px]">
            <div>
              <button
                onClick={() => onNavigate && onNavigate('dashboard')}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] bg-[#0F766E] text-white font-medium cursor-pointer"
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
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <Camera className="w-4 h-4" /> Sign to Text
                </button>
                <button
                  onClick={() => onNavigate && onNavigate('text-to-sign')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <Type className="w-4 h-4" /> Text to Sign
                </button>
                <button
                  onClick={() => onNavigate && onNavigate('voice-to-sign')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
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
                className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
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
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <User className="w-4 h-4" /> My Profile
                </button>
                <button
                  onClick={() => onNavigate && onNavigate('settings')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <Settings className="w-4 h-4" /> Settings
                </button>
              </div>
            </div>
          </nav>
>>>>>>> Stashed changes
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h4 className="text-[16px] font-semibold text-[#142D4E] mb-3">Quick Actions</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((card, idx) => (
            <div key={idx} className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 flex flex-col justify-between">
              <div>
                <div className="mb-3">{card.icon}</div>
                <h5 className="text-[16px] font-semibold text-[#1E293B]">{card.title}</h5>
                <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">{card.desc}</p>
              </div>
<<<<<<< Updated upstream
              <button
                onClick={() => onNavigate && onNavigate(card.page)}
                className="mt-4 w-full h-[40px] bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] transition cursor-pointer"
              >
                {card.btnText}
=======
              <span className="text-[14px] font-medium text-[#1E293B] hidden sm:inline">
                {user.name}
              </span>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="p-6 space-y-6">
          {/* Welcome Card */}
          <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
            <h3 className="text-[22px] font-bold text-[#142D4E]">
              Welcome back, {user.name}! 👋
            </h3>
            <p className="text-[14px] text-[#64748B] mt-1">
              AI-Powered Sri Lankan Sign Language (SLSL) Communication Platform — bridge the gap instantly.
            </p>
            <div className="inline-block mt-3 px-3 py-1 bg-[#F5F8FA] border border-[#E2E8F0] rounded-full text-[12px] font-medium text-[#1E293B]">
              Total Translations: 1,428 • Accuracy Rate: 98.4%
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h4 className="text-[16px] font-semibold text-[#142D4E] mb-3">Quick Actions</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((card, idx) => (
                <div key={idx} className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 flex flex-col justify-between">
                  <div>
                    <div className="mb-3">{card.icon}</div>
                    <h5 className="text-[16px] font-semibold text-[#1E293B]">{card.title}</h5>
                    <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">{card.desc}</p>
                  </div>
                  <button
                    onClick={() => onNavigate && onNavigate(card.page)}
                    className="mt-4 w-full h-[40px] bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] transition cursor-pointer"
                  >
                    {card.btnText}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-[16px] font-semibold text-[#142D4E]">Recent Translation Activities</h4>
              <button className="text-[13px] text-[#0F766E] font-medium flex items-center gap-1 hover:underline">
                View All <ArrowRight className="w-3.5 h-3.5" />
>>>>>>> Stashed changes
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-[16px] font-semibold text-[#142D4E]">Recent Translation Activities</h4>
          <button className="text-[13px] text-[#0F766E] font-medium flex items-center gap-1 hover:underline cursor-pointer">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="divide-y divide-[#E2E8F0]">
          {recentActivities.map((item, idx) => (
            <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]">
              <div className="flex items-center gap-3">
                <span className="font-medium text-[#142D4E] w-28">{item.mode}</span>
                <span className="text-[#1E293B]">{item.text}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[12px] text-[#64748B]">{item.time}</span>
                <span className="px-2.5 py-0.5 bg-green-50 text-[#16A34A] border border-green-200 rounded-full text-[12px] font-medium">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}