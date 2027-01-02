from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from services.sign_mapper import map_english_to_signs

router = APIRouter(prefix="/api/voice-to-sign", tags=["Voice to Sign"])

HISTORY_STORE: list[dict] = []


class VoiceTranslateRequest(BaseModel):
    text: str = Field(..., min_length=1)
    confidence: float | None = Field(default=None, ge=0.0, le=1.0)


class SaveHistoryRequest(BaseModel):
    user_id: int
    original_text: str = Field(..., min_length=1)
    gloss: list[str]
    confidence: float | None = None


@router.post("/translate")
def translate_voice_to_sign(payload: VoiceTranslateRequest):
    result = map_english_to_signs(payload.text)
    if not result["gloss"]:
        raise HTTPException(
            status_code=400,
            detail="Please provide valid English words.",
        )
    return {
        "language": "en",
        "confidence": payload.confidence,
        **result,
    }


@router.post("/history")
def save_voice_to_sign_history(payload: SaveHistoryRequest):
    record = {
        "id": len(HISTORY_STORE) + 1,
        "user_id": payload.user_id,
        "original_text": payload.original_text.strip(),
        "gloss": payload.gloss,
        "confidence": payload.confidence,
        "language": "en",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    HISTORY_STORE.append(record)
    return {"saved": True, "item": record}
