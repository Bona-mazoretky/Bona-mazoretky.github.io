import { type MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import { LiquidGlassButton } from "../components/LiquidGlass/Button";
import { StaticGlass } from "../components/LiquidGlass/StaticGlass";
import { ThreadsBackground } from "../components/ThreadsBackground";
import { ACHIEVEMENTS_LIST } from "../data/achievements";
import { preloadRoute } from "../utils/routePreload";

export function HomePage() {
  const navigate = useNavigate();

  function handleSpaNav(e: MouseEvent<HTMLElement>, path: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(path);
  }

  return (
    <div>
      {/* Editorial Asymmetric Hero */}
      <section className="relative overflow-hidden border-b border-rule bg-paper">
        <ThreadsBackground />
        <div className="relative z-10 mx-auto grid max-w-290 grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-home-hero lg:gap-12">
          <div>
            <h1 className="font-display text-hero font-semibold leading-1.02 tracking-tighter-display text-ink">
              Mažoretky <span className="italic text-primary">BONA</span>
              <span className="mt-2 block text-2xl font-medium tracking-snug text-ink/75 sm:text-3xl">
                Považská Bystrica
              </span>
            </h1>

            <p className="mt-6 max-w-46ch text-base leading-relaxed text-ink-muted">
              Od roku 1999 reprezentujeme Považskú Bystricu na majstrovstvách
              Slovenska, Európy aj sveta. Spoznajte náš súbor, výsledky a
              vyskúšajte si interaktívnu simuláciu robotickej ruky.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LiquidGlassButton
                href="/hra"
                variant="filled"
                onPointerEnter={() => preloadRoute("/hra")}
                onPointerDown={() => preloadRoute("/hra")}
                onFocus={() => preloadRoute("/hra")}
                onClick={(e) => handleSpaNav(e, "/hra")}
                className="min-h-11 px-6 py-3 text-sm font-medium whitespace-nowrap focus-visible:ring-primary focus-visible:ring-offset-paper"
              >
                Spustiť hru
                <ArrowRight
                  className="size-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </LiquidGlassButton>

              <LiquidGlassButton
                href="/o-klube"
                onPointerEnter={() => preloadRoute("/o-klube")}
                onPointerDown={() => preloadRoute("/o-klube")}
                onFocus={() => preloadRoute("/o-klube")}
                onClick={(e) => handleSpaNav(e, "/o-klube")}
                className="min-h-11 px-6 py-3 text-sm font-medium whitespace-nowrap focus-visible:ring-ink focus-visible:ring-offset-paper"
              >
                O klube
              </LiquidGlassButton>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-primary">
            <picture>
              <source srcSet="/images/hero-banner.webp" type="image/webp" />
              <img
                src="/images/hero-banner.jpg"
                alt="BONA Majorettes Považská Bystrica"
                width={1376}
                height={768}
                fetchPriority="high"
                className="aspect-video w-full object-cover object-center"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Editorial Overview */}
      <section className="mx-auto max-w-290 px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-2 border-b border-rule pb-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Čo tu <span className="italic text-primary">nájdete</span>
          </h2>
          <p className="text-sm text-ink-muted">
            Súbor, medailové výsledky a interaktívna simulácia
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Spotlight: Robotic Arm Game */}
          <StaticGlass
            variant="filled"
            tint="var(--color-ink)"
            roundedClass="rounded-2xl"
            className="w-full p-6 sm:p-8 lg:col-span-6"
            innerClassName="flex h-full flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold leading-1.12 tracking-snug text-white sm:text-3xl">
                  Zaraď 16 kartičiek s{" "}
                  <span className="italic text-sun">robotickou rukou</span>
                </h3>
                <p className="mt-3 max-w-48ch text-sm leading-relaxed text-white/80 sm:text-base">
                  Rovnaký princíp ako na cvičení z predmetu Manažérske hry a
                  simulácie: každá kartička nesie značku Scene2Model, robotická
                  ruka ju naskenuje, uchopí prísavkou a odloží do jednej zo 4
                  kategórií.
                </p>
              </div>

              <div className="shrink-0 text-right">
                <span className="font-display block text-4xl font-semibold italic leading-none tracking-tighter-display tabular-nums text-sun sm:text-5xl">
                  16
                </span>
                <span className="mt-1 block text-xs font-medium text-white/70">
                  kariet
                </span>
              </div>
            </div>

            <p className="border-t border-white/12 pt-4 text-sm font-medium text-white/75">
              Manuálne triedenie aj automatická ukážka v štyroch kategóriách
            </p>
          </StaticGlass>

          {/* Right Editorial Column: Achievements + Club */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <StaticGlass
              variant="tinted"
              tint="var(--color-blush)"
              roundedClass="rounded-2xl"
              className="w-full flex-1 p-6 sm:p-8"
              innerClassName="flex h-full flex-col justify-center"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold tracking-snug text-ink">
                    Úspechy a <span className="italic text-primary">tituly</span>
                  </h3>
                  <p className="mt-2 max-w-40ch text-sm leading-relaxed text-ink-muted">
                    Medailové umiestnenia z majstrovstiev Slovenska, Európy aj
                    sveta, od Púchova cez Liberec až po Kapské Mesto (2006–2024).
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="font-display block text-4xl font-semibold italic leading-none tracking-tighter-display tabular-nums text-primary sm:text-5xl">
                    {ACHIEVEMENTS_LIST.length}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-oxblood/70">
                    medailí
                  </span>
                </div>
              </div>
            </StaticGlass>

            <StaticGlass
              variant="tinted"
              tint="var(--color-surface)"
              roundedClass="rounded-2xl"
              className="w-full flex-1 p-6 sm:p-8"
              innerClassName="flex h-full flex-col justify-center"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold tracking-snug text-ink">
                    O klube <span className="italic">BONA</span>
                  </h3>
                  <p className="mt-2 max-w-40ch text-sm leading-relaxed text-ink-muted">
                    Vedúca Mgr. Elena Martinková, 5 tréneriek, 4 vekové
                    kategórie a informácie o tréningoch v CVČ Považská Bystrica.
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="font-display block text-4xl font-semibold italic leading-none tracking-tighter-display tabular-nums text-ink sm:text-5xl">
                    25+
                  </span>
                  <span className="mt-1 block text-xs font-medium text-ink-muted">
                    rokov
                  </span>
                </div>
              </div>
            </StaticGlass>
          </div>
        </div>
      </section>
    </div>
  );
}
