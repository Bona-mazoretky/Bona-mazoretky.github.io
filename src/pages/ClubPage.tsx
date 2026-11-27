import { StaticGlass } from "../components/LiquidGlass/StaticGlass";
import {
  AGE_CATEGORIES,
  CLUB_COACHES,
  CLUB_CONTACT,
  CLUB_HERO,
  CLUB_LEADER,
  CLUB_SOURCES,
} from "../data/club";

export function ClubPage() {
  return (
    <div>
      {/* Blush Hero Band */}
      <section className="border-b border-[#F5DCE0]/80 bg-[#FDF2F4]">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#C0182E]">
              {CLUB_HERO.kicker}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#181A27] sm:text-[40px] sm:leading-[1.12]">
              {CLUB_HERO.title}
            </h1>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#374151] sm:text-base">
              {CLUB_HERO.description}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#F5DCE0] bg-white shadow-sm">
            <img
              src="/images/club-parade.jpg"
              alt="Mažoretky BONA pri vystúpení v meste"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1120px] space-y-10 px-4 py-10 sm:px-6 sm:py-12">
        {/* Leader */}
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#181A27]">
            {CLUB_LEADER.sectionTitle}
          </h2>
          <StaticGlass
            roundedClass="rounded-2xl"
            className="mt-4 w-full justify-start border border-[#E5E7EB] !bg-white p-6 sm:p-7"
            innerClassName="flex flex-col items-start text-left"
          >
            <h3 className="text-lg font-extrabold text-[#181A27]">
              {CLUB_LEADER.name}
            </h3>
            <p className="mt-0.5 text-sm font-bold text-[#C0182E]">
              {CLUB_LEADER.role}
            </p>
            <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-[#525866] sm:text-[15px]">
              {CLUB_LEADER.bio}
            </p>
          </StaticGlass>
        </section>

        {/* Coaches */}
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#181A27]">
            Trénerky
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CLUB_COACHES.map((coach) => (
              <StaticGlass
                key={coach.id}
                roundedClass="rounded-xl"
                className="w-full border border-[#E5E7EB] !bg-white px-4 py-5"
                innerClassName="flex flex-col items-center justify-center text-center"
              >
                <h3 className="text-sm font-extrabold leading-snug text-[#181A27]">
                  {coach.name}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#525866]">
                  {coach.category}
                </p>
              </StaticGlass>
            ))}
          </div>
        </section>

        {/* Categories & Contact */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <StaticGlass
            roundedClass="rounded-2xl"
            className="w-full items-start justify-start border border-[#F5DCE0] !bg-[#FDF2F4] p-6 sm:p-7"
            innerClassName="flex flex-col items-start text-left"
          >
            <h2 className="text-xl font-extrabold text-[#181A27]">Kategórie</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#374151] sm:text-[15px]">
              {AGE_CATEGORIES.map((category) => (
                <li key={category.id}>{category.label}</li>
              ))}
            </ul>
          </StaticGlass>

          <StaticGlass
            roundedClass="rounded-2xl"
            className="w-full items-start justify-start border border-[#F5DCE0] !bg-[#FDF2F4] p-6 sm:p-7"
            innerClassName="flex flex-col items-start text-left"
          >
            <h2 className="text-xl font-extrabold text-[#181A27]">
              {CLUB_CONTACT.title}
            </h2>
            <div className="mt-3 space-y-1.5 text-sm text-[#374151] sm:text-[15px]">
              <p>{CLUB_CONTACT.organization}</p>
              <p>{CLUB_CONTACT.address}</p>
              <p>
                E-mail:{" "}
                <a
                  href={`mailto:${CLUB_CONTACT.email}`}
                  className="font-semibold text-[#C0182E] underline decoration-[#C0182E]/50 underline-offset-2 hover:text-[#A11225]"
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
                  className="font-semibold text-[#C0182E] underline decoration-[#C0182E]/50 underline-offset-2 hover:text-[#A11225]"
                >
                  {CLUB_CONTACT.instagramHandle}
                </a>
              </p>
              <p>
                Web CVČ:{" "}
                <a
                  href={CLUB_CONTACT.webUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#C0182E] underline decoration-[#C0182E]/50 underline-offset-2 hover:text-[#A11225]"
                >
                  {CLUB_CONTACT.webLabel}
                </a>
              </p>
              <p>{CLUB_CONTACT.schedule}</p>
            </div>
          </StaticGlass>
        </section>

        <p className="pb-2 text-xs leading-relaxed text-[#6B7280]">
          {CLUB_SOURCES}
        </p>
      </div>
    </div>
  );
}
