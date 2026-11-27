import { StaticGlass } from "../components/LiquidGlass/StaticGlass";
import {
  ACHIEVEMENTS_HERO,
  ACHIEVEMENTS_LIST,
  ACHIEVEMENTS_SOURCES,
  HIGHLIGHT_TITLES,
  type PlacementRank,
} from "../data/achievements";

const PLACEMENT_STYLES: Record<PlacementRank, string> = {
  1: "bg-[#FEF3C7] text-[#92400E]",
  2: "bg-[#F1F5F9] text-[#475569]",
  3: "bg-[#FFEDD5] text-[#9A3412]",
};

export function AchievementsPage() {
  return (
    <div>
      {/* Blush Hero Band */}
      <section className="border-b border-[#F5DCE0]/80 bg-[#FDF2F4]">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#C0182E]">
              {ACHIEVEMENTS_HERO.kicker}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#181A27] sm:text-[40px] sm:leading-[1.12]">
              {ACHIEVEMENTS_HERO.title}
            </h1>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#525866] sm:text-base">
              {ACHIEVEMENTS_HERO.description}
            </p>
          </div>

          <div className="flex min-h-[210px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-white p-6 text-center">
            <p className="text-sm font-bold tracking-wide text-[#525866]">
              {ACHIEVEMENTS_HERO.photoPlaceholderTitle}
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              {ACHIEVEMENTS_HERO.photoPlaceholderSubtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1120px] px-4 py-10 sm:px-6 sm:py-12">
        {/* Top 3 Highlight Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {HIGHLIGHT_TITLES.map((item) => (
            <StaticGlass
              key={item.id}
              roundedClass="rounded-2xl"
              className="w-full justify-start border border-[#FDE68A]/80 !bg-[#FEF3C7] px-6 py-5"
              innerClassName="flex flex-col items-start text-left"
            >
              <h2 className="text-lg font-extrabold text-[#181A27]">
                {item.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#525866] sm:text-sm">
                {item.subtitle}
              </p>
            </StaticGlass>
          ))}
        </section>

        {/* Full List */}
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#181A27]">
            Zoznam úspechov
          </h2>

          <div className="mt-4 space-y-3">
            {ACHIEVEMENTS_LIST.map((item) => (
              <StaticGlass
                key={item.id}
                roundedClass="rounded-xl"
                className="w-full justify-start border border-[#E5E7EB] !bg-white px-4 py-4 sm:px-5"
                innerClassName="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                  <span className="w-16 shrink-0 text-sm font-extrabold text-[#C0182E] tabular-nums sm:w-20 sm:text-base">
                    {item.year}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[#181A27] sm:text-[15px]">
                      {item.event}
                    </p>
                    <p className="mt-0.5 text-xs text-[#525866] sm:text-sm">
                      {item.discipline}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex w-fit shrink-0 items-center rounded-full px-3.5 py-1 text-xs font-bold tabular-nums ${PLACEMENT_STYLES[item.place]}`}
                >
                  {item.placeLabel}
                </span>
              </StaticGlass>
            ))}
          </div>
        </section>

        <p className="mt-8 pb-2 text-xs leading-relaxed text-[#6B7280]">
          {ACHIEVEMENTS_SOURCES}
        </p>
      </div>
    </div>
  );
}
