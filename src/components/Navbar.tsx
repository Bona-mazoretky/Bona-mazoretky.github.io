import { Link, useLocation, useNavigate } from "react-router";
import { LiquidGlassButton } from "./LiquidGlass/Button";
import { cn } from "../utils/cn";

const NAV_ITEMS = [
  { path: "/", label: "Úvod" },
  { path: "/o-klube", label: "O klube" },
  { path: "/uspechy", label: "Úspechy" },
  { path: "/hra", label: "Hra" },
] as const;

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = NAV_ITEMS.some((item) => item.path === location.pathname)
    ? location.pathname
    : "/";

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E2DC] bg-[#FAFAF8]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1160px] items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2 rounded-full pr-1 text-[#11131C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0182E] focus-visible:ring-offset-2"
        >
          <img
            src="/images/pompom-emblem.jpg"
            alt=""
            className="size-7 rounded-full border border-[#E4E2DC] bg-white object-contain p-0.5 sm:size-8"
          />
          <span className="font-display text-lg font-extrabold tracking-tight sm:text-xl">
            BONA
          </span>
        </Link>

        <nav
          aria-label="Hlavná navigácia"
          className="flex items-center gap-1 sm:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <LiquidGlassButton
                key={item.path}
                aria-current={isActive ? "page" : undefined}
                magneticStrength={0.015}
                onClick={() => {
                  if (item.path !== location.pathname) {
                    navigate(item.path);
                  }
                }}
                className={cn(
                  "px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap transition-colors sm:px-4 sm:py-2 sm:text-sm focus-visible:ring-[#C0182E] focus-visible:ring-offset-[#FAFAF8]",
                  isActive
                    ? "!bg-[#C0182E] hover:!bg-[#9E1023] !text-white shadow-[0_2px_10px_rgba(192,24,46,0.28)]"
                    : "!bg-white/80 hover:!bg-white !text-[#11131C] border border-[#E4E2DC]",
                )}
              >
                {item.label}
              </LiquidGlassButton>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
