from __future__ import annotations

from fastapi import APIRouter
from fastapi.responses import JSONResponse

from app.schemas.common import ErrorResponse
from app.schemas.project import ProjectDetailResponse, ProjectListResponse
from app.services.project_service import (
    ProjectNotFoundError,
    get_project_by_slug,
    list_projects,
)

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=ProjectListResponse)
async def get_projects() -> ProjectListResponse:
  projects = list_projects()
  return ProjectListResponse(data=projects)


@router.get(
    "/{slug}",
    response_model=ProjectDetailResponse,
    responses={404: {"model": ErrorResponse}},
)
async def get_project(slug: str):
  try:
    project = get_project_by_slug(slug)
  except ProjectNotFoundError:
    err = ErrorResponse(detail="Project not found", status_code=404)
    return JSONResponse(status_code=404, content=err.model_dump())
  return ProjectDetailResponse(data=project)