import { Fragment, useMemo, useState } from "react";
import { Medal, Trophy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { StaticGlass } from "../components/LiquidGlass/StaticGlass";
import { Tabs, Tab } from "../components/LiquidGlass/Tabs";
import { ThreadsBackground } from "../components/ThreadsBackground";
import { EASE } from "../utils/springConfig";
import {
  ACHIEVEMENTS_HERO,
  ACHIEVEMENTS_LIST,
  ACHIEVEMENTS_SOURCE_ITEMS,
  HIGHLIGHT_TITLES,
  type AchievementItem,
  type PlacementRank,
} from "../data/achievements";

type FilterValue = "all" | "1" | "2" | "3";

const MEDAL_TEXT: Record<PlacementRank, string> = {
  1: "text-medal-gold",
  2: "text-medal-silver",
  3: "text-medal-bronze",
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
  const shouldReduceMotion = useReducedMotion();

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
      {/* Championship Header */}
      <section className="relative overflow-hidden border-b border-rule bg-paper-warm">
        <ThreadsBackground />
        <div className="relative z-10 mx-auto grid max-w-290 grid-cols-1 items-end gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-hero font-semibold leading-1.03 tracking-tighter-display text-ink">
              {ACHIEVEMENTS_HERO.title.slice(
                0,
                ACHIEVEMENTS_HERO.title.lastIndexOf(" "),
              )}{" "}
              <span className="italic text-primary">
                {ACHIEVEMENTS_HERO.title.slice(
                  ACHIEVEMENTS_HERO.title.lastIndexOf(" ") + 1,
                )}
              </span>
            </h1>
            <p className="mt-4 max-w-54ch text-sm leading-relaxed text-ink-muted sm:text-base">
              {ACHIEVEMENTS_HERO.description}
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-rule border-t border-rule pt-4 lg:col-span-5 lg:border-t-0 lg:pt-0">
            <div className="px-4 first:pl-0 last:pr-0">
              <div className="font-display text-3xl font-semibold tabular-nums text-medal-gold">
                {MEDAL_COUNTS[1]}
              </div>
              <div className="mt-1 text-xs font-medium text-ink-muted">
                1. miesto
              </div>
            </div>
            <div className="px-4 first:pl-0 last:pr-0">
              <div className="font-display text-3xl font-semibold tabular-nums text-medal-silver">
                {MEDAL_COUNTS[2]}
              </div>
              <div className="mt-1 text-xs font-medium text-ink-muted">
                2. miesto
              </div>
            </div>
            <div className="px-4 first:pl-0 last:pr-0">
              <div className="font-display text-3xl font-semibold tabular-nums text-medal-bronze">
                {MEDAL_COUNTS[3]}
              </div>
              <div className="mt-1 text-xs font-medium text-ink-muted">
                3. miesto
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-290 px-4 py-12 sm:px-6 sm:py-16">
        {/* Highlight Strip */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HIGHLIGHT_TITLES.map((item) => {
            const lastSpace = item.title.lastIndexOf(" ");
            const leading = lastSpace >= 0 ? item.title.slice(0, lastSpace) : "";
            const trailing =
              lastSpace >= 0 ? item.title.slice(lastSpace + 1) : item.title;

            return (
              <StaticGlass
                key={item.id}
                variant="tinted"
                tint="var(--color-blush)"
                roundedClass="rounded-2xl"
                className="w-full p-6"
                innerClassName="flex h-full flex-col justify-between"
              >
                <h2 className="font-display text-2xl font-semibold leading-1.1 tracking-snug text-ink">
                  {leading ? (
                    <>
                      <span>{leading} </span>
                      <span className="italic text-primary">{trailing}</span>
                    </>
                  ) : (
                    <span className="italic text-primary">{trailing}</span>
                  )}
                </h2>

                <div className="mt-6 border-t border-primary/15 pt-3">
                  <p className="text-xs font-medium text-oxblood">
                    {item.subtitle}
                  </p>
                </div>
              </StaticGlass>
            );
          })}
        </section>

        {/* Results Ledger with Segmented Filter */}
        <section className="mt-12">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-semibold tracking-snug text-ink sm:text-3xl">
              Zoznam <span className="italic text-primary">úspechov</span>
            </h2>

            <div className="w-full sm:w-auto">
              <Tabs
                layoutId="achievements-filter"
                value={filter}
                onChange={(val) => setFilter(String(val) as FilterValue)}
                variant="segmented"
                highlightClassName="segmented-highlight-flat"
                aria-label="Filter umiestnení"
                className="flex w-full flex-nowrap items-center gap-1 rounded-xl border border-rule bg-paper-warm p-1 sm:inline-flex sm:w-fit"
              >
                <Tab
                  value="all"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg p-2 text-xs font-medium whitespace-nowrap tabular-nums text-ink-muted sm:flex-none sm:px-3"
                  activeClassName="text-white"
                >
                  Všetko ({ACHIEVEMENTS_LIST.length})
                </Tab>
                <Tab
                  value="1"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg p-2 text-xs font-medium whitespace-nowrap tabular-nums text-ink-muted sm:flex-none sm:px-3"
                  activeClassName="text-white"
                >
                  <span className="sm:hidden">1. ({MEDAL_COUNTS[1]})</span>
                  <span className="hidden sm:inline">
                    1. miesto ({MEDAL_COUNTS[1]})
                  </span>
                </Tab>
                <Tab
                  value="2"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg p-2 text-xs font-medium whitespace-nowrap tabular-nums text-ink-muted sm:flex-none sm:px-3"
                  activeClassName="text-white"
                >
                  <span className="sm:hidden">2. ({MEDAL_COUNTS[2]})</span>
                  <span className="hidden sm:inline">
                    2. miesto ({MEDAL_COUNTS[2]})
                  </span>
                </Tab>
                <Tab
                  value="3"
                  aria-controls="achievements-panel"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg p-2 text-xs font-medium whitespace-nowrap tabular-nums text-ink-muted sm:flex-none sm:px-3"
                  activeClassName="text-white"
                >
                  <span className="sm:hidden">3. ({MEDAL_COUNTS[3]})</span>
                  <span className="hidden sm:inline">
                    3. miesto ({MEDAL_COUNTS[3]})
                  </span>
                </Tab>
              </Tabs>
            </div>
          </div>

          <motion.div
            key={filter}
            id="achievements-panel"
            role="tabpanel"
            aria-labelledby={`tab-${filter}`}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.12 : 0.2,
              ease: EASE.out,
            }}
            className="divide-y divide-rule border-b border-rule"
          >
            {groupedAchievements.map((group) => (
              <div
                key={group.key}
                className="grid grid-cols-1 gap-3 py-4 md:grid-cols-timeline md:gap-6"
              >
                <div className="font-display text-lg font-semibold tracking-snug tabular-nums text-primary sm:text-xl">
                  {group.year}
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                    {group.event}
                  </h3>

                  <ul className="mt-2 divide-y divide-rule/70">
                    {group.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-col gap-2 py-2 first:pt-1 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="text-sm font-medium text-ink/85 sm:text-base">
                          {item.discipline}
                        </span>

                        <span
                          className={`inline-flex shrink-0 items-center gap-2 text-xs font-medium tabular-nums sm:w-28 sm:justify-start ${MEDAL_TEXT[item.place]}`}
                        >
                          {item.place === 1 ? (
                            <Trophy
                              className="size-4 shrink-0"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          ) : (
                            <Medal
                              className="size-4 shrink-0"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.placeLabel}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        <p className="mt-8 text-xs leading-relaxed text-slate-subtle">
          <span>Zdroje: </span>
          {ACHIEVEMENTS_SOURCE_ITEMS.map((source, index) => (
            <Fragment key={source.label}>
              {index > 0 ? <span aria-hidden="true"> · </span> : null}
              {source.href ? (
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xs text-slate-subtle underline-offset-2 hover:text-navy hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
