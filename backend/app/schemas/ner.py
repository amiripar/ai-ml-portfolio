"""
Pydantic schemas for named entity recognition API.
"""
from __future__ import annotations

from pydantic import BaseModel, Field


NER_TEXT_MAX_LENGTH = 12000


class NEREntity(BaseModel):
    """Single named entity."""

    text: str = Field(..., description="Entity surface text")
    label: str = Field(..., description="Entity type: PERSON, ORG, LOCATION, DATE, PRODUCT, MONEY, OTHER")


class NERRequest(BaseModel):
    """Input for NER. Requires text."""

    text: str = Field(
        ...,
        min_length=1,
        max_length=NER_TEXT_MAX_LENGTH,
        description="Text to extract entities from",
    )


class NERResponse(BaseModel):
    """NER result."""

    entities: list[NEREntity] = Field(default_factory=list, description="List of entities")
