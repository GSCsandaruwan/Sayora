from datetime import date, timedelta
from typing import Dict, List
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api/learning", tags=["Learning Center"])

LESSONS: List[dict] = [
    {
        "id": 1,
        "lessonNumber": "Lesson 1: Basics & Greetings",
        "title": "Basic Greetings & Phrases",
        "description": "Learn 20+ beginner ASL phrases including Hello, Hey, What's up, introductions, polite expressions, and goodbyes.",
        "level": "Beginner",
        "duration": "13 mins",
        "category": "Greetings",
        "image": "https://img.youtube.com/vi/v1desDduz5M/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/v1desDduz5M",
    },
    {
        "id": 2,
        "lessonNumber": "Lesson 2: Questions & Responses",
        "title": "Questions & Responses",
        "description": "Master Wh-questions, Yes/No questions, pronouns, feelings (happy, tired, excited), and basic ASL responses.",
        "level": "Beginner",
        "duration": "13 mins",
        "category": "Basic Signs",
        "image": "https://img.youtube.com/vi/TLGGDWCSe2Q/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/TLGGDWCSe2Q",
    },
    {
        "id": 3,
        "lessonNumber": "Lesson 3: Numbers 0 to 1 Billion",
        "title": "Numbers (0–100 & Beyond)",
        "description": "Learn to sign numbers from 0–10, 11–100, and large numbers up to 1 billion with practice drills and bonus tests.",
        "level": "Beginner",
        "duration": "18 mins",
        "category": "Numbers",
        "image": "https://img.youtube.com/vi/xVrWjakfAG0/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/xVrWjakfAG0",
    },
    {
        "id": 4,
        "lessonNumber": "Lesson 4: Everyday Conversations",
        "title": "30 Basic Conversation Signs",
        "description": "Build your first ASL conversation using 30 essential signs including times of day, feelings, polite words, and sentences.",
        "level": "Beginner",
        "duration": "9 mins",
        "category": "Daily Communication",
        "image": "https://img.youtube.com/vi/_c--P6VRTUo/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/_c--P6VRTUo",
    },
    {
        "id": 5,
        "lessonNumber": "Lesson 5: Family & Relations",
        "title": "Family & Relatives",
        "description": "Learn signs for parents, siblings, grandparents, spouse, friends, pets, aunts, uncles, nieces, and nephews.",
        "level": "Intermediate",
        "duration": "6 mins",
        "category": "Family & People",
        "image": "https://img.youtube.com/vi/VOnHnaNiVSM/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/VOnHnaNiVSM",
    },
    {
        "id": 6,
        "lessonNumber": "Lesson 6: Everyday Actions",
        "title": "20 Everyday Action Verbs",
        "description": "Put your signing into action with 20 common verbs like walk, run, eat, drink, cook, write, read, sing, play, and listen.",
        "level": "Intermediate",
        "duration": "6 mins",
        "category": "Phrases",
        "image": "https://img.youtube.com/vi/NXNq_ER2jT4/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/NXNq_ER2jT4",
    },
    {
        "id": 7,
        "lessonNumber": "Lesson 7: ASL Alphabet (A–Z)",
        "title": "ASL Alphabet & Fingerspelling",
        "description": "Learn to sign all 26 letters of the ASL alphabet fast with step-by-step practice reviews and quizzes.",
        "level": "Beginner",
        "duration": "13 mins",
        "category": "Basic Signs",
        "image": "https://img.youtube.com/vi/DBQINq0SsAw/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/DBQINq0SsAw",
    },
    {
        "id": 8,
        "lessonNumber": "Lesson 8: Feelings & Emotions",
        "title": "Feelings & Emotions",
        "description": "Express everyday emotions using signs and facial expressions: happy, sad, excited, tired, nervous, and more.",
        "level": "Beginner",
        "duration": "8 mins",
        "category": "Daily Communication",
        "image": "https://img.youtube.com/vi/QYYMBAEs6Vg/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/QYYMBAEs6Vg",
    },
    {
        "id": 9,
        "lessonNumber": "Lesson 9: Colors & Descriptions",
        "title": "Colors & Basic Descriptions",
        "description": "Learn common color signs (red, blue, green, yellow, etc.) along with dark, light, bright, and sentence practice.",
        "level": "Beginner",
        "duration": "6 mins",
        "category": "Phrases",
        "image": "https://img.youtube.com/vi/U9KnRdcWL7Y/hqdefault.jpg",
        "videoUrl": "https://www.youtube.com/embed/U9KnRdcWL7Y",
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