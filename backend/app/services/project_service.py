from __future__ import annotations

from typing import List

from app.schemas.project import ProjectDetail, ProjectSummary
from .project_data import PROJECTS


class ProjectNotFoundError(Exception):
    pass


def _to_summary(project: ProjectDetail) -> ProjectSummary:
    return ProjectSummary(**project.model_dump())


def list_projects() -> List[ProjectSummary]:
    """Return projects sorted with featured first, then by title."""
    sorted_projects = sorted(
        PROJECTS,
        key=lambda p: (not p.featured, p.title.lower()),
    )
    return [_to_summary(p) for p in sorted_projects]


def get_project_by_slug(slug: str) -> ProjectDetail:
    for project in PROJECTS:
        if project.slug == slug:
            return project
    raise ProjectNotFoundError(f"Project with slug '{slug}' not found")