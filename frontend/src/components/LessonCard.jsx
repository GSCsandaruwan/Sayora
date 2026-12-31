import React from "react";

const LessonCard = ({ lesson }) => {
  const isCompleted = lesson.progress === 100;
  const isInProgress = lesson.progress > 0 && lesson.progress < 100;

  return (
    <div className="lesson-card">
      {/* Top Row */}
      <div className="card-header">
        <span className="lesson-number">{lesson.lessonNumber}</span>
        <span className={`level-badge ${lesson.level.toLowerCase()}`}>
          {lesson.level} • {lesson.duration}
        </span>
      </div>

      {/* Image / Illustration Area */}
      <div className="card-image">
        <img src={lesson.image} alt={lesson.title} />
      </div>

      {/* Title & Description */}
      <div className="card-body">
        <h3>{lesson.title}</h3>
        <p>{lesson.description}</p>
      </div>

      {/* Footer: Progress & Button */}
      <div className="card-footer">
        <div className="progress-area">
          {isCompleted && (
            <span className="completed-text">100% Completed</span>
          )}
          {isInProgress && (
            <div className="progress-bar-container">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${lesson.progress}%` }}
                ></div>
              </div>
              <span className="progress-percent">{lesson.progress}%</span>
            </div>
          )}
        </div>

        <button
          className={`lesson-btn ${isCompleted ? "btn-outline" : "btn-primary"}`}
        >
          {isCompleted
            ? "Review Lesson"
            : isInProgress
            ? "Continue Lesson"
            : "Start Lesson"}
        </button>
      </div>
    </div>
  );
};

export default LessonCard;