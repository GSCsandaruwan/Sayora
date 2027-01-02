from datetime import date
import hashlib
import re
from typing import List, Optional
import mysql.connector
from mysql.connector import Error
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/api", tags=["Auth, Dashboard, Profile & Settings"])

# ---------- MySQL Connection Config ----------
DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "",  # XAMPP default is empty
    "database": "sayora_db",
}


def get_db_connection():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        return conn
    except Error as e:
        raise HTTPException(status_code=500, detail=f"Database connection error: {str(e)}")


# ---------- Helpers & Validations ----------
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


def validate_email(email: str) -> None:
    pattern = r"^[\w\.-]+@[\w\.-]+\.\w{2,}$"
    if not re.match(pattern, email.strip()):
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")


def validate_phone(phone: str) -> None:
    if not phone:
        return
    cleaned = phone.replace(" ", "").replace("-", "")
    if not re.match(r"^\d{10}$", cleaned):
        raise HTTPException(
            status_code=400,
            detail="Phone number must contain exactly 10 digits (e.g., 0771234567).",
        )


def validate_password_strength(password: str) -> None:
    errors = []
    if len(password) < 8:
        errors.append("at least 8 characters")
    if not re.search(r"[A-Z]", password):
        errors.append("one uppercase letter (A-Z)")
    if not re.search(r"[a-z]", password):
        errors.append("one lowercase letter (a-z)")
    if not re.search(r"\d", password):
        errors.append("one number (0-9)")
    if not re.search(r"[!@#$%^&*()_+\-=\[\]{};':\"\\|,.<>/?]", password):
        errors.append("one special character (!@#$%^&*)")

    if errors:
        raise HTTPException(
            status_code=400,
            detail="Password must contain " + ", ".join(errors) + ".",
        )


def seed_default_user():
    """Creates the default Sayora user in MySQL if not already present."""
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        cursor = conn.cursor()
        email = "chathunithennakoon1008@gmail.com"
        cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
        if not cursor.fetchone():
            cursor.execute(
                """
                INSERT INTO users (user_id, name, email, password_hash, role, phone, bio, member_since)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    "chathuni",
                    "Sayora",
                    email,
                    hash_password("Sayora@123"),
                    "SLSL Learner & User",
                    "0771234567",
                    "Using SAYORA to bridge Sri Lankan Sign Language communication in real time.",
                    "December 2026",
                ),
            )
            cursor.execute("INSERT INTO user_settings (email) VALUES (%s)", (email,))
            conn.commit()
        cursor.close()
        conn.close()
    except Error:
        pass


seed_default_user()


# ---------- Request Models ----------
class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    confirmPassword: Optional[str] = None
    phone: Optional[str] = ""


class LoginRequest(BaseModel):
    email: str
    password: str


class ProfileUpdateRequest(BaseModel):
    name: str
    email: str
    phone: Optional[str] = ""
    bio: Optional[str] = ""


class SettingsUpdateRequest(BaseModel):
    outputLanguage: str = "English"
    signStandard: str = "SLSL (Sri Lankan Sign Language)"
    autoStartCamera: bool = False
    highContrastText: bool = False
    soundEffects: bool = True
    notifications: bool = True
    saveHistory: bool = True


class PasswordChangeRequest(BaseModel):
    current: str
    newPass: str
    confirmPass: str


def public_user(user: dict) -> dict:
    return {
        "user_id": user["user_id"],
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "phone": user["phone"] or "",
        "bio": user["bio"] or "",
        "member_since": user["member_since"],
    }


RECENT_TRANSLATIONS: List[dict] = [
    {"id": 1, "sign": "Sign to Text", "text": "Hello / Welcome", "time": "2 mins ago", "confidence": 99.1},
    {"id": 2, "sign": "Text to Sign", "text": "Thank you", "time": "15 mins ago", "confidence": 98.4},
    {"id": 3, "sign": "Voice to Sign", "text": "How are you?", "time": "1 hour ago", "confidence": 97.8},
]


# ---------- 1. AUTH (Register & Login) ----------
@router.post("/auth/register")
def register(payload: RegisterRequest):
    name = payload.name.strip()
    if len(name) < 2:
        raise HTTPException(status_code=400, detail="Full name must be at least 2 characters.")

    email = payload.email.strip().lower()
    validate_email(email)
    validate_password_strength(payload.password)

    if payload.confirmPassword is not None and payload.password != payload.confirmPassword:
        raise HTTPException(status_code=400, detail="Passwords do not match.")

    phone = payload.phone.strip().replace(" ", "").replace("-", "") if payload.phone else ""
    validate_phone(phone)

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
        if cursor.fetchone():
            raise HTTPException(status_code=400, detail="This email is already registered.")

        user_id = email.split("@")[0].lower()
        member_since = date.today().strftime("%B %Y")
        bio = "Using SAYORA to bridge Sri Lankan Sign Language communication in real time."

        cursor.execute(
            """
            INSERT INTO users (user_id, name, email, password_hash, role, phone, bio, member_since)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (user_id, name, email, hash_password(payload.password), "SLSL Learner & User", phone, bio, member_since),
        )
        cursor.execute("INSERT INTO user_settings (email) VALUES (%s)", (email,))
        conn.commit()

        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cursor.fetchone()
        return {"message": "Registration successful", "user": public_user(user)}
    finally:
        cursor.close()
        conn.close()


