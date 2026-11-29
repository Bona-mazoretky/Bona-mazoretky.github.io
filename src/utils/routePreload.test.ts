import { afterEach, describe, expect, it, vi } from "vitest";

const { prefetchMock } = vi.hoisted(() => ({
  prefetchMock: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("quicklink", () => ({
  prefetch: prefetchMock,
}));

import { isConnectionConstrained } from "./connection";
import { prefetchAsset, resetQuicklinkCacheForTest } from "./quicklink";
import { preloadRoute, resetPreloadCacheForTest } from "./routePreload";

describe("quicklink & routePreload", () => {
  afterEach(() => {
    prefetchMock.mockClear();
    resetQuicklinkCacheForTest();
    resetPreloadCacheForTest();
    vi.unstubAllGlobals();
  });

  it("prefetches an asset only once per url via quicklink", () => {
    prefetchAsset("/images/club-parade.webp");
    prefetchAsset("/images/club-parade.webp");

    expect(prefetchMock).toHaveBeenCalledTimes(1);
    expect(prefetchMock).toHaveBeenCalledWith("/images/club-parade.webp");
  });

  it("uses quicklink for background route preload and deduplicates trailing slash", () => {
    preloadRoute("/o-klube", false);
    preloadRoute("/o-klube/", false);

    expect(prefetchMock).toHaveBeenCalledTimes(1);
    expect(prefetchMock).toHaveBeenCalledWith("/images/club-parade.webp");
  });

  it("warms and decodes image bitmap once on immediate intent without duplicating quicklink", () => {
    const decodeMock = vi.fn().mockResolvedValue(undefined);
    const createdSrcs: string[] = [];

    class MockImage {
      private _src = "";
      decoding = "";
      decode = decodeMock;
      get src() {
        return this._src;
      }
      set src(value: string) {
        this._src = value;
        createdSrcs.push(value);
      }
    }

    vi.stubGlobal("Image", MockImage);

    preloadRoute("/o-klube", true);
    preloadRoute("/o-klube", false);

    expect(createdSrcs).toEqual(["/images/club-parade.webp"]);
    expect(decodeMock).toHaveBeenCalledTimes(1);
    expect(prefetchMock).not.toHaveBeenCalled();
  });

  it("detects constrained connections (saveData, slow-2g, 2g)", () => {
    vi.stubGlobal("navigator", { connection: { saveData: true } });
    expect(isConnectionConstrained()).toBe(true);

    vi.stubGlobal("navigator", { connection: { effectiveType: "2g" } });
    expect(isConnectionConstrained()).toBe(true);

    vi.stubGlobal("navigator", {
      connection: { effectiveType: "4g", saveData: false },
    });
    expect(isConnectionConstrained()).toBe(false);
  });
});
