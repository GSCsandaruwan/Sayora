from datetime import date, timedelta
from typing import Dict, List
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api/learning", tags=["Learning Center"])

# 1. Lessons List (SLSL Lessons)
LESSONS: List[dict] = [
    {
        "id": 1,
        "lessonNumber": "Lesson 1: Basics & Greetings",
        "title": "Greetings",
        "description": "Learn daily essential greetings including Ayubowan, welcome, and good morning.",
        "level": "Beginner",
        "duration": "10 mins",
        "category": "Greetings",
        "image": "https://via.placeholder.com/320x160?text=Ayubowan+Sign",
    },
    {
        "id": 2,
        "lessonNumber": "Lesson 2: Common Questions",
        "title": "Common Questions",
        "description": "Ask basic conversational questions like 'How are you?', 'Where?', and 'What?'.",
        "level": "Beginner",
        "duration": "12 mins",
        "category": "Basic Signs",
        "image": "https://via.placeholder.com/320x160?text=How+Are+You",
    },
    {
        "id": 3,
        "lessonNumber": "Lesson 3: Numbers 1-10",
        "title": "Numbers 1-10",
        "description": "Learn numeric counting signs from 1 to 10 with interactive camera practice.",
        "level": "Beginner",
        "duration": "15 mins",
        "category": "Numbers",
        "image": "https://via.placeholder.com/320x160?text=Numbers+1-10",
    },
    {
        "id": 4,
        "lessonNumber": "Lesson 4: Gratitude & Polite Words",
        "title": "Polite Expressions",
        "description": "Expressing thank you, please, excuse me, and sorry in Sri Lankan Sign Language.",
        "level": "Beginner",
        "duration": "8 mins",
        "category": "Daily Communication",
        "image": "https://via.placeholder.com/320x160?text=Thank+You",
    },
    {
        "id": 5,
        "lessonNumber": "Lesson 5: Family & Relations",
        "title": "Family & Relatives",
        "description": "Learn signs for mother, father, brother, sister, and relatives.",
        "level": "Intermediate",
        "duration": "18 mins",
        "category": "Family & People",
        "image": "https://via.placeholder.com/320x160?text=Family+Signs",
    },
    {
        "id": 6,
        "lessonNumber": "Lesson 6: Everyday Actions",
        "title": "Everyday Verbs",
        "description": "Common action words used in daily routine conversations.",
        "level": "Intermediate",
        "duration": "14 mins",
        "category": "Phrases",
        "image": "https://via.placeholder.com/320x160?text=Everyday+Verbs",
    },
]

# 2. Temporary In-Memory User Progress Store (පස්සේ Database එකකට මාරු කරන්න පුළුවන්)
USER_PROGRESS: Dict[str, Dict[int, int]] = {
    "chathuni": {1: 100, 2: 40}
}
USER_STREAK: Dict[str, Dict] = {
    "chathuni": {"streak": 5, "last_active": str(date.today())}
}


class ProgressUpdate(BaseModel):
    user_id: str
    lesson_id: int
    progress: int  # 0 to 100


def calculate_metrics(user_id: str) -> dict:
    user_key = user_id.lower()
    progress_map = USER_PROGRESS.get(user_key, {})
    total_lessons = len(LESSONS)
    completed_lessons = sum(1 for p in progress_map.values() if p >= 100)
    overall_progress = (
        round((completed_lessons / total_lessons) * 100) if total_lessons > 0 else 0
    )
    streak = USER_STREAK.get(user_key, {"streak": 0})["streak"]

    return {
        "user_id": user_id,
        "overall_progress": overall_progress,
        "completed_lessons": completed_lessons,
        "total_lessons": total_lessons,
        "streak_days": streak,
    }


@router.get("/lessons")
def get_lessons(user_id: str = "chathuni"):
    user_key = user_id.lower()
    progress_map = USER_PROGRESS.get(user_key, {})
    result = []
    for lesson in LESSONS:
        item = lesson.copy()
        item["progress"] = progress_map.get(lesson["id"], 0)
        result.append(item)
    return {"lessons": result}


@router.get("/metrics/{user_id}")
def get_metrics(user_id: str):
    return calculate_metrics(user_id)


@router.post("/progress")
def update_progress(payload: ProgressUpdate):
    user_key = payload.user_id.lower()
    if user_key not in USER_PROGRESS:
        USER_PROGRESS[user_key] = {}

    clamped_progress = max(0, min(100, payload.progress))
    USER_PROGRESS[user_key][payload.lesson_id] = clamped_progress

    # Update Daily Streak
    today = date.today()
    yesterday = today - timedelta(days=1)
    streak_info = USER_STREAK.get(user_key)

    if not streak_info:
        USER_STREAK[user_key] = {"streak": 1, "last_active": str(today)}
    else:
        last_active = date.fromisoformat(streak_info["last_active"])
        if last_active == yesterday:
            streak_info["streak"] += 1
            streak_info["last_active"] = str(today)
        elif last_active < yesterday:
            streak_info["streak"] = 1
            streak_info["last_active"] = str(today)

    return {
        "message": "Progress updated successfully",
        "lesson_id": payload.lesson_id,
        "progress": clamped_progress,
        "metrics": calculate_metrics(payload.user_id),
    }