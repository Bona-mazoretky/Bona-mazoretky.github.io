import { useMemo, useState } from "react";
import { Tabs, Tab } from "../components/LiquidGlass/Tabs";
import {
  ACHIEVEMENTS_HERO,
  ACHIEVEMENTS_LIST,
  ACHIEVEMENTS_SOURCES,
  HIGHLIGHT_TITLES,
  type PlacementRank,
} from "../data/achievements";

type FilterValue = "all" | "1" | "2" | "3";

const MEDAL_DOT: Record<PlacementRank, string> = {
  1: "bg-[#D97706]",
  2: "bg-[#64748B]",
  3: "bg-[#C2410C]",
};

const MEDAL_BADGE: Record<PlacementRank, string> = {
  1: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
  2: "bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]",
  3: "bg-[#FFEDD5] text-[#9A3412] border-[#FED7AA]",
};

export function AchievementsPage() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filteredAchievements = useMemo(() => {
    if (filter === "all") return ACHIEVEMENTS_LIST;
    const rank = Number(filter) as PlacementRank;
    return ACHIEVEMENTS_LIST.filter((item) => item.place === rank);
  }, [filter]);

  return (
    <div>
      {/* Championship Header (No placeholder box, real visual proof) */}
      <section className="border-b border-[#E4E2DC] bg-[#F3F0EA]">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#11131C] sm:text-5xl">
              {ACHIEVEMENTS_HERO.title}
            </h1>
            <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#525866] sm:text-base">
              {ACHIEVEMENTS_HERO.description}
            </p>
          </div>

          <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-[#E4E2DC] bg-white p-4 shadow-[0_12px_32px_rgba(17,19,28,0.06)]">
            <img
              src="/images/trophy-medal.jpg"
              alt="Zlatý majstrovský pohár a medaila"
              className="aspect-[16/9] w-full max-w-[360px] object-contain"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16">
        {/* Highlight Strip — Hairline Editorial Columns */}
        <section className="grid grid-cols-1 divide-y divide-[#E4E2DC] rounded-2xl border border-[#E4E2DC] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {HIGHLIGHT_TITLES.map((item) => (
            <div key={item.id} className="p-6">
              <h2 className="font-display text-2xl font-extrabold uppercase text-[#11131C]">
                {item.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#525866]">
                {item.subtitle}
              </p>
            </div>
          ))}
        </section>

        {/* Results Ledger with Segmented Filter */}
        <section className="mt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#11131C] sm:text-3xl">
              Zoznam úspechov
            </h2>

            <div className="max-w-full overflow-x-auto pb-1 sm:pb-0">
              <Tabs
                layoutId="achievements-filter"
                value={filter}
                onChange={(val) => setFilter(String(val) as FilterValue)}
                variant="segmented"
                highlightClassName="segmented-highlight-flat"
                className="w-fit rounded-xl border border-[#E4E2DC] bg-[#F3F0EA] p-1"
              >
                <Tab
                  value="all"
                  className="whitespace-nowrap px-3 py-1.5 text-xs font-bold text-[#525866]"
                  activeClassName="text-white"
                >
                  Všetky ({ACHIEVEMENTS_LIST.length})
                </Tab>
                <Tab
                  value="1"
                  className="whitespace-nowrap px-3 py-1.5 text-xs font-bold text-[#525866]"
                  activeClassName="text-white"
                >
                  1. miesto
                </Tab>
                <Tab
                  value="2"
                  className="whitespace-nowrap px-3 py-1.5 text-xs font-bold text-[#525866]"
                  activeClassName="text-white"
                >
                  2. miesto
                </Tab>
                <Tab
                  value="3"
                  className="whitespace-nowrap px-3 py-1.5 text-xs font-bold text-[#525866]"
                  activeClassName="text-white"
                >
                  3. miesto
                </Tab>
              </Tabs>
            </div>
          </div>

          <div className="mt-5 divide-y divide-[#E4E2DC] border-y border-[#11131C]/15 bg-white">
            {filteredAchievements.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2.5 px-4 py-4 transition-colors hover:bg-[#FAFAF8] sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                  <span className="font-mono-tech w-16 shrink-0 text-sm font-bold text-[#C0182E] sm:w-20 sm:text-base">
                    {item.year}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[#11131C] sm:text-[15px]">
                      {item.event}
                    </p>
                    <p className="mt-0.5 text-xs text-[#525866] sm:text-sm">
                      {item.discipline}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tabular-nums ${MEDAL_BADGE[item.place]}`}
                >
                  <span
                    className={`size-2 rounded-full ${MEDAL_DOT[item.place]}`}
                    aria-hidden="true"
                  />
                  {item.placeLabel}
                </span>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-xs leading-relaxed text-[#6B7280]">
          {ACHIEVEMENTS_SOURCES}
        </p>
      </div>
    </div>
  );
}
