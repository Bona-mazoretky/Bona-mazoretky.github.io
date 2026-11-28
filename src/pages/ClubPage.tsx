import { Fragment } from "react";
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
      <section className="border-b border-[#E4E2DC] bg-[#F3F0EA]">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#11131C] sm:text-5xl">
              {CLUB_HERO.title}
            </h1>
            <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-[#374151] sm:text-base">
              {CLUB_HERO.description}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#11131C]/10 bg-white shadow-[0_16px_40px_rgba(17,19,28,0.1)]">
            <img
              src="/images/club-parade.jpg"
              alt="Mažoretky BONA pri vystúpení v meste"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1160px] space-y-14 px-4 py-12 sm:px-6 sm:py-16">
        {/* Leader — Editorial Architectural Split (no SaaS white card box) */}
        <section className="border-t-2 border-[#11131C] pt-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#11131C] uppercase sm:text-3xl">
                {CLUB_LEADER.sectionTitle}
              </h2>
              <p className="mt-3 text-xl font-extrabold text-[#11131C]">
                {CLUB_LEADER.name}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#C0182E]">
                {CLUB_LEADER.role}
              </p>
            </div>
            <div className="md:col-span-7 md:pt-1">
              <p className="max-w-[65ch] text-base leading-relaxed text-[#374151]">
                {CLUB_LEADER.bio}
              </p>
            </div>
          </div>
        </section>

        {/* Coaches — Typographic Hairline Roster */}
        <section>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#11131C] uppercase sm:text-3xl">
            Trénerky
          </h2>
          <div className="mt-5 grid grid-cols-1 divide-y divide-[#E4E2DC] border-y border-[#E4E2DC] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {CLUB_COACHES.map((coach) => (
              <div key={coach.id} className="px-0 py-4 sm:px-4 lg:py-6">
                <h3 className="text-base font-extrabold leading-snug text-[#11131C]">
                  {coach.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#C0182E]">
                  {coach.category}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Categories & Contact — High-contrast Editorial Pair */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E4E2DC] bg-white p-7 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#11131C]">
              Vekové kategórie
            </h2>
            <ul className="mt-5 divide-y divide-[#E4E2DC]">
              {AGE_CATEGORIES.map((category) => {
                const [name, age] = category.label.split(" – ");
                return (
                  <li
                    key={category.id}
                    className="flex items-center justify-between py-3 text-sm sm:text-base"
                  >
                    <span className="font-bold text-[#11131C]">{name}</span>
                    <span className="font-mono-tech text-xs font-bold text-[#525866] sm:text-sm">
                      {age}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#11131C] p-7 text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold uppercase text-white">
              {CLUB_CONTACT.title}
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
                  className="rounded-xs font-semibold text-[#FCA5A5] underline decoration-[#FCA5A5]/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCA5A5]"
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
                  className="rounded-xs font-semibold text-[#FCA5A5] underline decoration-[#FCA5A5]/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCA5A5]"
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
                  className="rounded-xs font-semibold text-[#FCA5A5] underline decoration-[#FCA5A5]/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCA5A5]"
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

        <p className="text-xs leading-relaxed text-[#4B5563]">
          <span>Zdroje: </span>
          {CLUB_SOURCE_ITEMS.map((source, index) => (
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
