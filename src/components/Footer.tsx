import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Link, useLocation } from "react-router";
import { LiquidGlassButton } from "./LiquidGlass/Button";
import { CLUB_CONTACT } from "../data/club";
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
  const shouldReduceMotion = useReducedMotion();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <footer className="border-t border-navy-border bg-navy text-white/85">
      <div className="mx-auto max-w-290 px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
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

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Mažoretkový súbor z Považskej Bystrice. Od roku 1999 reprezentujeme
              mesto na majstrovstvách Slovenska, Európy aj sveta.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Pätička" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">Stránky</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 sm:block sm:space-y-1.5">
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

          {/* Contact & Location */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Kontakt</h2>
            <div className="mt-3 space-y-1.5 text-sm text-white/65">
              <p className="text-white/85">{CLUB_CONTACT.organization}</p>
              <p>{CLUB_CONTACT.address}</p>
              <p className="pt-1">
                <a
                  href={`mailto:${CLUB_CONTACT.email}`}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded text-coral-soft underline-offset-4 transition-colors hover:text-white hover:underline sm:min-h-0 sm:py-0.5",
                    FOCUS_RING,
                  )}
                >
                  {CLUB_CONTACT.email}
                </a>
              </p>
              <p>
                <a
                  href={CLUB_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "inline-flex min-h-11 items-center rounded text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline sm:min-h-0 sm:py-0.5",
                    FOCUS_RING,
                  )}
                >
                  Instagram {CLUB_CONTACT.instagramHandle}
                  <span className="sr-only"> (otvorí sa v novom okne)</span>
                </a>
              </p>
            </div>
          </div>

          {/* Project */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">O projekte</h2>
            <div className="mt-3 space-y-2 text-sm text-white/65">
              <p>Projekt z predmetu Manažérske hry a simulácie</p>
              <p className="text-white/70">
                Simulácia triedenia 16 kartičiek Scene2Model s robotickou rukou.
              </p>
              <p className="pt-1">
                <Link
                  to="/hra"
                  onPointerEnter={() => preloadRoute("/hra")}
                  onPointerDown={() => preloadRoute("/hra")}
                  onFocus={() => preloadRoute("/hra")}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded text-coral-soft underline-offset-4 transition-colors hover:text-white hover:underline sm:min-h-0 sm:py-0.5",
                    FOCUS_RING,
                  )}
                >
                  Spustiť simuláciu →
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Grounded Bottom Bar */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-navy-border pt-6 text-xs text-white/70">
          <p>Mažoretky BONA · Považská Bystrica · Od roku 1999</p>
          <LiquidGlassButton
            variant="filled"
            tint="var(--color-navy-border)"
            ariaLabel="Späť hore"
            onClick={scrollToTop}
            className="size-11 shrink-0 focus-visible:ring-coral-soft focus-visible:ring-offset-navy"
          >
            <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </LiquidGlassButton>
        </div>
      </div>
    </footer>
  );
}
