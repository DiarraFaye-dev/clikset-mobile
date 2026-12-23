// expo-router let screens push `{ pathname, params }` and it filled the dynamic
// segment from `params` while turning the rest into a query string. Next's router
// only takes a URL, so every screen builds its query string with this helper.
export function buildQuery(params: Record<string, string | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") search.set(key, value);
  }
  const query = search.toString();
  return query ? `?${query}` : "";
}
