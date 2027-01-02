
import React, { useEffect, useState } from 'react';
import {
  Camera,
  Type,
  Mic,
  BookOpen,
  ArrowRight,
  LayoutDashboard,
  User,
  Settings,
} from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

export default function DashboardPage({
  user = { name: 'User' },
  onLogout,
  onNavigate,
}) {
  const [profile, setProfile] = useState(user);

  const [stats, setStats] = useState({
    total_translations: 0,
    accuracy_rate: '0%',
    lessons_completed: 0,
    current_streak: '0 Days',
  });

  const [recentActivities, setRecentActivities] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const userEmail = user?.email;

  // Load dashboard data from FastAPI + MySQL
  useEffect(() => {
    if (!userEmail) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError('');

        const res = await fetch(
          `${API_BASE_URL}/dashboard/${encodeURIComponent(userEmail)}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`Dashboard API error: ${res.status}`);
        }

        const data = await res.json();

        if (data.user) {
          setProfile(data.user);
        }

        if (data.stats) {
          setStats((prev) => ({
            ...prev,
            ...data.stats,
          }));
        }

        if (Array.isArray(data.recent_translations)) {
          setRecentActivities(data.recent_translations);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Failed to load dashboard data:', err);
          setError('Unable to load dashboard data. Please try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => controller.abort();
  }, [userEmail]);

  // Quick Actions
  const quickActions = [
    {
      title: 'Sign to Text',
      desc: 'Translate live SLSL gestures via camera into English text.',
      btnText: 'Launch Camera',
      icon: <Camera className="w-6 h-6 text-[#14B8A6]" />,
      page: 'sign-to-text',
    },
    {
      title: 'Text to Sign',
      desc: 'Convert typed English words into sign language animation.',
      btnText: 'Translate Text',
      icon: <Type className="w-6 h-6 text-[#14B8A6]" />,
      page: 'text-to-sign',
    },
    {
      title: 'Voice to Sign',
      desc: 'Speak in real-time to generate sign language movements.',
      btnText: 'Open Voice Mode',
      icon: <Mic className="w-6 h-6 text-[#14B8A6]" />,
      page: 'voice-to-sign',
    },
    {
      title: 'Learning Center',
      desc: 'Practice Sri Lankan Sign Language gestures & SLSL dictionary.',
      btnText: 'Start Learning',
      icon: <BookOpen className="w-6 h-6 text-[#14B8A6]" />,
      page: 'learning',
    },
  ];

  return (
    <div className="min-h-screen flex bg-[#F5F8FA] font-sans">

      {/* Common Sidebar */}
      <aside className="w-64 bg-[#142D4E] text-white flex flex-col justify-between hidden md:flex">

        <div>
          {/* Sidebar Logo */}
          <div className="p-6 border-b border-white/10">
            <h1 className="text-[22px] font-bold tracking-wide">
              SAYORA
            </h1>
            <p className="text-[11px] text-slate-400">
              SLSL Bridge Platform
            </p>
          </div>

          {/* Sidebar Navigation */}
          <nav className="p-4 space-y-6 text-[14px]">

            {/* Dashboard */}
            <div>
              <button
                onClick={() => onNavigate?.('dashboard')}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] bg-[#0F766E] text-white font-medium cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
            </div>

            {/* Translation */}
            <div>
              <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Translation
              </p>

              <div className="space-y-1">
                <button
                  onClick={() => onNavigate?.('sign-to-text')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  Sign to Text
                </button>

                <button
                  onClick={() => onNavigate?.('text-to-sign')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <Type className="w-4 h-4" />
                  Text to Sign
                </button>

                <button
                  onClick={() => onNavigate?.('voice-to-sign')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <Mic className="w-4 h-4" />
                  Voice to Sign
                </button>
              </div>
            </div>

            {/* Learning */}
            <div>
              <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Learning
              </p>

              <button
                onClick={() => onNavigate?.('learning')}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Learning Center
              </button>
            </div>

            {/* Account */}
            <div>
              <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Account
              </p>

              <div className="space-y-1">
                <button
                  onClick={() => onNavigate?.('profile')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  My Profile
                </button>

                <button
                  onClick={() => onNavigate?.('settings')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-slate-300 hover:bg-white/10 cursor-pointer"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
            </div>

          </nav>
        </div>

        {/* Sidebar Logout */}
        {onLogout && (
          <div className="p-4 border-t border-white/10">
            <button
              onClick={onLogout}
              className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-white/10 rounded-lg"
            >
              Logout
            </button>
          </div>
        )}

      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 min-w-0 p-4 sm:p-6">

        <div className="space-y-6">

          {/* Welcome Card */}
          <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div>
                <h3 className="text-[22px] font-bold text-[#142D4E]">
                  Welcome back, {profile?.name || 'User'}! 👋
                </h3>

                <p className="text-[14px] text-[#64748B] mt-1">
                  AI-Powered Sri Lankan Sign Language (SLSL)
                  Communication Platform — bridge the gap instantly.
                </p>
              </div>

              <span className="text-[14px] font-medium text-[#1E293B]">
                {profile?.name || 'User'}
              </span>

            </div>

            <div className="inline-block mt-3 px-3 py-1 bg-[#F5F8FA] border border-[#E2E8F0] rounded-full text-[12px] font-medium text-[#1E293B]">
              Total Translations: {Number(stats.total_translations || 0).toLocaleString()}
              {' • '}
              Accuracy Rate: {stats.accuracy_rate}
            </div>

          </div>

          {/* Additional Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
              <p className="text-[13px] text-[#64748B]">
                Lessons Completed
              </p>
              <h4 className="text-2xl font-bold text-[#142D4E] mt-2">
                {stats.lessons_completed}
              </h4>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
              <p className="text-[13px] text-[#64748B]">
                Current Streak
              </p>
              <h4 className="text-2xl font-bold text-[#142D4E] mt-2">
                {stats.current_streak}
              </h4>
            </div>

          </div>

          {/* Quick Actions */}
          <div>
            <h4 className="text-[16px] font-semibold text-[#142D4E] mb-3">
              Quick Actions
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

              {quickActions.map((card) => (
                <div
                  key={card.page}
                  className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-3">
                      {card.icon}
                    </div>

                    <h5 className="text-[16px] font-semibold text-[#1E293B]">
                      {card.title}
                    </h5>

                    <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigate?.(card.page)}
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

              <h4 className="text-[16px] font-semibold text-[#142D4E]">
                Recent Translation Activities
              </h4>

              <button
                onClick={() => onNavigate?.('history')}
                className="text-[13px] text-[#0F766E] font-medium flex items-center gap-1 hover:underline cursor-pointer"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>

            {loading ? (
              <p className="text-sm text-[#64748B] py-4">
                Loading dashboard data...
              </p>
            ) : error ? (
              <p className="text-sm text-red-600 py-4">
                {error}
              </p>
            ) : recentActivities.length === 0 ? (
              <p className="text-sm text-[#64748B] py-4">
                No recent translation activities found.
              </p>
            ) : (

              <div className="divide-y divide-[#E2E8F0]">

                {recentActivities.map((item, index) => (
                  <div
                    key={item.id ?? index}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]"
                  >

                    <div className="flex items-center gap-3">
                      <span className="font-medium text-[#142D4E]">
                        {item.sign || item.mode || 'Translation'}
                      </span>

                      <span className="text-[#1E293B]">
                        {item.text || item.translation || 'Translation activity'}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">

                      <span className="text-[12px] text-[#64748B]">
                        {item.time || item.created_at || 'Recently'}
                      </span>

                      <span className="px-2.5 py-0.5 bg-green-50 text-[#16A34A] border border-green-200 rounded-full text-[12px] font-medium">
                        {item.confidence != null
                          ? `${item.confidence}% Confirmed`
                          : item.status || 'Completed'}
                      </span>

                    </div>

                  </div>
                ))}

              </div>

            )}

          </div>

        </div>

      </main>

    </div>
  );
}
