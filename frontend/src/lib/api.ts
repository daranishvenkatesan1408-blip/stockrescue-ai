const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? ""
).replace(/\/+$/, "");

const API_TIMEOUT_MS = 90_000;

export class ApiError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export interface ApiResponse<T> {
  success: true;
  data: T;
  message: string;
}

interface ApiErrorResponse {
  success: false;
  error?: {
    code: string;
    message: string;
  };
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  if (!API_URL) {
    throw new ApiError(
      "Backend API URL is not configured.",
      0
    );
  }

  const path = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
    signal:
      options.signal ??
      AbortSignal.timeout(API_TIMEOUT_MS),
  });

  const body = (await response.json().catch(
    () => null
  )) as ApiResponse<T> | ApiErrorResponse | null;

  if (!response.ok || !body || body.success !== true) {
    const message =
      body?.success === false
        ? body.error?.message
        : undefined;

    throw new ApiError(
      message ?? `API request failed (${response.status}).`,
      response.status
    );
  }

  return body;
}

export interface BackendHealth {
  service: string;
  status: string;
  version: string;
  environment: string;
}

export interface DatabaseHealth {
  database: string;
  status: string;
}

export function getBackendHealth() {
  return apiRequest<BackendHealth>("/health");
}

export function getDatabaseHealth() {
  return apiRequest<DatabaseHealth>("/health/db");
}