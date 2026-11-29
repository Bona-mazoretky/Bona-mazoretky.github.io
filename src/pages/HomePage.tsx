import { type MouseEvent } from "react";
import { ArrowRight, Bot, Trophy, Users } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { InteractiveGlass } from "../components/LiquidGlass/Glass";
import { LiquidGlassButton } from "../components/LiquidGlass/Button";
import { ThreadsBackground } from "../components/ThreadsBackground";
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
        <div className="relative z-10 mx-auto grid max-w-290 grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-home-hero lg:gap-12">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-1.02 tracking-tighter-display text-ink sm:text-5xl lg:text-6xl">
              Mažoretky <span className="italic text-primary">BONA</span>
              <span className="mt-1.5 block text-2xl font-bold tracking-snug text-ink/75 sm:text-3xl">
                Považská Bystrica
              </span>
            </h1>

            <p className="mt-5 max-w-46ch text-base leading-relaxed text-ink-muted">
              Od roku 1999 reprezentujeme Považskú Bystricu na majstrovstvách
              Slovenska, Európy aj sveta. Spoznajte náš súbor, výsledky a
              vyskúšajte si interaktívnu simuláciu robotickej ruky.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LiquidGlassButton
                href="/hra"
                onPointerEnter={() => preloadRoute("/hra")}
                onPointerDown={() => preloadRoute("/hra")}
                onFocus={() => preloadRoute("/hra")}
                onClick={(e) => handleSpaNav(e, "/hra")}
                className="inline-flex min-h-11 items-center justify-center bg-primary! hover:bg-primary-hover! text-white! px-6 py-3 text-sm font-bold focus-visible:ring-primary focus-visible:ring-offset-paper"
              >
                <span className="inline-flex items-center gap-2">
                  Spustiť hru
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </LiquidGlassButton>

              <LiquidGlassButton
                href="/o-klube"
                onPointerEnter={() => preloadRoute("/o-klube")}
                onPointerDown={() => preloadRoute("/o-klube")}
                onFocus={() => preloadRoute("/o-klube")}
                onClick={(e) => handleSpaNav(e, "/o-klube")}
                className="inline-flex min-h-11 items-center justify-center bg-white! hover:bg-paper-warm! text-ink! border border-ink px-6 py-3 text-sm font-bold focus-visible:ring-ink focus-visible:ring-offset-paper"
              >
                O klube
              </LiquidGlassButton>
            </div>

            <div className="font-mono-tech mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule pt-4 text-xs font-bold text-ink-muted">
              <span>Založené 1999</span>
              <span>Majsterky sveta 2024</span>
              <span className="text-primary">CVČ Považská Bystrica</span>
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
                decoding="async"
                className="aspect-video w-full object-cover object-center"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Asymmetric Editorial Spread */}
      <section className="mx-auto max-w-290 px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-2 border-b border-rule pb-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Čo tu <span className="italic text-primary">nájdete</span>
          </h2>
          <p className="text-sm text-ink-muted">
            Súbor, medailové výsledky a interaktívna simulácia.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Spotlight: Robotic Arm Game */}
          <InteractiveGlass
            as="article"
            roundedClass="rounded-2xl"
            springScale
            magnetic
            magneticStrength={0.012}
            className="relative w-full bg-ink! p-6 text-white! sm:p-8 lg:col-span-6"
            innerClassName="flex h-full flex-col justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
                <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-bold text-white/80">
                  <Bot className="size-4 text-sun" aria-hidden="true" />
                  [ ROBOTICKÁ RUKA · S2M ]
                </span>
                <span className="font-mono-tech text-xs font-bold text-sun">
                  16 KARIET
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-extrabold leading-1.12 tracking-snug text-white sm:text-3xl">
                Zaraď 16 kartičiek s{" "}
                <span className="italic text-sun">robotickou rukou</span>
              </h3>
              <p className="mt-3 max-w-48ch text-sm leading-relaxed text-white/75 sm:text-base">
                Rovnaký princíp ako na cvičení: každá kartička nesie značku
                Scene2Model, robotická ruka ju naskenuje, uchopí prísavkou a
                odloží do jednej zo 4 kategórií.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
              <span className="font-mono-tech text-xs font-bold text-white/70">
                MANUÁLNY AJ AUTO REŽIM · 4 KATEGÓRIE
              </span>

              <Link
                to="/hra"
                onPointerEnter={() => preloadRoute("/hra")}
                onPointerDown={() => preloadRoute("/hra")}
                onFocus={() => preloadRoute("/hra")}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-hover stretched-link after:rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <span>Hrať simuláciu</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </InteractiveGlass>

          {/* Right Editorial Column: Achievements + Club */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <InteractiveGlass
              as="article"
              roundedClass="rounded-2xl"
              springScale
              magnetic
              magneticStrength={0.012}
              className="relative w-full flex-1 bg-blush! p-6 transition-colors sm:p-7"
              innerClassName="flex h-full flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-extrabold tracking-snug text-ink">
                    Úspechy a <span className="italic text-primary">tituly</span>
                  </h3>
                  <p className="mt-2 max-w-40ch text-sm leading-relaxed text-ink-muted">
                    Medailové umiestnenia z majstrovstiev Slovenska, Európy aj
                    sveta — od Púchova cez Liberec až po Kapské Mesto.
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="font-display block text-4xl font-extrabold italic leading-none tracking-tighter-display text-primary sm:text-5xl">
                    14
                  </span>
                  <span className="font-mono-tech mt-1 block text-micro font-bold text-oxblood/70">
                    MEDAILÍ
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-primary/15 pt-4">
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-bold text-oxblood/75">
                  <Trophy className="size-3.5 text-primary" aria-hidden="true" />
                  2006 – 2024
                </span>
                <Link
                  to="/uspechy"
                  onPointerEnter={() => preloadRoute("/uspechy")}
                  onPointerDown={() => preloadRoute("/uspechy")}
                  onFocus={() => preloadRoute("/uspechy")}
                  className="inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-primary hover:text-primary-hover stretched-link after:rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-blush"
                >
                  <span>Zobraziť výsledky</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </InteractiveGlass>

            <InteractiveGlass
              as="article"
              roundedClass="rounded-2xl"
              springScale
              magnetic
              magneticStrength={0.012}
              className="relative w-full flex-1 border border-rule bg-white! p-6 transition-colors hover:border-ink/30 sm:p-7"
              innerClassName="flex h-full flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-extrabold tracking-snug text-ink">
                    O klube <span className="italic">BONA</span>
                  </h3>
                  <p className="mt-2 max-w-40ch text-sm leading-relaxed text-ink-muted">
                    Vedúca Mgr. Elena Martinková, 5 tréneriek, 4 vekové
                    kategórie a informácie o tréningoch v CVČ.
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="font-display block text-4xl font-extrabold italic leading-none tracking-tighter-display text-ink sm:text-5xl">
                    25+
                  </span>
                  <span className="font-mono-tech mt-1 block text-micro font-bold text-ink-muted">
                    ROKOV
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-rule pt-4">
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-bold text-ink-muted">
                  <Users className="size-3.5 text-primary" aria-hidden="true" />
                  4 KATEGÓRIE · 5 TRÉNERIEK
                </span>
                <Link
                  to="/o-klube"
                  onPointerEnter={() => preloadRoute("/o-klube")}
                  onPointerDown={() => preloadRoute("/o-klube")}
                  onFocus={() => preloadRoute("/o-klube")}
                  className="inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-primary hover:text-primary-hover stretched-link after:rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <span>Spoznajte súbor</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </InteractiveGlass>
          </div>
        </div>
      </section>
    </div>
  );
}
