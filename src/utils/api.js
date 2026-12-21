// Base URL of the admin API (Laravel app at admin.fatimaamir.com).
// Override with VITE_API_URL in a local .env file when testing against another server.
export const API_URL = (import.meta.env.VITE_API_URL || "https://admin.fatimaamir.com/api").replace(/\/$/, "");

export async function apiGet(path, { signal } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
    signal,
  });
  if (!res.ok) {
    const err = new Error(`Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// Laravel returns either a plain array or { data: [...] } (resources / pagination).
export const unwrap = (json) => (Array.isArray(json) ? json : json?.data ?? json);
