# main.py
import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv(override=True)

app = FastAPI(title="Chatbot Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"message": "Backend is running successfully"}


@app.get("/health")
def health():
    return {"ok": True}


@app.get("/debug/gemini")
def debug_gemini():
    key = os.getenv("GEMINI_API_KEY", "")
    return {
        "has_key": bool(key),
        "prefix": key[:6],
        "length": len(key),
    }


# ROUTERS
from auth import router as auth_router
from routes.chat import router as chat_router
from routes.vision import router as vision_router, ask_with_image
from routes.datasets import router as datasets_router
from routes.chats import router as chats_router
from routes.api_keys import router as api_keys_router
from routes.external import router as external_router
from routes.ingest import router as ingest_router

app.include_router(auth_router, prefix="/auth")
app.include_router(chat_router)
app.include_router(vision_router)
app.include_router(datasets_router)
app.include_router(chats_router)
app.include_router(api_keys_router)
app.include_router(external_router)
app.include_router(ingest_router)

app.add_api_route("/chat/ask-image", ask_with_image, methods=["POST"])


@app.on_event("startup")
async def startup_event():
    print("Startup reached successfully")

    if not os.getenv("GEMINI_API_KEY"):
        print("[WARN] GEMINI_API_KEY is not set.")