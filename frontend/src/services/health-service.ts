/**
 * Health check service. GET /api/health
 */
import { apiClient } from "./api-client";

export interface HealthResponse {
  status: string;
}

export async function getHealth(): Promise<HealthResponse> {
  const { data } = await apiClient.get<HealthResponse>("/api/health");
  return data;
}
