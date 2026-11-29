import { prefetch } from "quicklink";

const prefetchedSet = new Set<string>();
const decodedImages = new Map<string, HTMLImageElement>();

/**
 * Decodes an image into the browser's in-memory bitmap cache so switching routes
 * paints it on the first frame (including on Safari where <link rel="prefetch">
 * is unsupported and Quicklink falls back to no-cors fetch).
 */
export function warmImageBitmap(url: string): void {
  if (!url || typeof Image === "undefined" || decodedImages.has(url)) return;

  prefetchedSet.add(url);
  const img = new Image();
  img.decoding = "async";
  decodedImages.set(url, img);
  img.src = url;

  if (typeof img.decode === "function") {
    img.decode().catch(() => {
      // Allow retry if decoding failed due to a transient error
      decodedImages.delete(url);
      prefetchedSet.delete(url);
    });
  }
}

/**
 * Prefetch a static asset or URL using Quicklink's low-priority scheduler.
 * Automatically deduplicates and respects browser Data Saver / 2g settings.
 */
export function prefetchAsset(url: string): void {
  if (!url || prefetchedSet.has(url)) return;
  prefetchedSet.add(url);

  void prefetch(url)
    .then(() => {
      warmImageBitmap(url);
    })
    .catch(() => {
      prefetchedSet.delete(url);
    });
}

export function resetQuicklinkCacheForTest(): void {
  prefetchedSet.clear();
  decodedImages.clear();
}
