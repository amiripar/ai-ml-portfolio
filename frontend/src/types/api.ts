/**
 * Common API types and error model.
 */

export interface ApiError {
  detail?: string;
  status_code?: number;
  message?: string;
}

export function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === "object" &&
    value !== null &&
    ("detail" in value || "message" in value)
  );
}
