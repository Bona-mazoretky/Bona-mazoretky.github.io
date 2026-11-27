import { describe, expect, it } from "vitest";
import { solveTwoBoneIK } from "./robotKinematics";

describe("solveTwoBoneIK", () => {
  it("reaches a point inside the arm workspace with exact link lengths", () => {
    const base = { x: 100, y: 200 };
    const target = { x: 240, y: 120 };
    const l1 = 130;
    const l2 = 120;

    const result = solveTwoBoneIK(base, target, l1, l2);

    expect(result.clamped).toBe(false);
    expect(result.effector.x).toBeCloseTo(target.x, 3);
    expect(result.effector.y).toBeCloseTo(target.y, 3);

    const upperLen = Math.hypot(
      result.elbow.x - base.x,
      result.elbow.y - base.y,
    );
    const lowerLen = Math.hypot(
      result.effector.x - result.elbow.x,
      result.effector.y - result.elbow.y,
    );
    expect(upperLen).toBeCloseTo(l1, 3);
    expect(lowerLen).toBeCloseTo(l2, 3);
  });

  it("clamps targets outside maximum reach without producing NaN", () => {
    const result = solveTwoBoneIK({ x: 0, y: 0 }, { x: 900, y: 0 }, 100, 100);
    expect(result.clamped).toBe(true);
    expect(Number.isFinite(result.elbow.x)).toBe(true);
    expect(Number.isFinite(result.effector.x)).toBe(true);
    expect(result.effector.x).toBeLessThanOrEqual(200);
  });

  it("always arches the elbow overhead (smaller Y) for both left and right targets", () => {
    const base = { x: 225, y: 232 };
    const leftResult = solveTwoBoneIK(base, { x: 102, y: 102 }, 142, 136);
    const rightResult = solveTwoBoneIK(base, { x: 400, y: 140 }, 142, 136);

    expect(leftResult.elbow.y).toBeLessThan(base.y);
    expect(leftResult.elbow.y).toBeLessThan(160);
    expect(rightResult.elbow.y).toBeLessThan(base.y);
    expect(rightResult.elbow.y).toBeLessThan(160);
  });
});
