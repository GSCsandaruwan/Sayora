import re

TOKEN_CLEAN_RE = re.compile(r"[^A-Z0-9']")


def map_english_to_signs(text: str) -> dict:
    cleaned = " ".join(text.strip().split())
    raw_tokens = cleaned.upper().split()
    gloss = [TOKEN_CLEAN_RE.sub("", token).strip("'") for token in raw_tokens]
    gloss = [token for token in gloss if token]

    signs = [
        {
            "token": token,
            "animation_url": f"/assets/signs/en/{token.lower()}.mp4",
        }
        for token in gloss
    ]

    return {
        "original_text": cleaned,
        "gloss": gloss,
        "signs": signs,
    }
