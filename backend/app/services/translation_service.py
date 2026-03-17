"""
Translation task service. Uses openai_service only; defines its own prompts.
"""
from __future__ import annotations

import json

from app.schemas.translation import TranslationRequest, TranslationResponse
from app.services.openai_service import OpenAIError, chat_completion


def translate(request: TranslationRequest) -> TranslationResponse:
    """Translate text to target language. Preserve meaning and tone."""
    target = (request.target_language or "en").strip()
    if not target:
        raise OpenAIError("Validation error", detail="target_language is required")
    system = (
        "You are a translation assistant. Translate the user's text accurately into the requested target language. "
        "Preserve meaning and tone. Output only valid JSON: {\"translated_text\": \"...\", \"target_language\": \"...\"}. "
        "Use the target language name in target_language (e.g. English, French, Persian)."
    )
    user = f"Target language: {target}\n\nText to translate:\n\n{request.text[:12000]}"
    try:
        raw = chat_completion(user, system, json_mode=True)
    except OpenAIError:
        raise
    try:
        data = json.loads(raw)
        translated = (data.get("translated_text") or "").strip()
        lang = (data.get("target_language") or target).strip()
        return TranslationResponse(translated_text=translated or request.text, target_language=lang)
    except (json.JSONDecodeError, TypeError) as e:
        raise OpenAIError("Malformed model response", detail=str(e))
