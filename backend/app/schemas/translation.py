"""
Pydantic schemas for translation API.
"""
from __future__ import annotations

from typing import Optional

from pydantic import BaseModel, Field

TRANSLATION_TEXT_MAX_LENGTH = 15000

# Allowed target languages for validation
TARGET_LANGUAGES = {"en", "fr", "de", "es", "fa", "English", "French", "German", "Spanish", "Persian"}


class TranslationRequest(BaseModel):
    """Input for translation. Requires text and target_language."""

    text: str = Field(
        ...,
        min_length=1,
        max_length=TRANSLATION_TEXT_MAX_LENGTH,
        description="Text to translate",
    )
    target_language: str = Field(
        ...,
        min_length=1,
        description="Target language (e.g. en, French, Persian)",
    )
    source_language: Optional[str] = Field(default=None, description="Source language if known")


class TranslationResponse(BaseModel):
    """Translation result."""

    translated_text: str = Field(default="", description="Translated text")
    target_language: Optional[str] = Field(default=None, description="Target language used")
