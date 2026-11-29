export type PlacementRank = 1 | 2 | 3;

export interface HighlightTitle {
  id: string;
  title: string;
  subtitle: string;
}

export interface AchievementItem {
  id: string;
  year: string;
  event: string;
  discipline: string;
  place: PlacementRank;
  placeLabel: string;
}

export const ACHIEVEMENTS_HERO = {
  title: "Naše umiestnenia na súťažiach",
  description:
    "Výber medailových umiestnení z majstrovstiev Slovenska, Európy a sveta, zoradený od najnovších",
} as const;

export const HIGHLIGHT_TITLES: readonly HighlightTitle[] = [
  {
    id: "ms-2024",
    title: "Majsterky sveta 2024",
    subtitle: "Kadetky – duo, Kapské Mesto",
  },
  {
    id: "me-2024",
    title: "Majsterky Európy 2024",
    subtitle: "Seniorky – miniformácia, Liberec",
  },
  {
    id: "sr-2024",
    title: "6 titulov majsteriek SR",
    subtitle: "Sezóna 2023/24, Púchov",
  },
] as const;

export const ACHIEVEMENTS_LIST: readonly AchievementItem[] = [
  {
    id: "ms-2024-kapske-mesto-kadetky-duo",
    year: "2024",
    event: "Majstrovstvá sveta, Kapské Mesto (JAR)",
    discipline: "Kadetky – duo",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "me-2024-liberec-seniorky-miniformacia",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Seniorky – miniformácia",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "me-2024-liberec-seniorky-defile",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Seniorky – defilé",
    place: 2,
    placeLabel: "2. miesto",
  },
  {
    id: "me-2024-liberec-seniorky-duo",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Seniorky – duo",
    place: 2,
    placeLabel: "2. miesto",
  },
  {
    id: "me-2024-liberec-kadetky-defile",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Kadetky – defilé",
    place: 2,
    placeLabel: "2. miesto",
  },
  {
    id: "me-2024-liberec-kadetky-duo",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Kadetky – duo",
    place: 2,
    placeLabel: "2. miesto",
  },
  {
    id: "me-2024-liberec-seniorky-velka-formacia",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Seniorky – veľká formácia",
    place: 3,
    placeLabel: "3. miesto",
  },
  {
    id: "me-2024-liberec-juniorky-trio",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Juniorky – trio",
    place: 3,
    placeLabel: "3. miesto",
  },
  {
    id: "me-2024-liberec-juniorky-velka-formacia",
    year: "2024",
    event: "Majstrovstvá Európy, Liberec (ČR)",
    discipline: "Juniorky – veľká formácia",
    place: 3,
    placeLabel: "3. miesto",
  },
  {
    id: "ms-2023-24-zadar-defile-pom",
    year: "2023/24",
    event: "Majstrovstvá sveta, Zadar (Chorvátsko)",
    discipline: "Seniorky – defilé pom",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "ms-2023-24-zadar-miniformacia-pom",
    year: "2023/24",
    event: "Majstrovstvá sveta, Zadar (Chorvátsko)",
    discipline: "Seniorky – miniformácia pom",
    place: 3,
    placeLabel: "3. miesto",
  },
  {
    id: "ms-sr-2023-24-puchov-seniorky-miniformacia",
    year: "2023/24",
    event: "Majstrovstvá Slovenska, Púchov",
    discipline: "Seniorky – miniformácia",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "ms-sr-2023-24-puchov-seniorky-defile",
    year: "2023/24",
    event: "Majstrovstvá Slovenska, Púchov",
    discipline: "Seniorky – defilé",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "ms-sr-2023-24-puchov-seniorky-podia",
    year: "2023/24",
    event: "Majstrovstvá Slovenska, Púchov",
    discipline: "Seniorky – pódiová formácia",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "ms-sr-2023-24-puchov-kadetky-defile",
    year: "2023/24",
    event: "Majstrovstvá Slovenska, Púchov",
    discipline: "Kadetky – defilé",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "ms-sr-2023-24-puchov-kadetky-duo",
    year: "2023/24",
    event: "Majstrovstvá Slovenska, Púchov",
    discipline: "Kadetky – duo",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "ms-sr-2023-24-puchov-kadetky-miniformacia",
    year: "2023/24",
    event: "Majstrovstvá Slovenska, Púchov",
    discipline: "Kadetky – miniformácia",
    place: 1,
    placeLabel: "1. miesto",
  },
  {
    id: "me-2009-opole",
    year: "2009",
    event: "Majstrovstvá Európy, Opole (Poľsko)",
    discipline: "Seniorky – miniformácia · II. vicemajsterky Európy",
    place: 3,
    placeLabel: "3. miesto",
  },
  {
    id: "ms-sr-2006",
    year: "2006",
    event: "Majstrovstvá Slovenska",
    discipline: "Pom-pom · majsterky Slovenska",
    place: 1,
    placeLabel: "1. miesto",
  },
] as const;

export interface SourceLink {
  label: string;
  href?: string;
}

export const ACHIEVEMENTS_SOURCE_ITEMS: readonly SourceLink[] = [
  {
    label:
      "Správa mesta Považská Bystrica o výchovno-vzdelávacej činnosti za šk. rok 2023/2024",
  },
  { label: "MY Považská (SME), 2024" },
  {
    label: "mazoretkybona.webnode.sk",
    href: "https://mazoretkybona.webnode.sk",
  },
  { label: "MY Považská (SME), 2006" },
] as const;

export const ACHIEVEMENTS_SOURCES =
  "Zdroje: Správa mesta Považská Bystrica o výchovno-vzdelávacej činnosti za šk. rok 2023/2024 · MY Považská (SME), 2024 · mazoretkybona.webnode.sk · MY Považská (SME), 2006";
