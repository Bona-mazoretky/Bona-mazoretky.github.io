export interface Point2D {
  x: number;
  y: number;
}

export interface TwoBoneIKResult {
  elbow: Point2D;
  effector: Point2D;
  shoulderDeg: number;
  elbowDeg: number;
  clamped: boolean;
}

/**
 * Solves 2-link planar inverse kinematics for the Dobot Magician overhead/side arm.
 * Clamps unreachable targets cleanly inside [|l1 - l2| + 6, l1 + l2 - 2].
 * When `bendSign` is omitted (default), always chooses the overhead elbow (smallest Y in SVG coords)
 * so the robotic arm arches gracefully above the rail regardless of left/right reach.
 */
export function solveTwoBoneIK(
  base: Point2D,
  target: Point2D,
  l1: number,
  l2: number,
  bendSign?: 1 | -1,
): TwoBoneIKResult {
  const dx = target.x - base.x;
  const dy = target.y - base.y;
  const rawDist = Math.hypot(dx, dy);

  const minReach = Math.abs(l1 - l2) + 6;
  const maxReach = l1 + l2 - 2;
  const clamped = rawDist < minReach || rawDist > maxReach;
  const dist = Math.min(Math.max(rawDist, minReach), maxReach);

  const baseAngle = rawDist > 0.0001 ? Math.atan2(dy, dx) : -Math.PI / 2;

  const cosShoulderOffset = Math.min(
    1,
    Math.max(-1, (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist)),
  );
  const offset = Math.acos(cosShoulderOffset);

  const angleA = baseAngle - offset;
  const angleB = baseAngle + offset;

  let shoulderAngle: number;
  if (bendSign === -1) {
    shoulderAngle = angleA;
  } else if (bendSign === 1) {
    shoulderAngle = angleB;
  } else {
    const elbowAY = base.y + Math.sin(angleA) * l1;
    const elbowBY = base.y + Math.sin(angleB) * l1;
    shoulderAngle = elbowAY <= elbowBY ? angleA : angleB;
  }

  const elbow: Point2D = {
    x: base.x + Math.cos(shoulderAngle) * l1,
    y: base.y + Math.sin(shoulderAngle) * l1,
  };

  const effector: Point2D = clamped
    ? {
        x: base.x + Math.cos(baseAngle) * dist,
        y: base.y + Math.sin(baseAngle) * dist,
      }
    : { x: target.x, y: target.y };

  const forearmAngle = Math.atan2(effector.y - elbow.y, effector.x - elbow.x);

  return {
    elbow,
    effector,
    shoulderDeg: (shoulderAngle * 180) / Math.PI,
    elbowDeg: ((forearmAngle - shoulderAngle) * 180) / Math.PI,
    clamped,
  };
}
