export type CategoryId = "costume" | "gymnastics" | "equipment" | "competition";

export interface GameCategory {
  id: CategoryId;
  label: string;
  bgClass: string;
  chipBgClass: string;
}

export interface GameCard {
  id: number;
  label: string;
  category: CategoryId;
}

export const GAME_CATEGORIES: readonly GameCategory[] = [
  {
    id: "costume",
    label: "Kostým",
    bgClass: "bg-[#FCE7F3]/85 hover:bg-[#FCE7F3]",
    chipBgClass: "bg-white/90 text-[#181A27]",
  },
  {
    id: "gymnastics",
    label: "Gymnastický prvok",
    bgClass: "bg-[#E0F2FE]/85 hover:bg-[#E0F2FE]",
    chipBgClass: "bg-white/90 text-[#181A27]",
  },
  {
    id: "equipment",
    label: "Náčinie",
    bgClass: "bg-[#FEF3C7]/85 hover:bg-[#FEF3C7]",
    chipBgClass: "bg-white/90 text-[#181A27]",
  },
  {
    id: "competition",
    label: "Súťaž",
    bgClass: "bg-[#DCFCE7]/85 hover:bg-[#DCFCE7]",
    chipBgClass: "bg-white/90 text-[#181A27]",
  },
] as const;

export const GAME_CARDS: readonly GameCard[] = [
  { id: 1, label: "Mostík", category: "gymnastics" },
  { id: 2, label: "Ružový kostým", category: "costume" },
  { id: 3, label: "Pohár", category: "competition" },
  { id: 4, label: "Červeno-strieborný pom-pom", category: "equipment" },
  { id: 5, label: "Zelený kostým", category: "costume" },
  { id: 6, label: "Stojka", category: "gymnastics" },
  { id: 7, label: "Zlatý pom-pom", category: "equipment" },
  { id: 8, label: "Porota", category: "competition" },
  { id: 9, label: "Stupeň víťazov", category: "competition" },
  { id: 10, label: "Tyrkysový kostým", category: "costume" },
  { id: 11, label: "Hviezdica", category: "gymnastics" },
  { id: 12, label: "Strieborný pom-pom", category: "equipment" },
  { id: 13, label: "Šnúra", category: "gymnastics" },
  { id: 14, label: "Tyrkysovo-čierny pom-pom", category: "equipment" },
  { id: 15, label: "Zlatý kostým", category: "costume" },
  { id: 16, label: "Medaila 1. miesto", category: "competition" },
] as const;

export const TOTAL_GAME_CARDS = GAME_CARDS.length;
export const CARDS_PER_CATEGORY = 4;

export function evaluateAssignment(
  cardId: number,
  targetCategory: CategoryId,
): { isCorrect: boolean; card: GameCard | undefined } {
  const card = GAME_CARDS.find((item) => item.id === cardId);
  if (!card) {
    return { isCorrect: false, card: undefined };
  }
  return {
    isCorrect: card.category === targetCategory,
    card,
  };
}

export function isGameComplete(assignedIds: readonly number[]): boolean {
  const uniqueAssigned = new Set(assignedIds);
  return uniqueAssigned.size === TOTAL_GAME_CARDS;
}

export function getCategoryProgress(
  assignedByCategory: Readonly<Record<CategoryId, number[]>>,
  categoryId: CategoryId,
): number {
  return assignedByCategory[categoryId]?.length ?? 0;
}
