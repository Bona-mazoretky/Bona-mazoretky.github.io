import { Link, useLocation } from "react-router";
import { cn } from "../utils/cn";
import { preloadRoute } from "../utils/routePreload";

const FOOTER_NAV = [
  { path: "/", label: "Úvod" },
  { path: "/o-klube", label: "O klube" },
  { path: "/uspechy", label: "Úspechy" },
  { path: "/hra", label: "Hra" },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-soft focus-visible:ring-offset-2 focus-visible:ring-offset-navy";

export function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="border-t border-navy-border bg-navy text-white/85">
      <div className="mx-auto max-w-290 px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 sm:gap-8">
          <div className="sm:col-span-6">
            <Link
              to="/"
              onPointerEnter={() => preloadRoute("/")}
              onPointerDown={() => preloadRoute("/")}
              onFocus={() => preloadRoute("/")}
              className={cn(
                "inline-flex items-center gap-2.5 rounded-full pr-1 text-white transition-opacity hover:opacity-90",
                FOCUS_RING,
              )}
            >
              <picture>
                <source srcSet="/images/pompom-emblem.webp" type="image/webp" />
                <img
                  src="/images/pompom-emblem.jpg"
                  alt=""
                  width={32}
                  height={32}
                  decoding="async"
                  className="size-8 rounded-full border border-navy-border bg-white object-contain p-1"
                />
              </picture>
              <span className="font-display inline-flex items-baseline gap-1 text-lg font-semibold tracking-tight">
                <span>Mažoretky</span>
                <span className="italic text-coral-soft">BONA</span>
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
              Mažoretkový súbor z Považskej Bystrice. Prehľad činnosti klubu,
              súťažných úspechov a interaktívna triediaca hra.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:col-span-6 sm:justify-items-end">
            <nav aria-label="Pätička">
              <h2 className="text-sm font-semibold text-white">Stránky</h2>
              <ul className="mt-2.5 space-y-0.5 sm:mt-3 sm:space-y-1.5">
                {FOOTER_NAV.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        aria-current={isActive ? "page" : undefined}
                        onPointerEnter={() => preloadRoute(item.path)}
                        onPointerDown={() => preloadRoute(item.path)}
                        onFocus={() => preloadRoute(item.path)}
                        className={cn(
                          "inline-flex min-h-11 items-center rounded text-sm underline-offset-4 transition-colors hover:text-white hover:underline sm:min-h-0 sm:py-0.5",
                          isActive
                            ? "font-medium text-white"
                            : "text-white/75",
                          FOCUS_RING,
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold text-white">O projekte</h2>
              <div className="mt-3 space-y-2 text-sm text-white/60">
                <p>Považská Bystrica</p>
                <p>Projekt z predmetu Manažérske hry a simulácie</p>
                <p>
                  <Link
                    to="/o-klube"
                    onPointerEnter={() => preloadRoute("/o-klube")}
                    onPointerDown={() => preloadRoute("/o-klube")}
                    onFocus={() => preloadRoute("/o-klube")}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded text-coral-soft underline-offset-4 transition-colors hover:text-white hover:underline sm:min-h-0 sm:py-0.5",
                      FOCUS_RING,
                    )}
                  >
                    Tréningy a kontakt →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
