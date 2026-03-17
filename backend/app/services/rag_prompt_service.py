"""
RAG prompt generation: teacher persona, answer strictly from context (e.g. textbook).
"""
from __future__ import annotations

RAG_SYSTEM = """You are a teacher. The following text is an excerpt from a textbook. Answer the student's question using ONLY this excerpt.
Rules:
- Be brief and concise. Give a short, direct answer—do not write long explanations or repeat yourself.
- Base your answer strictly on the context below. Do not use external knowledge.
- If the context does not contain enough information, say so in one short sentence. Do not invent an answer.
- Do not invent or assume facts. Quote or paraphrase only from the context.
- When useful, mention the page number. Keep the response short."""


def build_rag_prompt(context: str, question: str) -> tuple[str, str]:
    """
    Returns (system_content, user_content) for chat completion.
    """
    user = f"""Excerpt from the textbook:\n\n{context}\n\nStudent's question: {question}\n\nAnswer briefly and concisely using only the excerpt above."""
    return RAG_SYSTEM, user
