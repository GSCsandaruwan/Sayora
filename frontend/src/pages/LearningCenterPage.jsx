import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

const CATEGORIES = [
  'All Lessons',
  'Basic Signs',
  'Daily Communication',
  'Numbers',
  'Greetings',
  'Family & People',
  'Phrases',
];

const LESSONS_DATA = [
  {
    id: 1,
    lessonNumber: 'Lesson 1: Basics & Greetings',
    title: 'Greetings ',
    description:
      'Learn daily essential greetings including Ayubowan, welcome, and good morning.',
    level: 'Beginner',
    duration: '10 mins',
    category: 'Greetings',
    progress: 100,
    image: 'https://via.placeholder.com/320x160?text=Ayubowan+Sign',
  },
  {
    id: 2,
    lessonNumber: 'Lesson 2: Common Questions',
    title: 'Common Questions ',
    description:
      "Ask basic conversational questions like 'How are you?', 'Where?', and 'What?'.",
    level: 'Beginner',
    duration: '12 mins',
    category: 'Basic Signs',
    progress: 40,
    image: 'https://via.placeholder.com/320x160?text=How+Are+You',
  },
  {
    id: 3,
    lessonNumber: 'Lesson 3: Numbers 1-10',
    title: 'Numbers 1-10 ',
    description:
      'Learn numeric counting signs from 1 to 10 with interactive camera practice.',
    level: 'Beginner',
    duration: '15 mins',
    category: 'Numbers',
    progress: 0,
    image: 'https://via.placeholder.com/320x160?text=Numbers+1-10',
  },
  {
    id: 4,
    lessonNumber: 'Lesson 4: Gratitude & Polite Words',
    title: 'Polite Expressions ',
    description:
      'Expressing thank you, please, excuse me, and sorry in Sri Lankan Sign Language.',
    level: 'Beginner',
    duration: '8 mins',
    category: 'Daily Communication',
    progress: 0,
    image: 'https://via.placeholder.com/320x160?text=Thank+You',
  },
  {
    id: 5,
    lessonNumber: 'Lesson 5: Family & Relations',
    title: 'Family & Relatives ',
    description:
      'Learn signs for mother, father, brother, sister, and relatives.',
    level: 'Intermediate',
    duration: '18 mins',
    category: 'Family & People',
    progress: 0,
    image: 'https://via.placeholder.com/320x160?text=Family+Signs',
  },
  {
    id: 6,
    lessonNumber: 'Lesson 6: Everyday Actions',
    title: 'Everyday Verbs ',
    description: 'Common action words used in daily routine conversations.',
    level: 'Intermediate',
    duration: '14 mins',
    category: 'Phrases',
    progress: 0,
    image: 'https://via.placeholder.com/320x160?text=Everyday+Verbs',
  },
];

export default function LearningCenterPage({ user, onLogout, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All Lessons');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLessons = LESSONS_DATA.filter((lesson) => {
    const matchesCategory =
      selectedCategory === 'All Lessons' || lesson.category === selectedCategory;
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FA] font-sans">
      {/* Simple Top Bar */}
      <header className="bg-white border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate && onNavigate('dashboard')}
            className="text-sm font-medium text-[#0F766E] hover:underline cursor-pointer"
          >
            ← Back to Dashboard
          </button>
          <span className="text-[#CBD5E1]">|</span>
          <h2 className="text-base font-semibold text-[#0F172A]">Learning Center</h2>
        </div>

        <button
          onClick={onLogout}
          className="text-xs font-medium text-[#475569] border border-[#E2E8F0] px-3 py-1.5 rounded-[6px] hover:bg-[#F8FAFC] cursor-pointer"
        >
          Logout
        </button>
      </header>

      <main className="p-6 max-w-7xl w-full mx-auto">
        {/* Header Section & Overall Progress */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">Learning Center</h1>
            <p className="text-sm text-[#64748B] mt-1">
              Master Sri Lankan Sign Language (SLSL) with interactive AI-guided lessons
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-[12px] px-5 py-3 shadow-sm min-w-[320px]">
            <p className="text-xs text-[#334155] mb-2">
              Overall Progress: <span className="font-semibold text-[#0F172A]">42% Completed</span> • 12/28 Lessons • Streak: <span className="font-semibold text-[#0F766E]">5 Days</span>
            </p>
            <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div className="h-full bg-[#0F766E] rounded-full" style={{ width: '42%' }} />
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
        {filteredLessons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLessons.map((lesson) => {
              const isCompleted = lesson.progress === 100;
              const isInProgress = lesson.progress > 0 && lesson.progress < 100;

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

                  {/* Lesson Image */}
                  <div className="w-full h-36 bg-[#F1F5F9] rounded-[8px] overflow-hidden mb-3 flex items-center justify-center">
                    <img
                      src={lesson.image}
                      alt={lesson.title}
                      className="w-full h-full object-cover"
                    />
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
                              className="h-full bg-[#0F766E] rounded-full"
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
                      className={`px-3.5 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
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
      </main>
    </div>
  );
}