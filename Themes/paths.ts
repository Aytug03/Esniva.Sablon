type OfflineData = {
  images: Record<string, string>;
  metrics: typeof import("./public/metrics.json");
};
export const offline = (
  globalThis as typeof globalThis & {
    __esnivaOffline?: OfflineData;
  }
).__esnivaOffline;

export function asset(path: string) {
  return offline?.images[path] ?? path;
}

export function currentRoute() {
  if (!offline) return location.pathname + location.search;
  return location.hash.startsWith("#/") ? location.hash.slice(1) : "/";
}

export function pageLink(path: string) {
  if (!offline) return path;
  // A different query opens a new document when switching between apps.
  return path === "/" ? "?home" : "?store=" + path.split("/")[1] + "#" + path;
}

export function historyLink(path: string) {
  return offline ? "#" + path : path;
}
