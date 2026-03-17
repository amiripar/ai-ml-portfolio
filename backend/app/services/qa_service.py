"""
Question answering task service. Uses openai_service only; grounded in context only.
"""
from __future__ import annotations

import json

from app.schemas.qa import QARequest, QAResponse
from app.services.openai_service import OpenAIError, chat_completion

NOT_FOUND = "Answer not found in the provided context."


def qa(request: QARequest) -> QAResponse:
    """Answer question using only the provided context. No external knowledge."""
    system = (
        "You are a question-answering assistant. Answer the user's question using ONLY the provided context. "
        "Do not use external knowledge. If the context does not contain enough information to answer, "
        f"respond with exactly: {NOT_FOUND!r}. "
        "Respond only with valid JSON: {\"answer\": \"...\"}."
    )
    user = f"Context:\n\n{request.context[:25000]}\n\nQuestion: {request.question[:1500]}"
    try:
        raw = chat_completion(user, system, json_mode=True)
    except OpenAIError:
        raise
    try:
        data = json.loads(raw)
        answer = (data.get("answer") or "").strip()
        return QAResponse(answer=answer or NOT_FOUND)
    except (json.JSONDecodeError, TypeError) as e:
        raise OpenAIError("Malformed model response", detail=str(e))
