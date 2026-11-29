import { useState, type MouseEvent } from "react";
import { Drawer } from "@base-ui/react/drawer";
import { ChevronRight, Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { LiquidGlassButton } from "./LiquidGlass/Button";
import { useIsMobile } from "../hooks/useMediaQuery";
import { cn } from "../utils/cn";
import { preloadRoute } from "../utils/routePreload";

export interface NavItem {
  readonly path: string;
  readonly label: string;
}

interface MobileNavDrawerProps {
  readonly items: readonly NavItem[];
  readonly currentPath: string;
}

export function MobileNavDrawer({ items, currentPath }: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();

  const isOpen = open && isMobile;

  function preloadAllItems() {
    for (const item of items) {
      preloadRoute(item.path);
    }
  }

  function handleSpaNav(e: MouseEvent<HTMLElement>, path: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      setOpen(false);
      return;
    }
    e.preventDefault();
    setOpen(false);
    if (path !== location.pathname) {
      navigate(path);
    }
  }

  return (
    <div className="md:hidden">
      <Drawer.Root open={isOpen} onOpenChange={setOpen} swipeDirection="right">
        <Drawer.Trigger
          aria-label="Otvoriť menu"
          render={
            <LiquidGlassButton
              magnetic={false}
              onPointerEnter={preloadAllItems}
              onPointerDown={preloadAllItems}
              onFocus={preloadAllItems}
              onClick={preloadAllItems}
              className="size-11 border border-rule bg-white/85! text-ink! active:scale-95 focus-visible:ring-primary focus-visible:ring-offset-paper"
            />
          }
        >
          <Menu className="size-5" aria-hidden="true" />
        </Drawer.Trigger>

        <Drawer.Portal>
          <Drawer.Backdrop className="mobile-nav-backdrop" />
          <Drawer.Viewport className="mobile-nav-viewport">
            <Drawer.Popup className="mobile-nav-popup">
              <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <picture>
                    <source srcSet="/images/pompom-emblem.webp" type="image/webp" />
                    <img
                      src="/images/pompom-emblem.jpg"
                      alt=""
                      width={32}
                      height={32}
                      decoding="async"
                      className="size-8 rounded-full border border-rule bg-white object-contain p-0.5"
                    />
                  </picture>
                  <Drawer.Title className="font-display text-lg font-extrabold tracking-tight text-ink">
                    BONA
                  </Drawer.Title>
                </div>

                <Drawer.Close
                  aria-label="Zavrieť menu"
                  render={
                    <LiquidGlassButton
                      magnetic={false}
                      className="size-11 border border-rule bg-white/85! text-ink! active:scale-95 focus-visible:ring-primary focus-visible:ring-offset-paper"
                    />
                  }
                >
                  <X className="size-5" aria-hidden="true" />
                </Drawer.Close>
              </div>

              <Drawer.Description className="sr-only">
                Hlavná navigácia webu Mažoretky BONA
              </Drawer.Description>

              <Drawer.Content className="mobile-nav-drawer-content px-4 py-5">
                <nav
                  aria-label="Mobilná"
                  className="flex flex-col gap-2.5"
                >
                  {items.map((item) => {
                    const isActive = currentPath === item.path;
                    return (
                      <LiquidGlassButton
                        key={item.path}
                        href={item.path}
                        aria-current={isActive ? "page" : undefined}
                        magnetic={false}
                        roundedClass="rounded-2xl"
                        onPointerEnter={() => preloadRoute(item.path)}
                        onPointerDown={() => preloadRoute(item.path)}
                        onFocus={() => preloadRoute(item.path)}
                        onClick={(e) => handleSpaNav(e, item.path)}
                        innerClassName="justify-between px-4"
                        className={cn(
                          "min-h-12 w-full text-base font-bold transition-colors active:scale-98 focus-visible:ring-primary focus-visible:ring-offset-paper",
                          isActive
                            ? "bg-primary! text-white! shadow-sm hover:bg-primary-hover!"
                            : "border border-rule bg-white/85! text-ink! hover:bg-white!",
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className={cn(
                            "size-4 shrink-0",
                            isActive ? "text-white/80" : "text-ink-muted",
                          )}
                          aria-hidden="true"
                        />
                      </LiquidGlassButton>
                    );
                  })}
                </nav>
              </Drawer.Content>

              <div className="border-t border-rule px-5 pt-4 text-xs font-medium text-ink-muted">
                Mažoretky BONA · Považská Bystrica
              </div>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}
