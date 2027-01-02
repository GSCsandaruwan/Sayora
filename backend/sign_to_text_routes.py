from fastapi import APIRouter, UploadFile, File
import random

router = APIRouter(
    prefix="/api/sign-to-text",
    tags=["Sign to Text"]
)

DEMO_SIGNS = [
    {"sign": "HELLO", "english": "Hello", "confidence": 0.96},
    {"sign": "THANK_YOU", "english": "Thank you", "confidence": 0.94},
    {"sign": "YES", "english": "Yes", "confidence": 0.92},
    {"sign": "NO", "english": "No", "confidence": 0.91},
    {"sign": "PLEASE", "english": "Please", "confidence": 0.95},
]

@router.get("/status")
def get_status():
    return {
        "status": "ready",
        "model": "SLSL Demo Model v1"
    }

@router.post("/demo")
def demo_sign():
    result = random.choice(DEMO_SIGNS)
    return {
        "status": "success",
        "sign": result["sign"],
        "english_text": result["english"],
        "confidence": result["confidence"]
    }

@router.post("/predict")
async def predict_sign(file: UploadFile = File(...)):
    contents = await file.read()
    result = random.choice(DEMO_SIGNS)
    return {
        "status": "success",
        "filename": file.filename,
        "size": len(contents),
        "sign": result["sign"],
        "english_text": result["english"],
        "confidence": result["confidence"]
    }