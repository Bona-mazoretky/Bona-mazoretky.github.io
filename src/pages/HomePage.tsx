import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { InteractiveGlass } from "../components/LiquidGlass/Glass";
import { LiquidGlassButton } from "../components/LiquidGlass/Button";

interface FeatureCard {
  id: string;
  title: string;
  description: string;
  cta: string;
  to: string;
  image: string;
  imageAlt: string;
  isIllustration?: boolean;
}

const FEATURE_CARDS: readonly FeatureCard[] = [
  {
    id: "club",
    title: "O klube",
    description: "Vedúca súboru, trénerky, kategórie a kontakt.",
    cta: "Zobraziť",
    to: "/o-klube",
    image: "/images/club-parade.jpg",
    imageAlt: "Mažoretky BONA v sprievode s pom-pomami",
  },
  {
    id: "achievements",
    title: "Úspechy",
    description: "Tituly z majstrovstiev Slovenska, Európy aj sveta.",
    cta: "Zobraziť",
    to: "/uspechy",
    image: "/images/trophy-medal.jpg",
    imageAlt: "Zlatý majstrovský pohár a medaila",
  },
  {
    id: "game",
    title: "Hra",
    description: "16 kartičiek, 4 kategórie. Zaraďte každú kartičku správne.",
    cta: "Hrať",
    to: "/hra",
    image: "/images/pompom-emblem.jpg",
    imageAlt: "Ilustrácia červeno-strieborného pom-pomu",
    isIllustration: true,
  },
] as const;

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Banner */}
      <div className="overflow-hidden rounded-[20px] border border-[#E5E7EB]/80 bg-[#C0182E]">
        <img
          src="/images/hero-banner.jpg"
          alt="BONA Majorettes Považská Bystrica"
          className="aspect-[16/7] w-full object-cover object-center"
        />
      </div>

      {/* Intro & CTA Row */}
      <section className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#181A27] sm:text-4xl">
            Mažoretky BONA z Považskej Bystrice
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#525866] sm:text-base">
            Spoznajte náš súbor, pozrite si naše úspechy a vyskúšajte si hru, v
            ktorej triedite kartičky tak, ako ich na cvičení triedi robotická
            ruka.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <LiquidGlassButton
            onClick={() => navigate("/hra")}
            className="!bg-[#C0182E] hover:!bg-[#A11225] !text-white px-6 py-2.5 text-sm font-bold shadow-sm focus-visible:ring-[#C0182E] focus-visible:ring-offset-white"
          >
            Zahrať hru
          </LiquidGlassButton>

          <LiquidGlassButton
            onClick={() => navigate("/o-klube")}
            className="!bg-white hover:!bg-[#FDF2F4] !text-[#181A27] border border-[#181A27] px-6 py-2.5 text-sm font-bold focus-visible:ring-[#181A27] focus-visible:ring-offset-white"
          >
            O klube
          </LiquidGlassButton>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mt-12 pb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#181A27]">
          Čo tu nájdete
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURE_CARDS.map((card) => (
            <InteractiveGlass
              key={card.id}
              as="article"
              roundedClass="rounded-2xl"
              springScale
              magnetic
              magneticStrength={0.015}
              onClick={() => navigate(card.to)}
              className="w-full cursor-pointer border border-[#E5E7EB] !bg-white p-5 shadow-[0_1px_2px_rgba(24,26,39,0.04)] transition-colors hover:border-[#D1D5DB]"
              innerClassName="flex flex-col"
            >
              <div
                className={
                  card.isIllustration
                    ? "flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl bg-[#FDF2F4]"
                    : "aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#F8FAFC]"
                }
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className={
                    card.isIllustration
                      ? "h-full w-4/5 bg-white object-contain p-2"
                      : "size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  }
                />
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-[#181A27]">
                {card.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#525866]">
                {card.description}
              </p>

              <div className="mt-4">
                <Link
                  to={card.to}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C0182E] hover:text-[#A11225] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0182E] focus-visible:ring-offset-2 rounded-md"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </InteractiveGlass>
          ))}
        </div>
      </section>
    </div>
  );
}
