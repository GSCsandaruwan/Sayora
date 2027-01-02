import React, { useState, useEffect } from 'react';
import { Search, Filter, X, Play, CheckCircle } from 'lucide-react';

const API_URL = 'http://127.0.0.1:8001/api/learning';

const CATEGORIES = [
  'All Lessons',
  'Basic Signs',
  'Daily Communication',
  'Numbers',
  'Greetings',
  'Family & People',
  'Phrases',
];

export default function LearningCenterPage({ user = { name: 'Chathuni' }, onLogout, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All Lessons');
  const [searchQuery, setSearchQuery] = useState('');
  const [lessons, setLessons] = useState([]);
  const [metrics, setMetrics] = useState({
    overall_progress: 0,
    completed_lessons: 0,
    total_lessons: 0,
    streak_days: 0,
  });
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);

  const userId = (user?.name || 'chathuni').toLowerCase();

  const fetchLearningData = async () => {
    try {
      const [lessonsRes, metricsRes] = await Promise.all([
        fetch(`${API_URL}/lessons?user_id=${encodeURIComponent(userId)}`),
        fetch(`${API_URL}/metrics/${encodeURIComponent(userId)}`),
      ]);

      if (lessonsRes.ok) {
        const lessonsData = await lessonsRes.json();
        setLessons(lessonsData.lessons || []);
      }

      if (metricsRes.ok) {
        const metricsData = await metricsRes.json();
        setMetrics(metricsData);
      }
    } catch (error) {
      console.error('Error fetching learning data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLearningData();
  }, [userId]);

  const updateProgress = async (lessonId, nextProgress) => {
    setUpdatingId(lessonId);
    try {
      const response = await fetch(`${API_URL}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          lesson_id: lessonId,
          progress: nextProgress,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setLessons((prev) =>
          prev.map((item) =>
            item.id === lessonId ? { ...item, progress: data.progress } : item
          )
        );
        if (activeLesson && activeLesson.id === lessonId) {
          setActiveLesson((prev) => ({ ...prev, progress: data.progress }));
        }
        if (data.metrics) {
          setMetrics(data.metrics);
        }
      }
    } catch (error) {
      console.error('Error updating lesson progress:', error);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleOpenLesson = (lesson) => {
    setActiveLesson(lesson);
    if (lesson.progress === 0) {
      updateProgress(lesson.id, 40);
    }
  };

  const filteredLessons = lessons.filter((lesson) => {
    const matchesCategory =
      selectedCategory === 'All Lessons' || lesson.category === selectedCategory;
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="p-6 max-w-7xl w-full mx-auto">
      {/* Header Section & Overall Progress */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Learning Center</h1>
          <p className="text-sm text-[#64748B] mt-1">
            Master English-to-Sign Language with interactive video lessons
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-[12px] px-5 py-3 shadow-sm min-w-[320px]">
          <p className="text-xs text-[#334155] mb-2">
            Overall Progress:{' '}
            <span className="font-semibold text-[#0F172A]">
              {metrics.overall_progress}% Completed
            </span>{' '}
            • {metrics.completed_lessons}/{metrics.total_lessons} Lessons • Streak:{' '}
            <span className="font-semibold text-[#0F766E]">
              {metrics.streak_days} Days
            </span>
          </p>
          <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0F766E] rounded-full transition-all duration-300"
              style={{ width: `${metrics.overall_progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#0F766E] text-white border-[#0F766E]'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#0F766E]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex items-center bg-white border border-[#CBD5E1] rounded-[8px] px-3 py-1.5 gap-2">
          <Search size={16} className="text-[#64748B]" />
          <input
            type="text"
            placeholder="Search lessons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="outline-none text-sm text-[#0F172A] w-44"
          />
          <button className="text-[#475569] hover:text-[#0F766E] cursor-pointer">
            <Filter size={16} />
          </button>
        </div>
      </div>

      {/* Lessons 3-Column Grid */}
      {loading ? (
        <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-10 text-center text-[#64748B]">
          Loading lessons from server...
        </div>
      ) : filteredLessons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLessons.map((lesson) => {
            const isCompleted = lesson.progress === 100;
            const isInProgress = lesson.progress > 0 && lesson.progress < 100;
            const isUpdating = updatingId === lesson.id;

            return (
              <div
                key={lesson.id}
                className="bg-white border border-[#E2E8F0] rounded-[12px] p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Card Top Row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-[#334155] truncate">
                    {lesson.lessonNumber}
                  </span>
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-md whitespace-nowrap ${
                      lesson.level === 'Beginner'
                        ? 'bg-[#CCFBF1] text-[#0F766E]'
                        : 'bg-[#FEF3C7] text-[#B45309]'
                    }`}
                  >
                    {lesson.level} • {lesson.duration}
                  </span>
                </div>

                {/* Lesson Thumbnail with Play Overlay */}
                <div
                  onClick={() => handleOpenLesson(lesson)}
                  className="relative w-full h-36 bg-[#F1F5F9] rounded-[8px] overflow-hidden mb-3 flex items-center justify-center cursor-pointer group"
                >
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow">
                      <Play size={18} className="text-[#0F766E] ml-0.5" fill="currentColor" />
                    </div>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="mb-4">
                  <h3 className="text-base font-semibold text-[#0F172A] mb-1">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {lesson.description}
                  </p>
                </div>

                {/* Footer: Progress & Action Button */}
                <div className="flex items-center justify-between gap-3 mt-auto pt-2 border-t border-[#F1F5F9]">
                  <div className="flex-1">
                    {isCompleted && (
                      <span className="text-xs font-semibold text-[#0F766E] bg-[#ECFDF5] px-2.5 py-1 rounded-md">
                        100% Completed
                      </span>
                    )}
                    {isInProgress && (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#0F766E] rounded-full transition-all duration-300"
                            style={{ width: `${lesson.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-[#475569]">
                          {lesson.progress}%
                        </span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleOpenLesson(lesson)}
                    disabled={isUpdating}
                    className={`px-3.5 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap cursor-pointer transition-colors disabled:opacity-60 ${
                      isCompleted
                        ? 'bg-white text-[#0F766E] border border-[#0F766E] hover:bg-[#F0FDFA]'
                        : 'bg-[#0F766E] text-white hover:bg-[#0D9488]'
                    }`}
                  >
                    {isCompleted
                      ? 'Review Lesson'
                      : isInProgress
                      ? 'Continue Lesson'
                      : 'Start Lesson'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-10 text-center text-[#64748B]">
          No lessons found matching your search.
        </div>
      )}

      {/* YouTube Video Lesson Modal */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[16px] max-w-3xl w-full overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs font-medium text-[#0F766E]">
                  {activeLesson.lessonNumber}
                </p>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  {activeLesson.title}
                </h2>
              </div>
              <button
                onClick={() => setActiveLesson(null)}
                className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Embedded YouTube Video */}
            <div className="w-full aspect-video bg-black">
              {activeLesson.videoUrl ? (
                <iframe
                  className="w-full h-full"
                  src={activeLesson.videoUrl}
                  title={activeLesson.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-sm">
                  No video available for this lesson yet.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs text-[#475569] flex-1">
                {activeLesson.description}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setActiveLesson(null)}
                  className="px-4 py-2 rounded-[8px] text-xs font-medium border border-[#CBD5E1] text-[#334155] hover:bg-white cursor-pointer"
                >
                  Close
                </button>
                {activeLesson.progress < 100 ? (
                  <button
                    onClick={() => updateProgress(activeLesson.id, 100)}
                    disabled={updatingId === activeLesson.id}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-xs font-medium bg-[#0F766E] text-white hover:bg-[#0D9488] cursor-pointer disabled:opacity-60"
                  >
                    <CheckCircle size={15} />
                    {updatingId === activeLesson.id ? 'Saving...' : 'Mark as Completed'}
                  </button>
                ) : (
                  <span className="flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-xs font-semibold bg-[#ECFDF5] text-[#0F766E]">
                    <CheckCircle size={15} />
                    Completed
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}