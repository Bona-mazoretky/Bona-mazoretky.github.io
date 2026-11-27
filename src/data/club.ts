export interface Coach {
  id: string;
  name: string;
  category: string;
}

export interface AgeCategory {
  id: string;
  label: string;
}

export const CLUB_HERO = {
  kicker: "O KLUBE",
  title: "Kto sú mažoretky BONA",
  description:
    "Mažoretkový súbor BONA pôsobí pri Centre voľného času v Považskej Bystrici. Vznikol v školskom roku 1999/2000 pod vedením Eleny Martinkovej. V roku 2006 získali dievčatá titul majsteriek Slovenska s pom-pomami a odvtedy súbor pravidelne reprezentuje mesto na majstrovstvách Slovenska, Európy aj sveta.",
} as const;

export const CLUB_LEADER = {
  sectionTitle: "Vedúca súboru",
  name: "Mgr. Elena Martinková",
  role: "Vedúca a zakladateľka súboru",
  bio: "Súbor vedie od jeho vzniku v roku 1999. Je zároveň prezidentkou Asociácie mažoretkového športu Slovensko (AMaS), ktorá organizuje národné majstrovstvá a vysiela slovenské súbory na majstrovstvá Európy a sveta.",
} as const;

export const CLUB_COACHES: readonly Coach[] = [
  { id: "cimprichova", name: "Mgr. Romana Cimprichová", category: "Seniorky" },
  { id: "oselska", name: "Karolína Oselská", category: "Juniorky" },
  {
    id: "pastierikova",
    name: "Martina Pastieriková",
    category: "Kadetky a deti",
  },
  {
    id: "hrebicikova",
    name: "Vanesa Hrebičíková",
    category: "Kadetky a deti",
  },
  { id: "halamikova", name: "Lenka Halamíková", category: "Kadetky" },
] as const;

export const AGE_CATEGORIES: readonly AgeCategory[] = [
  { id: "deti", label: "Deti – od 5 rokov" },
  { id: "kadetky", label: "Kadetky – od 7 rokov" },
  { id: "juniorky", label: "Juniorky – od 12 rokov" },
  { id: "seniorky", label: "Seniorky – od 15 rokov" },
] as const;

export const CLUB_CONTACT = {
  title: "Tréningy a kontakt",
  organization: "Centrum voľného času",
  address: "Lánska 2575/92, 017 01 Považská Bystrica",
  email: "elllapb@gmail.com",
  instagramHandle: "@bona_majorettes",
  instagramUrl: "https://www.instagram.com/bona_majorettes/",
  webLabel: "www.cvcpb.sk",
  webUrl: "https://www.cvcpb.sk",
  schedule: "Tréningy: podľa kategórie",
} as const;

export const CLUB_SOURCES =
  "Zdroje: mazoretkybona.webnode.sk · amas.sk · Správa mesta Považská Bystrica o výchovno-vzdelávacej činnosti za šk. rok 2023/2024 · Instagram @bona_majorettes";
