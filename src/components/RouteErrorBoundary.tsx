import { useEffect } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";
import { RefreshCw, Home } from "lucide-react";
import { LiquidGlassButton } from "./LiquidGlass/Button";
import { StaticGlass } from "./LiquidGlass/StaticGlass";
import { attemptChunkReload, isChunkLoadError } from "../utils/chunkRecovery";

/**
 * Route-level error boundary that auto-reloads once on stale chunk failures
 * and otherwise renders a branded fallback card.
 */
export function RouteErrorBoundary() {
  const error = useRouteError();
  const isChunkError = isChunkLoadError(error);

  useEffect(() => {
    if (isChunkError) {
      attemptChunkReload();
    }
  }, [isChunkError]);

  let description = "Pri načítaní stránky nastala neočakávaná chyba.";
  if (isChunkError) {
    description =
      "Stránka bola medzitým aktualizovaná. Obnovte prehliadač pre načítanie najnovšej verzie.";
  } else if (isRouteErrorResponse(error) && error.status === 404) {
    description = "Požadovaná stránka sa nenašla.";
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-canvas px-4 py-12 text-navy">
      <StaticGlass
        roundedClass="rounded-3xl"
        className="w-full max-w-md bg-white/80 p-8 shadow-sm"
        innerClassName="flex flex-col items-center text-center gap-5"
      >
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold tracking-widest text-crimson uppercase">
            Mažoretky BONA
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy">
            {isChunkError ? "Dostupná nová verzia" : "Ups, niečo sa pokazilo"}
          </h1>
          <p className="text-sm leading-relaxed text-navy/75">{description}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <LiquidGlassButton
            type="button"
            onClick={() => window.location.reload()}
            roundedClass="rounded-full"
            className="bg-crimson text-white"
            innerClassName="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Obnoviť stránku
          </LiquidGlassButton>

          <LiquidGlassButton
            href="/"
            roundedClass="rounded-full"
            className="bg-white/75 text-navy"
            innerClassName="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
          >
            <Home className="size-4" aria-hidden="true" />
            Späť na úvod
          </LiquidGlassButton>
        </div>
      </StaticGlass>
    </div>
  );
}
