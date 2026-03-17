/**
 * Reusable API client for backend communication.
 * Base URL from env; no hardcoded URLs. Extend headers as needed.
 */
import axios, { type AxiosInstance } from "axios";

const baseURL =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000")
    : process.env.NEXT_PUBLIC_BACKEND_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

const timeout = 15_000;

export function createApiClient(): AxiosInstance {
  return axios.create({
    baseURL,
    timeout,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export const apiClient = createApiClient();
