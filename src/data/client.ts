export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:4000/v1.0/trading-journal/web";

export async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    if (res.status === 404) return null as T;
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}
