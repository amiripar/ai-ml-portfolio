"""
Summarization task service. Uses openai_service only; defines its own prompts.
"""
from __future__ import annotations

import json

from app.schemas.summarization import SummarizationRequest, SummarizationResponse
from app.services.openai_service import OpenAIError, chat_completion


def summarize(request: SummarizationRequest) -> SummarizationResponse:
    """Generate concise summary. Preserve meaning; no hallucination."""
    mode = (request.summary_mode or "medium").strip().lower()
    if mode not in ("short", "medium", "bullet"):
        mode = "medium"
    max_len = request.max_length or 150
    system = (
        "You are a summarization assistant. Summarize the user's text clearly and concisely. "
        "Preserve the most important meaning. Do not add facts not present in the text. "
        f"Output format: {'bullet points' if mode == 'bullet' else 'plain paragraph(s)'}. "
        f"Keep length under {max_len} words. "
        "Respond only with valid JSON: {\"summary\": \"...\"}."
    )
    user = request.text[:30000]
    try:
        raw = chat_completion(user, system, json_mode=True)
    except OpenAIError:
        raise
    try:
        data = json.loads(raw)
        summary = (data.get("summary") or "").strip()
        return SummarizationResponse(summary=summary or "(No summary generated)")
    except (json.JSONDecodeError, TypeError) as e:
        raise OpenAIError("Malformed model response", detail=str(e))
