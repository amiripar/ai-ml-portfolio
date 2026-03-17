from __future__ import annotations

from enum import Enum
from typing import List

from pydantic import BaseModel


class ProjectCategory(str, Enum):
    MACHINE_LEARNING = "machine-learning"
    NLP = "nlp"
    GENERATIVE_AI = "generative-ai"
    APPLIED_AI = "applied-ai"


class ProjectStatus(str, Enum):
    PLANNED = "planned"
    IN_PROGRESS = "in-progress"
    COMPLETED = "completed"
    DEMO = "demo"


class ProjectSummary(BaseModel):
    id: int
    slug: str
    title: str
    short_description: str
    tech_stack: List[str]
    category: ProjectCategory
    featured: bool
    status: ProjectStatus


class ProjectDetail(ProjectSummary):
    full_description: str


class ProjectListResponse(BaseModel):
    data: List[ProjectSummary]


class ProjectDetailResponse(BaseModel):
    data: ProjectDetail