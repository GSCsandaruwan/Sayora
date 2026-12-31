import React, { useState } from "react";
import { Search, Filter } from "lucide-react";
import { lessonsData, categories } from "../data/lessonsData";
import LessonCard from "../components/LessonCard";
import "./LearningCenter.css";

const LearningCenter = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Lessons");
  const [searchQuery, setSearchQuery] = useState("");

  // Category සහ Search අනුව lessons filter කිරීම
  const filteredLessons = lessonsData.filter((lesson) => {
    const matchesCategory =
      selectedCategory === "All Lessons" ||
      lesson.category === selectedCategory;
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="learning-center-container">
      {/* Header Section */}
      <div className="lc-header">
        <div>
          <h1>Learning Center</h1>
          <p className="subtitle">
            Master Sri Lankan Sign Language (SLSL) with interactive AI-guided
            lessons
          </p>
        </div>

        <div className="overall-progress-card">
          <p>
            Overall Progress: <strong>42% Completed</strong> • 12/28 Lessons •
            Streak: <strong>5 Days</strong>
          </p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "42%" }}></div>
          </div>
        </div>
      </div>

      {/* Filters & Search Row */}
      <div className="lc-controls">
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={18} color="#64748b" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="filter-icon-btn">
            <Filter size={18} color="#475569" />
          </button>
        </div>
      </div>

      {/* Lessons Grid (3 columns) */}
      <div className="lessons-grid">
        {filteredLessons.length > 0 ? (
          filteredLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))
        ) : (
          <p className="no-results">No lessons found.</p>
        )}
      </div>
    </div>
  );
};

export default LearningCenter;