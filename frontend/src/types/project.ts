export type ProjectCategory = 'machine-learning' | 'nlp' | 'generative-ai' | 'applied-ai';

export type ProjectStatus = 'planned' | 'in-progress' | 'completed' | 'demo';

export interface ProjectSummary {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  tech_stack: string[];
  category: ProjectCategory;
  featured: boolean;
  status: ProjectStatus;
}

export interface ProjectDetail extends ProjectSummary {
  full_description: string;
}

export interface ProjectListResponse {
  data: ProjectSummary[];
}

export interface ProjectDetailResponse {
  data: ProjectDetail;
}

