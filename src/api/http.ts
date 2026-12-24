/** Small fetch wrapper used by every API call. Keeps timeouts, errors and the base URL in one place. */
export const apiUrl: string | undefined =
  import.meta.env["VITE_API_URL"]?.replace(/\/$/, "") || undefined;

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function request<T>(path: string, init?: RequestInit, timeoutMs = 12000): Promise<T> {
  if (!apiUrl) throw new ApiError("VITE_API_URL is not set", 0);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${apiUrl}/api/${path}`, {
      ...init,
      signal: controller.signal,
      headers: { Accept: "application/json", "Content-Type": "application/json", ...init?.headers },
    });
    if (!response.ok)
      throw new ApiError(`Request to /api/${path.split("?")[0]} failed`, response.status);
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError("The server could not be reached", 0);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Reads from the API when VITE_API_URL is set, otherwise from bundled content.
 * If the API is down (network error or 5xx) the site keeps working from bundled content.
 * A 404 is a real answer ("this page does not exist") and is never masked.
 */
export async function withFallback<T>(
  path: string,
  local: () => Promise<T>,
  validate?: (data: unknown) => T,
): Promise<T> {
  if (!apiUrl) return local();
  try {
    const data = await request<unknown>(path);
    return validate ? validate(data) : (data as T);
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.status >= 400 &&
      error.status < 500 &&
      error.status !== 408 &&
      error.status !== 429
    )
      throw error;
    console.warn(`[api] ${path} unavailable, using bundled content`, error);
    return local();
  }
}
