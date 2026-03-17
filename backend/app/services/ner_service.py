"""
Named entity recognition task service. Uses openai_service only; defines its own prompts.
"""
from __future__ import annotations

import json

from app.schemas.ner import NEREntity, NERRequest, NERResponse
from app.services.openai_service import OpenAIError, chat_completion

ENTITY_LABELS = "PERSON, ORG, LOCATION, DATE, PRODUCT, MONEY, OTHER"


def ner(request: NERRequest) -> NERResponse:
    """Extract named entities; return list of {text, label}. No duplicates."""
    system = (
        "You are a named entity recognition assistant. Extract all named entities from the text. "
        f"Use only these labels: {ENTITY_LABELS}. "
        "Respond only with valid JSON: {\"entities\": [{\"text\": \"...\", \"label\": \"...\"}, ...]}. "
        "Do not duplicate identical entities. Use consistent labels. If none found, return {\"entities\": []}."
    )
    user = f"Extract entities from:\n\n{request.text[:8000]}"
    try:
        raw = chat_completion(user, system, json_mode=True)
    except OpenAIError:
        raise
    try:
        data = json.loads(raw)
        entities_list = data.get("entities") or []
        seen: set[tuple[str, str]] = set()
        out: list[NEREntity] = []
        for item in entities_list:
            if not isinstance(item, dict):
                continue
            text = (item.get("text") or "").strip()
            label = (item.get("label") or "OTHER").strip().upper()
            if not text:
                continue
            if label not in ENTITY_LABELS.replace(" ", "").split(","):
                label = "OTHER"
            key = (text, label)
            if key in seen:
                continue
            seen.add(key)
            out.append(NEREntity(text=text, label=label))
        return NERResponse(entities=out)
    except (json.JSONDecodeError, TypeError) as e:
        raise OpenAIError("Malformed model response", detail=str(e))
