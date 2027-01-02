import React, { useEffect, useState } from 'react';
import {
  Camera,
  Type,
  Mic,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Convert/remove any Singlish words coming from backend into English-only text
const SINGLISH_MAP = {
  ayubowan: 'Hello / Welcome',
  stuthi: 'Thank you',
  sthuthi: 'Thank you',
  istuthi: 'Thank you',
  kohomada: 'How are you?',
};

function getEnglishText(item) {
  const rawText = (item.text || item.translation || '').trim();
  const rawSign = (item.sign || '').trim();

  if (rawText) {
    return rawText;
  }

  const mapped = SINGLISH_MAP[rawSign.toLowerCase()];
  if (mapped) {
    return mapped;
  }

  return rawSign || 'Translation activity';
}

function getEnglishLabel(item) {
  const rawSign = (item.sign || '').trim();
  if (!rawSign) {
    return item.mode || 'Translation';
  }

  if (SINGLISH_MAP[rawSign.toLowerCase()]) {
    return item.mode || 'SLSL Gesture';
  }

  return rawSign;
}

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
      onClick: () => onNavigate && onNavigate('learning'), // Learning Center link
    },
  ];

  const fallbackActivities = [
    { mode: 'Sign to Text', text: 'Hello → Greeting Sign', time: 'Today, 10:14 AM', status: '98% Confirmed' },
    { mode: 'Text to Sign', text: 'How are you? → SLSL Animation', time: 'Yesterday, 4:32 PM', status: 'Completed' },
    { mode: 'Voice to Sign', text: 'Thank you → SLSL Animation', time: 'Yesterday, 2:15 PM', status: 'Completed' },
  ];

  const activitiesToShow = recentActivities.length > 0 ? recentActivities : fallbackActivities;

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[22px] font-bold text-[#142D4E]">
              Welcome back, {profile?.name || user?.name || 'User'}! 👋
            </h3>

            <p className="text-[14px] text-[#64748B] mt-1">
              AI-Powered Sri Lankan Sign Language (SLSL)
              Communication Platform — bridge the gap instantly.
            </p>
          </div>
        </div>

        <div className="inline-block mt-3 px-3 py-1 bg-[#F5F8FA] border border-[#E2E8F0] rounded-full text-[12px] font-medium text-[#1E293B]">
          Total Translations: {Number(stats.total_translations || 0).toLocaleString()}
          {' • '}
          Accuracy Rate: {stats.accuracy_rate}
          {' • '}
          Legacy Reference: 1,428 • 98.4%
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
                onClick={() => (card.onClick ? card.onClick() : onNavigate?.(card.page))}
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
        ) : activitiesToShow.length === 0 ? (
          <p className="text-sm text-[#64748B] py-4">
            No recent translation activities found.
          </p>
        ) : (
          <div className="divide-y divide-[#E2E8F0]">
            {activitiesToShow.map((item, index) => (
              <div
                key={item.id ?? index}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium text-[#142D4E]">
                    {getEnglishLabel(item)}
                  </span>

                  <span className="text-[#1E293B]">
                    {getEnglishText(item)}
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
  );
}
