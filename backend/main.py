from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="ASLBridge API",
    description="Real-Time American Sign Language Translation Backend",
    version="1.0.0"
)

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "ASLBridge Backend is running!",
        "status": "success"
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "application": "ASLBridge",
        "backend": "FastAPI"
    }

from learning_routes import router as learning_router
from routers.voice_to_sign import router as voice_to_sign_router

app.include_router(learning_router)
app.include_router(voice_to_sign_router)
app.include_router(learning_router)

from text_to_sign_routes import router as text_to_sign_router
app.include_router(text_to_sign_router)
from user_routes import router as user_router
app.include_router(user_router)

from sign_to_text_routes import router as sign_to_text_router
app.include_router(sign_to_text_router)
