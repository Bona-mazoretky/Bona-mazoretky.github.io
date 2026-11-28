import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const ROUTE_TITLES: Readonly<Record<string, string>> = {
  "/": "Mažoretky BONA · Považská Bystrica",
  "/o-klube": "O klube | Mažoretky BONA",
  "/uspechy": "Úspechy a tituly | Mažoretky BONA",
  "/hra": "Simulácia robotickej ruky | Mažoretky BONA",
};

export function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title =
      ROUTE_TITLES[pathname] ?? "Mažoretky BONA · Považská Bystrica";
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAFAF8] text-[#11131C]">
      <a href="#main-content" className="skip-link">
        Preskočiť na hlavný obsah
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
