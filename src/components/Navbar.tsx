import { Link, useLocation, useNavigate } from "react-router";
import { DraggableTabs, DraggableTab } from "./LiquidGlass/DraggableTabs";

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
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2.5 text-[#181A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0182E] focus-visible:ring-offset-2 rounded-full pr-1"
        >
          <img
            src="/images/pompom-emblem.jpg"
            alt=""
            className="size-8 rounded-full object-contain"
          />
          <span className="text-lg font-extrabold tracking-tight sm:text-xl">
            BONA
          </span>
        </Link>

        <nav aria-label="Hlavná navigácia" className="min-w-0">
          <DraggableTabs
            layoutId="bona-main-nav"
            value={currentPath}
            onChange={(val) => {
              const target = String(val);
              if (target !== location.pathname) {
                navigate(target);
              }
            }}
            variant="capsule"
            role={null}
            className="items-center gap-1 sm:gap-1.5"
          >
            {NAV_ITEMS.map((item) => (
              <DraggableTab
                key={item.path}
                value={item.path}
                className="px-3 py-1.5 text-xs font-semibold text-[#181A27] hover:text-[#C0182E] sm:px-4 sm:py-2 sm:text-sm whitespace-nowrap"
                activeClassName="text-white hover:text-white"
              >
                {item.label}
              </DraggableTab>
            ))}
          </DraggableTabs>
        </nav>
      </div>
    </header>
  );
}
