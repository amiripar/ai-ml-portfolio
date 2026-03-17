"""
Text classification task service. Uses openai_service only; defines its own prompts.
"""
from __future__ import annotations

import json

from app.schemas.classification import ClassificationRequest, ClassificationResponse
from app.services.openai_service import OpenAIError, chat_completion

LABELS = "complaint, inquiry, feedback, request, positive, negative, neutral, other"


def classify(request: ClassificationRequest) -> ClassificationResponse:
    """Classify text into one primary business-style label. Returns label and explanation."""
    system = (
        "You are a text classification assistant. Classify the user's text into exactly one "
        f"label from this set: {LABELS}. Respond only with valid JSON in this exact shape: "
        '{"label": "<one of the labels>", "explanation": "<one short sentence explaining why>"}. '
        "Do not add any other keys or text."
    )
    user = f"Classify this text:\n\n{request.text[:4000]}"
    try:
        raw = chat_completion(user, system, json_mode=True)
    except OpenAIError:
        raise
    try:
        data = json.loads(raw)
        label = (data.get("label") or "").strip() or "other"
        explanation = (data.get("explanation") or "").strip() or None
        if label not in [x.strip() for x in LABELS.split(",")]:
            label = "other"
        return ClassificationResponse(label=label, explanation=explanation, confidence=None)
    except (json.JSONDecodeError, TypeError) as e:
        raise OpenAIError("Malformed model response", detail=str(e))
