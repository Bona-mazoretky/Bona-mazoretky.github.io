import { type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { LiquidGlassButton } from "./LiquidGlass/Button";
import { MobileNavDrawer, type NavItem } from "./MobileNavDrawer";
import { cn } from "../utils/cn";
import { preloadRoute } from "../utils/routePreload";

const NAV_ITEMS: readonly NavItem[] = [
  { path: "/", label: "Úvod" },
  { path: "/o-klube", label: "O klube" },
  { path: "/uspechy", label: "Úspechy" },
  { path: "/hra", label: "Hra" },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = NAV_ITEMS.some((item) => item.path === location.pathname)
    ? location.pathname
    : "/";

  function handleSpaNav(e: MouseEvent<HTMLElement>, path: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (path !== location.pathname) {
      navigate(path);
    }
  }

  return (
    <header className="site-header sticky top-0 z-50 border-b border-rule bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-290 items-center justify-between gap-2 px-4 sm:h-18 sm:gap-4 sm:px-6">
        <Link
          to="/"
          onPointerEnter={() => preloadRoute("/")}
          onPointerDown={() => preloadRoute("/")}
          onFocus={() => preloadRoute("/")}
          className="inline-flex shrink-0 items-center gap-2 rounded-full pr-1 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <picture>
            <source srcSet="/images/pompom-emblem.webp" type="image/webp" />
            <img
              src="/images/pompom-emblem.jpg"
              alt=""
              width={32}
              height={32}
              decoding="async"
              className="size-7 rounded-full border border-rule bg-white object-contain p-0.5 sm:size-8"
            />
          </picture>
          <span className="font-display inline-flex items-baseline gap-1 text-lg font-extrabold tracking-tight sm:text-xl">
            <span>Mažoretky</span>
            <span className="italic text-primary">BONA</span>
          </span>
        </Link>

        <nav
          aria-label="Hlavná"
          className="hidden items-center gap-2 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <LiquidGlassButton
                key={item.path}
                href={item.path}
                aria-current={isActive ? "page" : undefined}
                magneticStrength={0.015}
                onPointerEnter={() => preloadRoute(item.path)}
                onPointerDown={() => preloadRoute(item.path)}
                onFocus={() => preloadRoute(item.path)}
                onClick={(e) => handleSpaNav(e, item.path)}
                className={cn(
                  "px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors focus-visible:ring-primary focus-visible:ring-offset-paper",
                  isActive
                    ? "bg-primary! text-white! shadow-sm hover:bg-primary-hover!"
                    : "border border-rule bg-white/80! text-ink! hover:bg-white!",
                )}
              >
                {item.label}
              </LiquidGlassButton>
            );
          })}
        </nav>

        <MobileNavDrawer items={NAV_ITEMS} currentPath={currentPath} />
      </div>
    </header>
  );
}
