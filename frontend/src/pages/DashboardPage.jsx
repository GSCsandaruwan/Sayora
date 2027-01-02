import React, { useEffect, useState, useCallback } from 'react';
import {
  Camera,
  Type,
  Mic,
  BookOpen,
  Activity,
  CheckCircle2,
  Flame,
  ArrowRight,
  // [ADDED] Icon for the Retry button
  RefreshCw,
} from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

function formatName(name = 'User') {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function getModeBadgeClass(label = '') {
  const normalized = label.toLowerCase();
  if (normalized.includes('sign to text')) {
    return 'bg-teal-50 text-[#0F766E] border-teal-200';
  }
  if (normalized.includes('text to sign')) {
    return 'bg-blue-50 text-[#1D4ED8] border-blue-200';
  }
  if (normalized.includes('voice to sign')) {
    return 'bg-purple-50 text-[#7E22CE] border-purple-200';
  }
  return 'bg-[#F5F8FA] text-[#142D4E] border-[#E2E8F0]';
}

export default function DashboardPage({
  user = { name: 'User' },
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

  // [CHANGED] Extracted fetchDashboard into useCallback so the Retry button can call it directly
  const fetchDashboard = useCallback(
    async (signal) => {
      if (!userEmail) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');

        const res = await fetch(
          `${API_BASE_URL}/dashboard/${encodeURIComponent(userEmail)}`,
          signal ? { signal } : undefined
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
          setError('Unable to load dashboard data. Please check your connection and try again.');
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [userEmail]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchDashboard(controller.signal);
    return () => controller.abort();
  }, [fetchDashboard]);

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

  const statCards = [
    {
      label: 'Total Translations',
      value: Number(stats.total_translations || 0).toLocaleString(),
      icon: <Activity className="w-5 h-5 text-[#14B8A6]" />,
    },
    {
      label: 'Accuracy Rate',
      value: stats.accuracy_rate,
      icon: <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />,
    },
    {
      label: 'Lessons Completed',
      value: stats.lessons_completed,
      icon: <BookOpen className="w-5 h-5 text-[#0F766E]" />,
    },
    {
      label: 'Current Streak',
      value: stats.current_streak,
      icon: <Flame className="w-5 h-5 text-[#F59E0B]" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
        <h3 className="text-[20px] sm:text-[22px] font-bold text-[#142D4E]">
          Welcome back, {formatName(profile?.name || 'User')}! 👋
        </h3>
        <p className="text-[14px] text-[#64748B] mt-1">
          AI-Powered Sri Lankan Sign Language (SLSL) Communication Platform — bridge the gap instantly.
        </p>
      </div>

      {/* [CHANGED] Added loading skeleton placeholders for the 4-card stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 flex items-center justify-between animate-pulse"
              >
                <div className="space-y-2 w-2/3">
                  <div className="h-3 bg-slate-200 rounded w-3/4" />
                  <div className="h-7 bg-slate-200 rounded w-1/2" />
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-200 shrink-0" />
              </div>
            ))
          : statCards.map((card) => (
              <div
                key={card.label}
                className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 flex items-center justify-between"
              >
                <div>
                  <p className="text-[13px] text-[#64748B]">{card.label}</p>
                  <h4 className="text-2xl font-bold text-[#142D4E] mt-1">
                    {card.value}
                  </h4>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#F5F8FA] flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
              </div>
            ))}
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
                <div className="mb-3">{card.icon}</div>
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
            type="button"
            onClick={() => onNavigate?.('history')}
            className="text-[13px] text-[#0F766E] font-medium flex items-center gap-1 hover:underline cursor-pointer"
          >
            View All
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* [CHANGED] Added skeleton rows for loading state and Retry button for error state */}
        {loading ? (
          <div className="space-y-3 py-2 animate-pulse">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b border-[#E2E8F0] last:border-0"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-5 w-24 bg-slate-200 rounded-full" />
                  <div className="h-4 w-36 bg-slate-200 rounded" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-16 bg-slate-200 rounded" />
                  <div className="h-5 w-24 bg-slate-200 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="py-6 flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <button
              type="button"
              onClick={() => fetchDashboard()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        ) : recentActivities.length === 0 ? (
          <p className="text-sm text-[#64748B] py-4">
            No recent translation activities found.
          </p>
        ) : (
          <div className="divide-y divide-[#E2E8F0]">
            {recentActivities.map((item, index) => {
              const modeLabel = item.sign || item.mode || 'Translation';
              return (
                <div
                  key={item.id ?? index}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 border rounded-full text-[12px] font-medium ${getModeBadgeClass(
                        modeLabel
                      )}`}
                    >
                      {modeLabel}
                    </span>
                    <span className="text-[#1E293B] font-medium">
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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
