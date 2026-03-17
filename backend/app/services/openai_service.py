"""
Centralized OpenAI wrapper. API key and model from environment.
Timeout, retry, and structured errors. Task services must use this only.
"""
from __future__ import annotations

import json
import logging
import time
from typing import Optional

from app.core.config import get_settings

logger = logging.getLogger(__name__)

OPENAI_TIMEOUT = 60.0
OPENAI_MAX_RETRIES = 2


class OpenAIError(Exception):
    """Raised when OpenAI request fails or response is unusable."""

    def __init__(self, message: str, detail: Optional[str] = None):
        self.message = message
        self.detail = detail
        super().__init__(message)


def _get_client():
    """Lazy OpenAI client; key from config."""
    try:
        from openai import OpenAI
    except ImportError:
        raise OpenAIError("OpenAI package not installed", detail="pip install openai")
    settings = get_settings()
    key = (settings.OPENAI_API_KEY or "").strip()
    if not key:
        raise OpenAIError("OpenAI API key not configured", detail="Set OPENAI_API_KEY in environment")
    return OpenAI(api_key=key, timeout=OPENAI_TIMEOUT)


def get_model_name() -> str:
    return get_settings().OPENAI_MODEL or "gpt-4o-mini"


def chat_completion(
    user_content: str,
    system_content: str = "",
    *,
    json_mode: bool = False,
) -> str:
    """
    Single completion. Returns content string. Raises OpenAIError on failure.
    Task services build their own prompts and call this.
    """
    client = _get_client()
    model = get_model_name()
    messages = []
    if system_content:
        messages.append({"role": "system", "content": system_content})
    messages.append({"role": "user", "content": user_content})

    last_error: Optional[Exception] = None
    for attempt in range(OPENAI_MAX_RETRIES + 1):
        try:
            kwargs = {"model": model, "messages": messages}
            if json_mode:
                kwargs["response_format"] = {"type": "json_object"}
            resp = client.chat.completions.create(**kwargs)
            choice = resp.choices[0] if resp.choices else None
            if not choice or not getattr(choice, "message", None):
                raise OpenAIError("Empty completion", detail="No message in response")
            msg = choice.message
            content = getattr(msg, "content", None) or ""
            if not content.strip():
                raise OpenAIError("Empty completion", detail="Empty content")
            return content.strip()
        except OpenAIError:
            raise
        except Exception as e:
            last_error = e
            if "timeout" in str(e).lower() or "timed out" in str(e).lower():
                raise OpenAIError("OpenAI timeout", detail=str(e))
            if attempt < OPENAI_MAX_RETRIES:
                time.sleep(1.0 * (attempt + 1))
                continue
            raise OpenAIError("OpenAI request failed", detail=str(last_error))

    raise OpenAIError("OpenAI request failed", detail=str(last_error))


def get_embedding_model() -> str:
    return getattr(get_settings(), "OPENAI_EMBEDDING_MODEL", None) or "text-embedding-3-small"


def get_embeddings(texts: list[str]) -> list[list[float]]:
    """Generate embeddings via OpenAI. Used by RAG and other services."""
    if not texts:
        return []
    client = _get_client()
    model = get_embedding_model()
    try:
        resp = client.embeddings.create(input=texts, model=model)
        out = [item.embedding for item in (resp.data or [])]
        if len(out) != len(texts):
            raise OpenAIError("Embedding count mismatch", detail=f"got {len(out)} for {len(texts)} inputs")
        return out
    except OpenAIError:
        raise
    except Exception as e:
        raise OpenAIError("Embedding failed", detail=str(e))
