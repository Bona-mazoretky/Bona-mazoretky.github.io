import { describe, expect, it } from "vitest";
import {
  CARDS_PER_CATEGORY,
  evaluateAssignment,
  GAME_CARDS,
  GAME_CATEGORIES,
  getCategoryProgress,
  isGameComplete,
  TOTAL_GAME_CARDS,
} from "./gameCards";

describe("gameCards data & helpers", () => {
  it("contains 16 uniquely numbered cards split evenly into 4 categories", () => {
    expect(GAME_CARDS).toHaveLength(TOTAL_GAME_CARDS);
    expect(TOTAL_GAME_CARDS).toBe(16);

    const ids = new Set(GAME_CARDS.map((card) => card.id));
    expect(ids.size).toBe(16);

    for (const card of GAME_CARDS) {
      expect(card.label.trim().length).toBeGreaterThan(0);
      expect(card.shortLabel.trim().length).toBeGreaterThan(0);
    }

    for (const category of GAME_CATEGORIES) {
      const count = GAME_CARDS.filter(
        (card) => card.category === category.id,
      ).length;
      expect(count).toBe(CARDS_PER_CATEGORY);
    }
  });

  it("evaluates correct and incorrect category assignments", () => {
    expect(evaluateAssignment(1, "gymnastics").isCorrect).toBe(true);
    expect(evaluateAssignment(2, "costume").isCorrect).toBe(true);
    expect(evaluateAssignment(3, "competition").isCorrect).toBe(true);
    expect(evaluateAssignment(4, "equipment").isCorrect).toBe(true);

    expect(evaluateAssignment(1, "costume").isCorrect).toBe(false);
    expect(evaluateAssignment(99, "costume")).toEqual({
      isCorrect: false,
      card: undefined,
    });
  });

  it("tracks category progress and full game completion", () => {
    const progress = getCategoryProgress(
      {
        costume: [2, 5],
        gymnastics: [],
        equipment: [4],
        competition: [],
      },
      "costume",
    );
    expect(progress).toBe(2);

    expect(isGameComplete([1, 2, 3])).toBe(false);
    expect(isGameComplete(GAME_CARDS.map((c) => c.id))).toBe(true);
  });
});
