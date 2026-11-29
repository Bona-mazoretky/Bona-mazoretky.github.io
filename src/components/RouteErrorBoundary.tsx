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
        variant="tinted"
        tint="var(--color-surface)"
        roundedClass="rounded-2xl"
        className="w-full max-w-md p-8"
        innerClassName="flex flex-col items-center gap-4 text-center"
      >
        <div className="space-y-2">
          <p className="text-xs font-medium text-primary">Mažoretky BONA</p>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">
            {isChunkError
              ? "Dostupná nová verzia"
              : "Stránku sa nepodarilo načítať"}
          </h1>
          <p className="text-sm leading-relaxed text-ink-muted">{description}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <LiquidGlassButton
            type="button"
            variant="filled"
            onClick={() => window.location.reload()}
            roundedClass="rounded-full"
            innerClassName="flex items-center gap-2 px-5 py-3 text-sm font-medium"
          >
            <RefreshCw className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Obnoviť stránku
          </LiquidGlassButton>

          <LiquidGlassButton
            href="/"
            roundedClass="rounded-full"
            innerClassName="flex items-center gap-2 px-5 py-3 text-sm font-medium"
          >
            <Home className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Späť na úvod
          </LiquidGlassButton>
        </div>
      </StaticGlass>
    </div>
  );
}
