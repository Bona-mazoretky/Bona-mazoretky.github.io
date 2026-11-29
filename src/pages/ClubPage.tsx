import { Fragment } from "react";
import { StaticGlass } from "../components/LiquidGlass/StaticGlass";
import { ThreadsBackground } from "../components/ThreadsBackground";
import {
  AGE_CATEGORIES,
  CLUB_COACHES,
  CLUB_CONTACT,
  CLUB_HERO,
  CLUB_LEADER,
  CLUB_SOURCE_ITEMS,
} from "../data/club";

export function ClubPage() {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-rule bg-paper-warm">
        <ThreadsBackground />
        <div className="relative z-10 mx-auto grid max-w-290 grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-club-hero lg:gap-12">
          <div>
            <h1 className="font-display text-hero font-semibold leading-1.03 tracking-tighter-display text-ink">
              {CLUB_HERO.title.replace(/ BONA$/, "")}{" "}
              <span className="italic text-primary">BONA</span>
            </h1>
            <p className="mt-6 max-w-54ch text-sm leading-relaxed text-ink-muted sm:text-base">
              {CLUB_HERO.description}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-blush">
            <picture>
              <source srcSet="/images/club-parade.webp" type="image/webp" />
              <img
                src="/images/club-parade.jpg"
                alt="Mažoretky BONA pri vystúpení v meste"
                width={1376}
                height={768}
                fetchPriority="high"
                className="aspect-16/10 w-full object-cover"
              />
            </picture>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-290 space-y-12 px-4 py-12 sm:px-6 sm:py-16">
        {/* Leader — Editorial Architectural Split */}
        <section className="border-t-2 border-ink pt-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-display text-2xl font-semibold tracking-snug text-ink sm:text-3xl">
                {CLUB_LEADER.sectionTitle}
              </h2>
              <p className="font-display mt-3 text-xl font-semibold italic text-ink">
                {CLUB_LEADER.name}
              </p>
              <p className="mt-1 text-sm font-medium text-primary">
                {CLUB_LEADER.role}
              </p>
            </div>
            <div className="md:col-span-7 md:pt-1">
              <p className="max-w-65ch text-base leading-relaxed text-ink/85">
                {CLUB_LEADER.bio}
              </p>
            </div>
          </div>
        </section>

        {/* Coaches — Filled Glass Editorial Cards */}
        <section>
          <div className="border-b-2 border-ink pb-3">
            <h2 className="font-display text-2xl font-semibold tracking-snug text-ink sm:text-3xl">
              Trénerky <span className="italic text-primary">BONA</span>
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CLUB_COACHES.map((coach) => (
              <StaticGlass
                key={coach.id}
                variant="tinted"
                tint="var(--color-blush)"
                roundedClass="rounded-2xl"
                className="w-full p-5"
                innerClassName="flex h-full flex-col justify-between gap-2"
              >
                <h3 className="font-display text-base font-semibold leading-snug text-ink sm:text-lg">
                  {coach.name}
                </h3>
                <p className="text-sm font-medium italic text-primary">
                  {coach.category}
                </p>
              </StaticGlass>
            ))}
          </div>
        </section>

        {/* Categories & Contact — High-contrast Editorial Pair */}
        <section className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <StaticGlass
            variant="tinted"
            tint="var(--color-surface)"
            roundedClass="rounded-2xl"
            className="size-full p-6 sm:p-8"
            innerClassName="flex h-full flex-col justify-between"
          >
            <h2 className="font-display text-2xl font-semibold text-ink">
              Vekové <span className="italic text-primary">kategórie</span>
            </h2>
            <ul className="mt-6 divide-y divide-sand-border">
              {AGE_CATEGORIES.map((category) => {
                const [name, age] = category.label.split(" – ");
                return (
                  <li
                    key={category.id}
                    className="flex items-center justify-between py-3 text-sm sm:text-base"
                  >
                    <span className="font-medium text-navy">{name}</span>
                    <span className="text-xs font-medium tabular-nums text-slate-muted sm:text-sm">
                      {age}
                    </span>
                  </li>
                );
              })}
            </ul>
          </StaticGlass>

          <StaticGlass
            variant="filled"
            tint="var(--color-navy)"
            roundedClass="rounded-2xl"
            className="w-full p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-semibold text-white">
              Tréningy a <span className="italic text-coral-soft">kontakt</span>
            </h2>
            <div className="mt-6 space-y-3 text-sm text-white/80 sm:text-base">
              <p className="font-medium text-white">
                {CLUB_CONTACT.organization}
              </p>
              <p>{CLUB_CONTACT.address}</p>
              <p className="pt-2">
                E-mail:{" "}
                <a
                  href={`mailto:${CLUB_CONTACT.email}`}
                  className="rounded-xs font-medium text-coral-soft underline decoration-coral-soft/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-soft"
                >
                  {CLUB_CONTACT.email}
                </a>
              </p>
              <p>
                Instagram:{" "}
                <a
                  href={CLUB_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xs font-medium text-coral-soft underline decoration-coral-soft/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-soft"
                >
                  {CLUB_CONTACT.instagramHandle}
                  <span className="sr-only"> (otvorí sa v novom okne)</span>
                </a>
              </p>
              <p>
                Web CVČ:{" "}
                <a
                  href={CLUB_CONTACT.webUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xs font-medium text-coral-soft underline decoration-coral-soft/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-soft"
                >
                  {CLUB_CONTACT.webLabel}
                  <span className="sr-only"> (otvorí sa v novom okne)</span>
                </a>
              </p>
              <p className="pt-2 text-xs text-white/60">
                {CLUB_CONTACT.schedule}
              </p>
              <p className="mt-3 border-t border-white/15 pt-3 text-sm leading-relaxed text-white/85">
                {CLUB_CONTACT.enrollmentGuidance}
              </p>
            </div>
          </StaticGlass>
        </section>

        <p className="text-xs leading-relaxed text-slate-subtle">
          <span>Zdroje: </span>
          {CLUB_SOURCE_ITEMS.map((source, index) => (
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
