import { Fragment } from "react";
import { InteractiveGlass } from "../components/LiquidGlass/Glass";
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
        <div className="relative z-10 mx-auto grid max-w-290 grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-club-hero lg:gap-12">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-1.03 tracking-tighter-display text-ink sm:text-5xl">
              {CLUB_HERO.title.replace(/ BONA$/, "")}{" "}
              <span className="italic text-primary">BONA</span>
            </h1>
            <p className="mt-5 max-w-54ch text-sm leading-relaxed text-ink-muted sm:text-base">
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
                decoding="async"
                className="aspect-16/10 w-full object-cover"
              />
            </picture>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-290 space-y-14 px-4 py-12 sm:px-6 sm:py-16">
        {/* Leader — Editorial Architectural Split */}
        <section className="border-t-2 border-ink pt-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-display text-2xl font-extrabold tracking-snug text-ink sm:text-3xl">
                {CLUB_LEADER.sectionTitle}
              </h2>
              <p className="font-display mt-3 text-xl font-extrabold italic text-ink">
                {CLUB_LEADER.name}
              </p>
              <p className="mt-0.5 text-sm font-bold text-primary">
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

        {/* Coaches — Tinted Blush Editorial Cards (awwwards-inspired) */}
        <section>
          <div className="flex items-baseline justify-between border-b-2 border-ink pb-3">
            <h2 className="font-display text-2xl font-extrabold tracking-snug text-ink sm:text-3xl">
              Trénerky <span className="italic text-primary">BONA</span>
            </h2>
            <span className="font-mono-tech text-xs font-bold text-ink-muted">
              [ {String(CLUB_COACHES.length).padStart(2, "0")} ]
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CLUB_COACHES.map((coach, idx) => (
              <InteractiveGlass
                key={coach.id}
                as="article"
                roundedClass="rounded-2xl"
                springScale
                magnetic={false}
                className="w-full bg-blush! p-5"
                innerClassName="flex h-full flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 mx-3 bg-primary/20" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-lg font-extrabold leading-snug text-ink">
                    {coach.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold italic text-primary">
                    {coach.category}
                  </p>
                </div>
              </InteractiveGlass>
            ))}
          </div>
        </section>

        {/* Categories & Contact — High-contrast Editorial Pair */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-sand-border bg-white p-7 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              Vekové <span className="italic text-primary">kategórie</span>
            </h2>
            <ul className="mt-5 divide-y divide-sand-border">
              {AGE_CATEGORIES.map((category) => {
                const [name, age] = category.label.split(" – ");
                return (
                  <li
                    key={category.id}
                    className="flex items-center justify-between py-3 text-sm sm:text-base"
                  >
                    <span className="font-bold text-navy">{name}</span>
                    <span className="font-mono-tech text-xs font-bold text-slate-muted sm:text-sm">
                      {age}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl bg-navy p-7 text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-white">
              Tréningy a <span className="italic text-coral-soft">kontakt</span>
            </h2>
            <div className="mt-5 space-y-2.5 text-sm text-white/80 sm:text-base">
              <p className="font-semibold text-white">
                {CLUB_CONTACT.organization}
              </p>
              <p>{CLUB_CONTACT.address}</p>
              <p className="pt-2">
                E-mail:{" "}
                <a
                  href={`mailto:${CLUB_CONTACT.email}`}
                  className="rounded-xs font-semibold text-coral-soft underline decoration-coral-soft/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-soft"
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
                  className="rounded-xs font-semibold text-coral-soft underline decoration-coral-soft/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-soft"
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
                  className="rounded-xs font-semibold text-coral-soft underline decoration-coral-soft/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-soft"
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
          </div>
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
