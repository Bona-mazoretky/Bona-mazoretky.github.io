const RELOAD_STORAGE_KEY = "bona:chunk-reload-ts";

export const RELOAD_COOLDOWN_MS = 10_000;

const CHUNK_ERROR_PATTERNS = [
  "failed to fetch dynamically imported module",
  "importing a module script failed",
  "error loading dynamically imported module",
  "loading chunk",
  "chunkloaderror",
];

/**
 * Returns true when an error represents a failed dynamic module / chunk load,
 * typically caused by stale cached HTML pointing to superseded hashed assets.
 */
export function isChunkLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }

  const haystack = `${error.name} ${error.message}`.toLowerCase();
  return CHUNK_ERROR_PATTERNS.some((pattern) => haystack.includes(pattern));
}

/**
 * Reloads the current page at most once within `RELOAD_COOLDOWN_MS` to pick up
 * a newly deployed asset manifest. Returns true if a reload was initiated.
 */
export function attemptChunkReload(
  storage: Pick<Storage, "getItem" | "setItem"> | null = getSessionStorage(),
  reload: () => void = () => window.location.reload(),
  now: number = Date.now(),
): boolean {
  if (storage) {
    try {
      const lastReloadRaw = storage.getItem(RELOAD_STORAGE_KEY);
      const lastReloadTs = lastReloadRaw ? Number(lastReloadRaw) : Number.NaN;
      if (Number.isFinite(lastReloadTs) && now - lastReloadTs < RELOAD_COOLDOWN_MS) {
        return false;
      }
      storage.setItem(RELOAD_STORAGE_KEY, String(now));
    } catch {
      // Ignore storage access errors (e.g. private browsing restrictions)
    }
  }

  reload();
  return true;
}

function getSessionStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}
