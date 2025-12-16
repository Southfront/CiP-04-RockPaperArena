// export const BACKEND_URL = "http://localhost:8080/api";
export const BACKEND_URL = "/api";

export const fetchFromBackend = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const res = await fetch(`${BACKEND_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(
      `Backend error (${res.status}): ${errorText || res.statusText}`
    );
  }

  const text = await res.text();
  return text ? JSON.parse(text) : ({} as T);
};
