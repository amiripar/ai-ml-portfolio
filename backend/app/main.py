"""
AI Portfolio Backend — FastAPI application entry point.
Registers routers, CORS, and runs with Uvicorn.
"""
from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes import health, ml, nlp, observability, projects, rag
from app.services.openai_service import OpenAIError
from app.core.config import get_settings
from app.core.logging import setup_logging

setup_logging(level="INFO")

app = FastAPI(
    title="AI Portfolio Backend",
    description="Backend APIs for ML systems, NLP tools, and RAG demo",
    version="0.1.0",
)

settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(projects.router)
app.include_router(ml.router)
app.include_router(observability.router)
app.include_router(nlp.router)
app.include_router(rag.router)


@app.exception_handler(OpenAIError)
def openai_error_handler(request, exc: OpenAIError):
    return JSONResponse(
        status_code=500,
        content={"error": exc.message, "detail": exc.detail},
    )


@app.get("/")
async def root() -> dict:
    return {"message": "AI Portfolio Backend", "docs": "/docs", "health": "/api/health"}
