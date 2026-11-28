import { describe, expect, it, vi } from "vitest";
import {
  attemptChunkReload,
  isChunkLoadError,
  RELOAD_COOLDOWN_MS,
} from "./chunkRecovery";

function createMemoryStorage(initial: Record<string, string> = {}) {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

describe("isChunkLoadError", () => {
  it("detects Vite/browser dynamic import fetch failures", () => {
    expect(
      isChunkLoadError(
        new TypeError(
          "Failed to fetch dynamically imported module: https://bona-mazoretky.github.io/assets/GamePage-CNScvay4.js",
        ),
      ),
    ).toBe(true);
    expect(
      isChunkLoadError(new Error("Importing a module script failed.")),
    ).toBe(true);
    expect(
      isChunkLoadError(new Error("ChunkLoadError: Loading chunk 42 failed.")),
    ).toBe(true);
  });

  it("returns false for unrelated errors and non-Error values", () => {
    expect(isChunkLoadError(new Error("Unexpected null value"))).toBe(false);
    expect(isChunkLoadError("Failed to fetch dynamically imported module")).toBe(
      false,
    );
    expect(isChunkLoadError(null)).toBe(false);
  });
});

describe("attemptChunkReload", () => {
  it("reloads once and suppresses repeat reloads within the cooldown window", () => {
    const storage = createMemoryStorage();
    const reload = vi.fn();

    expect(attemptChunkReload(storage, reload, 1000)).toBe(true);
    expect(reload).toHaveBeenCalledTimes(1);

    expect(attemptChunkReload(storage, reload, 1000 + RELOAD_COOLDOWN_MS - 1)).toBe(
      false,
    );
    expect(reload).toHaveBeenCalledTimes(1);

    expect(attemptChunkReload(storage, reload, 1000 + RELOAD_COOLDOWN_MS)).toBe(
      true,
    );
    expect(reload).toHaveBeenCalledTimes(2);
  });

  it("still reloads when storage throws", () => {
    const throwingStorage = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("SecurityError");
      },
    };
    const reload = vi.fn();

    expect(attemptChunkReload(throwingStorage, reload, 5000)).toBe(true);
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
