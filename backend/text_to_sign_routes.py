import re
from typing import List, Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter(prefix="/api", tags=["Text to Sign"])


class TextToSignRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=200)
    language: str = Field(default="en")


class PhraseItem(BaseModel):
    id: int
    text: str
    duration: int
    sign_key: str
    matched: bool
    sign_url: Optional[str] = None


class TextToSignResponse(BaseModel):
    original_text: str
    language: str
    phrases: List[PhraseItem]
    total_duration: int


# Basic SLSL sign dictionary (පස්සේ DB එකට මාරු කරන්න පුළුවන්)
SIGN_DICTIONARY = {
    "hello": {"duration": 2, "sign_url": "/signs/hello.mp4"},
    "hi": {"duration": 2, "sign_url": "/signs/hi.mp4"},
    "how are you": {"duration": 2, "sign_url": "/signs/how-are-you.mp4"},
    "thank you": {"duration": 2, "sign_url": "/signs/thank-you.mp4"},
    "good morning": {"duration": 2, "sign_url": "/signs/good-morning.mp4"},
    "good night": {"duration": 2, "sign_url": "/signs/good-night.mp4"},
    "sorry": {"duration": 2, "sign_url": "/signs/sorry.mp4"},
    "please": {"duration": 2, "sign_url": "/signs/please.mp4"},
    "yes": {"duration": 1, "sign_url": "/signs/yes.mp4"},
    "no": {"duration": 1, "sign_url": "/signs/no.mp4"},
}


def split_into_phrases(text: str) -> List[str]:
    parts = [p.strip() for p in re.split(r"[,?.!;]+", text) if p.strip()]
    return parts if parts else [text.strip()]


@router.post("/text-to-sign", response_model=TextToSignResponse)
def translate_text_to_sign(payload: TextToSignRequest):
    cleaned_text = payload.text.strip()
    if not cleaned_text:
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    raw_phrases = split_into_phrases(cleaned_text)
    phrases: List[PhraseItem] = []
    total_duration = 0

    for idx, phrase_text in enumerate(raw_phrases, start=1):
        key = re.sub(r"\s+", " ", phrase_text.lower()).strip()
        sign_info = SIGN_DICTIONARY.get(key)

        duration = sign_info["duration"] if sign_info else max(2, len(key.split()))
        total_duration += duration

        phrases.append(
            PhraseItem(
                id=idx,
                text=phrase_text,
                duration=duration,
                sign_key=key.replace(" ", "_"),
                matched=sign_info is not None,
                sign_url=sign_info["sign_url"] if sign_info else None,
            )
        )

    return TextToSignResponse(
        original_text=cleaned_text,
        language=payload.language,
        phrases=phrases,
        total_duration=total_duration,
    )