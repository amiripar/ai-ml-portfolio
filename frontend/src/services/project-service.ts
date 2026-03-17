import { apiClient } from './api-client';
import type {
  ProjectDetail,
  ProjectDetailResponse,
  ProjectListResponse,
  ProjectSummary,
} from '@/types/project';

export async function fetchProjects(): Promise<ProjectSummary[]> {
  const { data } = await apiClient.get<ProjectListResponse>('/api/projects');
  return data.data;
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectDetail> {
  const { data } = await apiClient.get<ProjectDetailResponse>(`/api/projects/${slug}`);
  return data.data;
}

