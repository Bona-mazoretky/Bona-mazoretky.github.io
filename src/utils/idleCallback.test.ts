import { afterEach, describe, expect, it, vi } from "vitest";
import { cancelIdle, requestIdle } from "./idleCallback";

describe("idleCallback", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("falls back to setTimeout when requestIdleCallback is unavailable", () => {
    vi.useFakeTimers();
    vi.stubGlobal("window", {
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
    });
    const callback = vi.fn();

    const id = requestIdle(callback, { timeout: 1000 });
    expect(id).toBeTruthy();
    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback.mock.calls[0]?.[0]).toMatchObject({
      didTimeout: expect.any(Boolean),
    });
    expect(typeof callback.mock.calls[0]?.[0].timeRemaining()).toBe("number");
  });

  it("cancels a pending fallback timer with cancelIdle", () => {
    vi.useFakeTimers();
    vi.stubGlobal("window", {
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
    });
    const callback = vi.fn();

    const id = requestIdle(callback);
    cancelIdle(id);
    vi.advanceTimersByTime(10);

    expect(callback).not.toHaveBeenCalled();
  });
});