@router.post("/auth/login")
def login(payload: LoginRequest):
    email = payload.email.strip().lower()
    validate_email(email)

    if not payload.password:
        raise HTTPException(status_code=400, detail="Password is required.")

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cursor.fetchone()
        if not user or user["password_hash"] != hash_password(payload.password):
            raise HTTPException(status_code=401, detail="Invalid email or password.")
        return {"message": "Login successful", "user": public_user(user)}
    finally:
        cursor.close()
        conn.close()


# ---------- 2. PROFILE ----------
@router.get("/profile/{email}")
def get_profile(email: str):
    key = email.strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (key,))
        user = cursor.fetchone()
        if not user:
            raise HTTPException(status_code=404, detail="User not found.")
        return {"user": public_user(user)}
    finally:
        cursor.close()
        conn.close()


@router.put("/profile/{email}")
def update_profile(email: str, payload: ProfileUpdateRequest):
    key = email.strip().lower()
    name = payload.name.strip()
    if len(name) < 2:
        raise HTTPException(status_code=400, detail="Full name must be at least 2 characters.")

    new_email = payload.email.strip().lower()
    validate_email(new_email)

    phone = payload.phone.strip().replace(" ", "").replace("-", "") if payload.phone else ""
    validate_phone(phone)

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (key,))
        if not cursor.fetchone():
            raise HTTPException(status_code=404, detail="User not found.")

        if new_email != key:
            cursor.execute("SELECT id FROM users WHERE email = %s", (new_email,))
            if cursor.fetchone():
                raise HTTPException(status_code=400, detail="Another account already uses this email.")

        cursor.execute(
            """
            UPDATE users
            SET name = %s, email = %s, phone = %s, bio = %s
            WHERE email = %s
            """,
            (name, new_email, phone, payload.bio or "", key),
        )
        conn.commit()

        cursor.execute("SELECT * FROM users WHERE email = %s", (new_email,))
        updated_user = cursor.fetchone()
        return {"message": "Profile updated successfully", "user": public_user(updated_user)}
    finally:
        cursor.close()
        conn.close()


# ---------- 3. SETTINGS ----------
@router.get("/settings/{email}")
def get_settings(email: str):
    key = email.strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM user_settings WHERE email = %s", (key,))
        settings = cursor.fetchone()
        if not settings:
            raise HTTPException(status_code=404, detail="User settings not found.")
        return {"settings": settings}
    finally:
        cursor.close()
        conn.close()


@router.put("/settings/{email}")
def update_settings(email: str, payload: SettingsUpdateRequest):
    key = email.strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT id FROM users WHERE email = %s", (key,))
        if not cursor.fetchone():
            raise HTTPException(status_code=404, detail="User not found.")

        cursor.execute(
            """
            UPDATE user_settings
            SET outputLanguage = %s, signStandard = %s, autoStartCamera = %s,
                highContrastText = %s, soundEffects = %s, notifications = %s, saveHistory = %s
            WHERE email = %s
            """,
            (
                payload.outputLanguage,
                payload.signStandard,
                payload.autoStartCamera,
                payload.highContrastText,
                payload.soundEffects,
                payload.notifications,
                payload.saveHistory,
                key,
            ),
        )
        conn.commit()
        return {"message": "Settings saved successfully", "settings": payload.model_dump()}
    finally:
        cursor.close()
        conn.close()


@router.put("/settings/{email}/password")
def change_password(email: str, payload: PasswordChangeRequest):
    key = email.strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (key,))
        user = cursor.fetchone()
        if not user:
            raise HTTPException(status_code=404, detail="User not found.")

        if user["password_hash"] != hash_password(payload.current):
            raise HTTPException(status_code=400, detail="Current password is incorrect.")

        if payload.newPass == payload.current:
            raise HTTPException(status_code=400, detail="New password must be different from your current password.")

        validate_password_strength(payload.newPass)

        if payload.newPass != payload.confirmPass:
            raise HTTPException(status_code=400, detail="New passwords do not match.")

        cursor.execute(
            "UPDATE users SET password_hash = %s WHERE email = %s",
            (hash_password(payload.newPass), key),
        )
        conn.commit()
        return {"message": "Password updated successfully"}
    finally:
        cursor.close()
        conn.close()


# ---------- 4. DASHBOARD ----------
@router.get("/dashboard/{email}")
def get_dashboard(email: str):
    key = email.strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (key,))
        user = cursor.fetchone()
        if not user:
            raise HTTPException(status_code=404, detail="User not found.")

        return {
            "user": public_user(user),
            "stats": {
                "total_translations": 1428,
                "accuracy_rate": "98.4%",
                "lessons_completed": 12,
                "current_streak": "5 Days",
            },
            "recent_translations": RECENT_TRANSLATIONS,
        }
    finally:
        cursor.close()
        conn.close()
