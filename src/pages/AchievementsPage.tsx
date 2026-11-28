import { Fragment, useMemo, useState } from "react";
import { Tabs, Tab } from "../components/LiquidGlass/Tabs";
import {
  ACHIEVEMENTS_HERO,
  ACHIEVEMENTS_LIST,
  ACHIEVEMENTS_SOURCE_ITEMS,
  HIGHLIGHT_TITLES,
  type AchievementItem,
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

const MEDAL_COUNTS: Record<PlacementRank, number> = {
  1: ACHIEVEMENTS_LIST.filter((item) => item.place === 1).length,
  2: ACHIEVEMENTS_LIST.filter((item) => item.place === 2).length,
  3: ACHIEVEMENTS_LIST.filter((item) => item.place === 3).length,
};

interface AchievementGroup {
  key: string;
  year: string;
  event: string;
  items: AchievementItem[];
}

export function AchievementsPage() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filteredAchievements = useMemo(() => {
    if (filter === "all") return ACHIEVEMENTS_LIST;
    const rank = Number(filter) as PlacementRank;
    return ACHIEVEMENTS_LIST.filter((item) => item.place === rank);
  }, [filter]);

  const groupedAchievements = useMemo<AchievementGroup[]>(() => {
    const groups: AchievementGroup[] = [];
    const byKey = new Map<string, AchievementGroup>();

    for (const item of filteredAchievements) {
      const key = `${item.year}::${item.event}`;
      let group = byKey.get(key);
      if (!group) {
        group = { key, year: item.year, event: item.event, items: [] };
        byKey.set(key, group);
        groups.push(group);
      }
      group.items.push(item);
    }

    return groups;
  }, [filteredAchievements]);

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
        {/* Highlight Strip — Championship Gold Accent */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {HIGHLIGHT_TITLES.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#92400E]/25 bg-[#FEF3C7]/60 p-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#92400E]/25 bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#92400E]">
                <span
                  className="size-1.5 rounded-full bg-[#D97706]"
                  aria-hidden="true"
                />
                Majstrovský titul
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold uppercase text-[#11131C]">
                {item.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#92400E]">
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

            <div className="w-full sm:w-auto">
              <Tabs
                layoutId="achievements-filter"
                value={filter}
                onChange={(val) => setFilter(String(val) as FilterValue)}
                variant="segmented"
                highlightClassName="segmented-highlight-flat"
                aria-label="Filter umiestnení"
                className="w-full flex-wrap justify-between rounded-xl border border-[#E4E2DC] bg-[#F3F0EA] p-1 sm:w-fit sm:flex-nowrap"
              >
                <Tab
                  value="all"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-bold text-[#525866] sm:flex-initial sm:px-3"
                  activeClassName="text-white"
                >
                  Všetko ({ACHIEVEMENTS_LIST.length})
                </Tab>
                <Tab
                  value="1"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-bold text-[#525866] sm:flex-initial sm:px-3"
                  activeClassName="text-white"
                >
                  1. miesto ({MEDAL_COUNTS[1]})
                </Tab>
                <Tab
                  value="2"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-bold text-[#525866] sm:flex-initial sm:px-3"
                  activeClassName="text-white"
                >
                  2. miesto ({MEDAL_COUNTS[2]})
                </Tab>
                <Tab
                  value="3"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-bold text-[#525866] sm:flex-initial sm:px-3"
                  activeClassName="text-white"
                >
                  3. miesto ({MEDAL_COUNTS[3]})
                </Tab>
              </Tabs>
            </div>
          </div>

          <div
            id="achievements-panel"
            role="tabpanel"
            aria-labelledby={`tab-${filter}`}
            className="mt-5 space-y-4"
          >
            {groupedAchievements.map((group) => (
              <div
                key={group.key}
                className="overflow-hidden rounded-2xl border border-[#E4E2DC] bg-white"
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-[#E4E2DC] bg-[#F3F0EA]/60 px-4 py-3 sm:px-5">
                  <span className="font-mono-tech shrink-0 text-sm font-bold text-[#C0182E] sm:text-base">
                    {group.year}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#11131C] sm:text-base">
                    {group.event}
                  </h3>
                </div>

                <ul className="divide-y divide-[#E4E2DC]">
                  {group.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-2 px-4 py-3.5 transition-colors hover:bg-[#FAFAF8] sm:flex-row sm:items-center sm:justify-between sm:pl-12 sm:pr-5"
                    >
                      <span className="text-sm font-medium text-[#374151] sm:text-base">
                        {item.discipline}
                      </span>

                      <span
                        className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tabular-nums ${MEDAL_BADGE[item.place]}`}
                      >
                        <span
                          className={`size-2 rounded-full ${MEDAL_DOT[item.place]}`}
                          aria-hidden="true"
                        />
                        {item.placeLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-xs leading-relaxed text-[#4B5563]">
          <span>Zdroje: </span>
          {ACHIEVEMENTS_SOURCE_ITEMS.map((source, index) => (
            <Fragment key={source.label}>
              {index > 0 ? <span aria-hidden="true"> · </span> : null}
              {source.href ? (
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xs text-[#4B5563] underline-offset-2 hover:text-[#11131C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {source.label}
                  <span className="sr-only"> (otvorí sa v novom okne)</span>
                </a>
              ) : (
                <span>{source.label}</span>
              )}
            </Fragment>
          ))}
        </p>
      </div>
    </div>
  );
}
