import { type MouseEvent } from "react";
import { ArrowRight, Bot, Trophy, Users } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { InteractiveGlass } from "../components/LiquidGlass/Glass";
import { LiquidGlassButton } from "../components/LiquidGlass/Button";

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
      <section className="border-b border-[#E4E2DC] bg-[#FAFAF8]">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_1.15fr] lg:gap-12">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-[#11131C] sm:text-5xl lg:text-6xl">
              Mažoretky <span className="text-[#C0182E]">BONA</span>
              <span className="mt-1 block text-2xl font-bold text-[#11131C]/80 sm:text-3xl lg:text-3xl">
                Považská Bystrica
              </span>
            </h1>

            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#525866]">
              Od roku 1999 reprezentujeme Považskú Bystricu na majstrovstvách
              Slovenska, Európy aj sveta. Spoznajte náš súbor, výsledky a
              vyskúšajte si interaktívnu simuláciu robotickej ruky.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LiquidGlassButton
                href="/hra"
                onClick={(e) => handleSpaNav(e, "/hra")}
                className="inline-flex min-h-[44px] items-center justify-center !bg-[#C0182E] hover:!bg-[#9E1023] !text-white px-6 py-3 text-sm font-bold shadow-[0_6px_20px_rgba(192,24,46,0.28)] focus-visible:ring-[#C0182E] focus-visible:ring-offset-[#FAFAF8]"
              >
                <span className="inline-flex items-center gap-2">
                  Spustiť hru
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </LiquidGlassButton>

              <LiquidGlassButton
                href="/o-klube"
                onClick={(e) => handleSpaNav(e, "/o-klube")}
                className="inline-flex min-h-[44px] items-center justify-center !bg-white hover:!bg-[#F3F0EA] !text-[#11131C] border border-[#11131C] px-6 py-3 text-sm font-bold focus-visible:ring-[#11131C] focus-visible:ring-offset-[#FAFAF8]"
              >
                O klube
              </LiquidGlassButton>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E4E2DC] pt-5 text-xs font-semibold text-[#525866] sm:text-sm">
              <span>Založené 1999</span>
              <span className="text-[#C0182E]" aria-hidden="true">
                /
              </span>
              <span>Majsterky sveta 2024</span>
              <span className="text-[#C0182E]" aria-hidden="true">
                /
              </span>
              <span>CVČ Považská Bystrica</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-[#11131C]/10 bg-[#C0182E] shadow-[0_24px_60px_rgba(17,19,28,0.14)]">
            <img
              src="/images/hero-banner.jpg"
              alt="BONA Majorettes Považská Bystrica"
              className="aspect-[16/9] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Asymmetric Editorial Spread (No 3 identical SaaS cards) */}
      <section className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-[#11131C] sm:text-4xl">
            Čo tu nájdete
          </h2>
          <p className="text-sm text-[#525866]">
            Súbor, medailové výsledky a interaktívna simulácia.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Spotlight: Robotic Arm Game */}
          <InteractiveGlass
            as="article"
            roundedClass="rounded-2xl"
            springScale
            magnetic
            magneticStrength={0.012}
            className="relative w-full border border-[#232738] !bg-[#11131C] p-6 !text-white shadow-[0_18px_48px_rgba(17,19,28,0.14)] sm:p-8 lg:col-span-6"
            innerClassName="flex h-full flex-col justify-between gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-xs font-bold tracking-wider text-white/85 uppercase">
                <Bot className="size-3.5 text-[#FDE047]" aria-hidden="true" />
                Dobot Magician · Simulácia
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                Zaraď 16 kartičiek s robotickou rukou Dobot
              </h3>
              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-white/75 sm:text-base">
                Rovnaký princíp ako na cvičení: každá kartička nesie značku
                Scene2Model, robotická ruka ju naskenuje, uchopí prísavkou a
                odloží do jednej zo 4 kategórií.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-3">
                <img
                  src="/images/pompom-emblem.jpg"
                  alt=""
                  className="size-12 rounded-xl bg-white object-contain p-1"
                />
                <div className="font-mono-tech text-xs text-white/70">
                  <div>16 kartičiek · 4 kategórie</div>
                  <div className="text-[#FDE047]">Manuálny aj Auto režim</div>
                </div>
              </div>

              <Link
                to="/hra"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#C0182E] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#9E1023] after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11131C]"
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
              className="relative w-full flex-1 border border-[#E4E2DC] !bg-white p-5 transition-colors hover:border-[#11131C]/30 sm:p-6"
              innerClassName="flex items-center justify-between gap-4 sm:gap-5"
            >
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                  <Trophy className="size-3.5" aria-hidden="true" />
                  Kapské Mesto · Liberec · Púchov
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#11131C]">
                  Úspechy a tituly
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                  14 medailových umiestnení z majstrovstiev Slovenska, Európy aj
                  sveta.
                </p>
                <Link
                  to="/uspechy"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-[#C0182E] hover:text-[#9E1023] after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0182E] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <span>Zobraziť výsledky</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <img
                src="/images/trophy-medal.jpg"
                alt="Majstrovský pohár a medaila"
                className="size-20 shrink-0 rounded-xl border border-[#E4E2DC] bg-white object-contain p-1 sm:size-28"
              />
            </InteractiveGlass>

            <InteractiveGlass
              as="article"
              roundedClass="rounded-2xl"
              springScale
              magnetic
              magneticStrength={0.012}
              className="relative w-full flex-1 border border-[#E4E2DC] !bg-[#F3F0EA] p-5 transition-colors hover:border-[#11131C]/30 sm:p-6"
              innerClassName="flex items-center justify-between gap-4 sm:gap-5"
            >
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#525866]">
                  <Users className="size-3.5 text-[#C0182E]" aria-hidden="true" />
                  4 vekové kategórie · 5 tréneriek
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#11131C]">
                  O klube BONA
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
                  Vedúca Mgr. Elena Martinková, trénerky, vekové kategórie a
                  kontakt na CVČ.
                </p>
                <Link
                  to="/o-klube"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-[#C0182E] hover:text-[#9E1023] after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0182E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F0EA]"
                >
                  <span>Spoznajte súbor</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <img
                src="/images/club-parade.jpg"
                alt="Mažoretky BONA v sprievode"
                className="size-20 shrink-0 rounded-xl object-cover sm:size-28"
              />
            </InteractiveGlass>
          </div>
        </div>
      </section>
    </div>
  );
}
