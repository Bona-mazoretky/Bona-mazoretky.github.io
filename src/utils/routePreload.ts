import { isConnectionConstrained } from "./connection";
import { cancelIdle, requestIdle } from "./idleCallback";
import { prefetchAsset, warmImageBitmap } from "./quicklink";

export const loadClubPage = () => import("../pages/ClubPage");
export const loadAchievementsPage = () => import("../pages/AchievementsPage");
export const loadGamePage = () => import("../pages/GamePage");

const ROUTE_LOADERS: Readonly<Record<string, () => Promise<unknown>>> = {
  "/o-klube": loadClubPage,
  "/uspechy": loadAchievementsPage,
  "/hra": loadGamePage,
};

const ROUTE_IMAGES: Readonly<Record<string, readonly string[]>> = {
  "/": ["/images/hero-banner.webp"],
  "/o-klube": ["/images/club-parade.webp"],
};

const preloadedRoutes = new Set<string>();

function normalizePath(path: string): string {
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path;
}

/**
 * Prefetches a route's lazy JS chunk and any hero/above-the-fold images via Quicklink.
 * Pass `immediate = true` on direct user intent (hover, focus, pointerdown) to warm
 * the in-memory image bitmap immediately.
 */
export function preloadRoute(path: string, immediate = true): void {
  const normalized = normalizePath(path);

  const images = ROUTE_IMAGES[normalized];
  if (images) {
    for (const src of images) {
      if (immediate) {
        warmImageBitmap(src);
      } else {
        prefetchAsset(src);
      }
    }
  }

  const loader = ROUTE_LOADERS[normalized];
  if (!loader || preloadedRoutes.has(normalized)) {
    return;
  }

  preloadedRoutes.add(normalized);
  loader().catch(() => {
    // Allow retry if a transient network error occurred
    preloadedRoutes.delete(normalized);
  });
}

/**
 * Warms all subpage chunks and their images when the main thread is idle.
 * Skips background warming on constrained connections (slow-2g, 2g, or saveData).
 * Returns a cleanup callback to cancel pending idle work.
 */
export function preloadAllSubpagesIdle(): () => void {
  if (isConnectionConstrained()) {
    return () => {};
  }

  const idleId = requestIdle(
    () => {
      for (const path of Object.keys(ROUTE_LOADERS)) {
        preloadRoute(path, false);
      }
    },
    { timeout: 1500 },
  );

  return () => cancelIdle(idleId);
}

export function resetPreloadCacheForTest(): void {
  preloadedRoutes.clear();
}
