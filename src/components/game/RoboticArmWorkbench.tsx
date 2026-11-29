import { useEffect, useMemo } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { solveTwoBoneIK, type Point2D } from "../../utils/robotKinematics";
import { GAME_CATEGORIES, type CategoryId } from "../../data/gameCards";
import { CardArtwork } from "./CardArtwork";

export type RobotPhase = "idle" | "scanning" | "carrying" | "placing" | "error";

interface RoboticArmWorkbenchProps {
  phase: RobotPhase;
  activeCardId: number | null;
  activeCardLabel: string | null;
  targetCategory: CategoryId | null;
  assignedByCategory: Readonly<Record<CategoryId, number[]>>;
  isAutoRunning: boolean;
}

// Workbench coordinate system (SVG viewBox 0 0 760 250)
// The 4 clickable category bays sit directly below the SVG aligned in a 4-column grid:
// centers at 12.5%, 37.5%, 62.5%, 87.5% -> x = 95, 285, 475, 665.
const UPPER_LINK = 142;
const LOWER_LINK = 136;

const BASE_Y = 232;
const IDLE_TARGET: Point2D = { x: 260, y: 112 };
const PICKUP_PAD: Point2D = { x: 102, y: 126 };

const TRAY_DROP_X: Record<CategoryId, number> = {
  costume: 95,
  gymnastics: 285,
  equipment: 475,
  competition: 665,
};

const TRAY_ACCENT: Record<CategoryId, string> = {
  costume: "var(--color-primary)",
  gymnastics: "var(--color-cat-gymnastics-accent)",
  equipment: "var(--color-cat-equipment-accent)",
  competition: "var(--color-emerald-deep)",
};

const PHASE_LABEL: Record<RobotPhase, string> = {
  idle: "PRIPRAVENÉ",
  scanning: "SKEN · S2M",
  carrying: "ÚCHOP",
  placing: "UKLADANIE",
  error: "CHYBA",
};

const ARM_SPRING = {
  stiffness: 140,
  damping: 22,
  mass: 0.9,
};

function getStatusDotColor(phase: RobotPhase): string {
  if (phase === "error") return "var(--color-status-error)";
  if (phase === "placing") return "var(--color-emerald-deep)";
  if (phase === "scanning" || phase === "carrying") return "var(--color-primary)";
  return "var(--color-status-idle)";
}

function getWristLedColor(phase: RobotPhase, isHoldingCard: boolean): string {
  if (phase === "error") return "var(--color-status-error)";
  if (isHoldingCard) return "var(--color-emerald-deep)";
  if (phase === "scanning") return "var(--color-primary)";
  return "var(--color-status-idle)";
}

/**
 * Generates a smooth tapered capsule SVG path in world coordinates from (x1, y1)
 * to (x2, y2), with semicircular endcaps of radius r1 and r2.
 * Animating `d` directly avoids SVG CSS transform-origin / fill-box bugs.
 */
function createTaperedSegmentPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  r1: number,
  r2: number,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = dy / len;
  const ny = -dx / len;

  const p1x = x1 + nx * r1;
  const p1y = y1 + ny * r1;
  const p2x = x2 + nx * r2;
  const p2y = y2 + ny * r2;
  const p3x = x2 - nx * r2;
  const p3y = y2 - ny * r2;
  const p4x = x1 - nx * r1;
  const p4y = y1 - ny * r1;

  return [
    `M ${p1x.toFixed(2)} ${p1y.toFixed(2)}`,
    `L ${p2x.toFixed(2)} ${p2y.toFixed(2)}`,
    `A ${r2} ${r2} 0 0 1 ${p3x.toFixed(2)} ${p3y.toFixed(2)}`,
    `L ${p4x.toFixed(2)} ${p4y.toFixed(2)}`,
    `A ${r1} ${r1} 0 0 1 ${p1x.toFixed(2)} ${p1y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function getDropChuteColors(
  isTargeted: boolean,
  phase: RobotPhase,
  count: number,
  accent: string,
): { stroke: string; fill: string } {
  if (isTargeted) {
    const color =
      phase === "error"
        ? "var(--color-status-error)"
        : "var(--color-emerald-deep)";
    return { stroke: color, fill: color };
  }
  return {
    stroke: accent,
    fill: count === 4 ? "var(--color-emerald-deep)" : accent,
  };
}

function ScanBeam({
  shouldReduceMotion,
}: Readonly<{ shouldReduceMotion: boolean | null }>) {
  if (shouldReduceMotion) {
    return (
      <polygon
        points="102,24 62,140 142,140"
        fill="url(#scan-beam-light)"
        opacity={0.55}
      />
    );
  }
  return (
    <motion.polygon
      points="102,24 62,140 142,140"
      fill="url(#scan-beam-light)"
      initial={{ opacity: 0.25 }}
      animate={{ opacity: [0.3, 0.85, 0.3] }}
      transition={{ duration: 0.9, repeat: Infinity }}
    />
  );
}

export function RoboticArmWorkbench({
  phase,
  activeCardId,
  activeCardLabel,
  targetCategory,
  assignedByCategory,
  isAutoRunning,
}: Readonly<RoboticArmWorkbenchProps>) {
  const targetPoint = useMemo<Point2D>(() => {
    if (phase === "placing" && targetCategory) {
      return { x: TRAY_DROP_X[targetCategory], y: 184 };
    }
    if (phase === "error" && targetCategory) {
      return { x: TRAY_DROP_X[targetCategory], y: 146 };
    }
    if (phase === "carrying" && activeCardId !== null) {
      return { x: PICKUP_PAD.x + 12, y: PICKUP_PAD.y - 24 };
    }
    if (phase === "scanning" && activeCardId !== null) {
      return { x: PICKUP_PAD.x, y: PICKUP_PAD.y - 2 };
    }
    return IDLE_TARGET;
  }, [activeCardId, phase, targetCategory]);

  const railBaseXTarget = useMemo(() => {
    if ((phase === "placing" || phase === "error") && targetCategory) {
      const bayX = TRAY_DROP_X[targetCategory];
      return Math.min(Math.max(bayX - 110, 175), 545);
    }
    if ((phase === "scanning" || phase === "carrying") && activeCardId !== null) {
      return 225;
    }
    return 280;
  }, [activeCardId, phase, targetCategory]);

  const shouldReduceMotion = useReducedMotion();

  const rawBaseX = useMotionValue(railBaseXTarget);
  const rawTargetX = useMotionValue(targetPoint.x);
  const rawTargetY = useMotionValue(targetPoint.y);

  const smoothBaseX = useSpring(rawBaseX, ARM_SPRING);
  const smoothTargetX = useSpring(rawTargetX, ARM_SPRING);
  const smoothTargetY = useSpring(rawTargetY, ARM_SPRING);

  useEffect(() => {
    if (shouldReduceMotion) {
      rawBaseX.jump(railBaseXTarget);
      rawTargetX.jump(targetPoint.x);
      rawTargetY.jump(targetPoint.y);
      smoothBaseX.jump(railBaseXTarget);
      smoothTargetX.jump(targetPoint.x);
      smoothTargetY.jump(targetPoint.y);
      return;
    }
    rawBaseX.set(railBaseXTarget);
    rawTargetX.set(targetPoint.x);
    rawTargetY.set(targetPoint.y);
  }, [
    railBaseXTarget,
    rawBaseX,
    rawTargetX,
    rawTargetY,
    shouldReduceMotion,
    smoothBaseX,
    smoothTargetX,
    smoothTargetY,
    targetPoint.x,
    targetPoint.y,
  ]);

  const ikFrame = useTransform(
    [smoothBaseX, smoothTargetX, smoothTargetY],
    ([bx, tx, ty]: number[]) =>
      solveTwoBoneIK({ x: bx, y: BASE_Y }, { x: tx, y: ty }, UPPER_LINK, LOWER_LINK),
  );

  const elbowX = useTransform(ikFrame, (r) => r.elbow.x);
  const elbowY = useTransform(ikFrame, (r) => r.elbow.y);
  const effX = useTransform(ikFrame, (r) => r.effector.x);
  const effY = useTransform(ikFrame, (r) => r.effector.y);

  const upperArmPath = useTransform(
    [smoothBaseX, elbowX, elbowY],
    ([bx, ex, ey]: number[]) =>
      createTaperedSegmentPath(bx, BASE_Y, ex, ey, 14, 11.5),
  );
  const forearmPath = useTransform(
    [elbowX, elbowY, effX, effY],
    ([ex, ey, fx, fy]: number[]) =>
      createTaperedSegmentPath(ex, ey, fx, fy, 11.5, 9.5),
  );

  const markerCode =
    activeCardId !== null
      ? `S2M-${String(activeCardId).padStart(2, "0")}`
      : "S2M---";

  const heldCardId =
    activeCardId !== null &&
    (phase === "carrying" || phase === "placing" || phase === "error")
      ? activeCardId
      : null;

  const isHoldingCard = heldCardId !== null;
  const suctionShiftY = isHoldingCard ? -1.5 : 0;
  const suctionTransition = { duration: shouldReduceMotion ? 0 : 0.18 };
  const statusDotColor = getStatusDotColor(phase);

  return (
    <div className="bg-white text-navy">
      {/* Warm Editorial Instrument Header */}
      <div className="flex flex-nowrap items-center justify-between gap-2 border-b border-sand-border bg-sand px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-2 shrink-0 rounded-full"
            style={{ backgroundColor: statusDotColor }}
          />
          <span className="whitespace-nowrap font-mono-tech text-xs font-bold tracking-wider text-navy uppercase">
            Robotická ruka
          </span>
          {isAutoRunning ? (
            <span className="shrink-0 rounded-full bg-primary px-1.5 py-0.5 font-mono-tech text-xs font-bold tracking-wider text-white uppercase sm:px-2">
              AUTO
            </span>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-1 flex-nowrap items-center justify-end gap-1.5 font-mono-tech text-xs text-slate-muted sm:gap-3">
          <span className="shrink-0 whitespace-nowrap">
            <strong className="text-navy">{PHASE_LABEL[phase]}</strong>
          </span>
          <span className="shrink-0 whitespace-nowrap rounded bg-white px-1.5 py-0.5 font-bold text-primary ring-1 ring-sand-border">
            {markerCode}
          </span>
          {activeCardLabel ? (
            <span className="hidden min-w-0 truncate font-sans text-xs font-bold text-navy min-[380px]:inline">
              {activeCardLabel}
            </span>
          ) : null}
        </div>
      </div>

      {/* Light Studio Drafting Mat & Kinematic Dobot Arm */}
      <div className="relative w-full bg-canvas-muted px-2 pt-2 pb-1">
        <svg
          viewBox="0 0 760 250"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Kinematická simulácia robotickej ruky"
        >
          <defs>
            <pattern
              id="studio-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#E4E2DC"
                strokeWidth="0.9"
              />
            </pattern>
            <linearGradient id="glass-base-dome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B404C" />
              <stop offset="55%" stopColor="#1E222B" />
              <stop offset="100%" stopColor="#11131A" />
            </linearGradient>
            <linearGradient id="glass-limb-shell" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="glass-joint-collar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <filter id="glass-arm-shadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="3"
                floodColor="#0F172A"
                floodOpacity="0.14"
              />
            </filter>
            <linearGradient id="scan-beam-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(192,24,46,0.22)" />
              <stop offset="100%" stopColor="rgba(192,24,46,0.0)" />
            </linearGradient>
          </defs>

          {/* Studio Blueprint Mat */}
          <rect x="0" y="0" width="760" height="250" fill="url(#studio-grid)" />

          {/* Overhead Camera Module */}
          <g transform="translate(78, 8)">
            <rect
              x="0"
              y="0"
              width="48"
              height="16"
              rx="4"
              fill="#11131C"
            />
            <circle cx="24" cy="14" r="3.5" fill="#334155" stroke="#FFFFFF" strokeWidth="1" />
            <circle
              cx="38"
              cy="8"
              r="2"
              fill={phase === "scanning" ? "#EF4444" : "#22C55E"}
            />
            <text
              x="56"
              y="13"
              fill="#475569"
              fontSize="13"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              KAMERA · SCENE2MODEL
            </text>
          </g>

          {/* Subtle Crimson Camera Scan Beam */}
          {phase === "scanning" ? (
            <ScanBeam shouldReduceMotion={shouldReduceMotion} />
          ) : null}

          {/* Scanning Pad */}
          <g>
            <rect
              x="54"
              y="122"
              width="96"
              height="56"
              rx="10"
              fill="#FFFFFF"
              stroke={activeCardId !== null ? "#C0182E" : "#CBD5E1"}
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text
              x="102"
              y="196"
              textAnchor="middle"
              fill="#475569"
              fontSize="13"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              SNÍMACIA ZÓNA
            </text>

            {activeCardId !== null && phase === "scanning" ? (
              <g transform="translate(80, 126)">
                <rect
                  x="0"
                  y="0"
                  width="44"
                  height="48"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#C0182E"
                  strokeWidth="2"
                />
                <foreignObject x="5" y="6" width="34" height="34">
                  <CardArtwork cardId={activeCardId} />
                </foreignObject>
              </g>
            ) : null}
          </g>

          {/* 4 Drop Chute Alignment Guides along bottom edge (md+ 4-column bay match) */}
          <g className="hidden md:block">
            {GAME_CATEGORIES.map((cat) => {
              const x = TRAY_DROP_X[cat.id];
              const accent = TRAY_ACCENT[cat.id];
              const count = assignedByCategory[cat.id].length;
              const isTargeted =
                targetCategory === cat.id &&
                (phase === "placing" || phase === "error");
              const chuteColors = getDropChuteColors(
                isTargeted,
                phase,
                count,
                accent,
              );

              return (
                <g key={cat.id}>
                  <line
                    x1={x}
                    y1="202"
                    x2={x}
                    y2="246"
                    stroke={chuteColors.stroke}
                    strokeWidth={isTargeted ? 2.5 : 1.2}
                    strokeDasharray="3 3"
                    opacity={isTargeted ? 1 : 0.45}
                  />
                  <circle
                    cx={x}
                    cy="244"
                    r={isTargeted ? 5 : 3.5}
                    fill={chuteColors.fill}
                  />
                </g>
              );
            })}
          </g>

          {/* Anodized Aluminum Linear Rail Track */}
          <rect
            x="150"
            y="228"
            width="430"
            height="8"
            rx="4"
            fill="#E2E0DA"
            stroke="#CBD5E1"
            strokeWidth="1"
          />

          {/* Glass-Style Soft-3D Articulated Robotic Arm */}
          {/* 1. Dome Base Carriage (back layer on linear rail) */}
          <motion.g
            style={{ x: smoothBaseX, y: BASE_Y }}
            filter="url(#glass-arm-shadow)"
          >
            <path
              d="M -29 10 L -29 7 C -29 -13 -16 -24 0 -24 C 16 -24 29 -13 29 7 L 29 10 C 29 13 26 15 22 15 L -22 15 C -26 15 -29 13 -29 10 Z"
              fill="url(#glass-base-dome)"
            />
            {/* Subtle top glass rim */}
            <path
              d="M -22 -3 C -19 -15 -10 -21 0 -21 C 10 -21 19 -15 22 -3"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* 2. Upper Link: Tapered white/silver glass capsule */}
          <g filter="url(#glass-arm-shadow)">
            <motion.path
              d={upperArmPath}
              fill="url(#glass-limb-shell)"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
          </g>

          {/* Shoulder collar & dark pivot pin */}
          <motion.g style={{ x: smoothBaseX, y: BASE_Y }}>
            <circle
              cx="0"
              cy="0"
              r="10.5"
              fill="url(#glass-joint-collar)"
              opacity="0.55"
            />
            <circle cx="0" cy="0" r="5" fill="#181B24" />
          </motion.g>

          {/* 3. Glass-Style Dobot Suction Cup + Held Card (emerges behind forearm tip) */}
          <motion.g
            style={{ x: effX, y: effY }}
            filter="url(#glass-arm-shadow)"
          >
            {/* Held card sits flush against the suction cup lip */}
            {heldCardId !== null ? (
              <g transform="translate(-19, 27)">
                <rect
                  x="0"
                  y="0"
                  width="38"
                  height="42"
                  rx="6"
                  fill="#FFFFFF"
                  stroke={phase === "error" ? "#DC2626" : "#11131C"}
                  strokeWidth="2"
                />
                <foreignObject x="4" y="5" width="30" height="30">
                  <CardArtwork cardId={heldCardId} />
                </foreignObject>
              </g>
            ) : null}

            {/* Wrist neck (matches dark dome & pivot material) */}
            <rect
              x="-5.5"
              y="0"
              width="11"
              height="10"
              rx="3"
              fill="url(#glass-base-dome)"
            />

            {/* Silver glass collar ring (matches shoulder hub) */}
            <rect
              x="-8"
              y="9"
              width="16"
              height="5.5"
              rx="2.75"
              fill="url(#glass-joint-collar)"
              stroke="#CBD5E1"
              strokeWidth="0.7"
            />
            {/* Subtle phase status LED */}
            <circle
              cx="0"
              cy="11.75"
              r="1.7"
              fill={getWristLedColor(phase, isHoldingCard)}
            />

            {/* Soft-3D Flared Suction Bell (compresses slightly when holding) */}
            <motion.g
              animate={{ y: suctionShiftY }}
              transition={suctionTransition}
            >
              <path
                d="M -5 14.5 L 5 14.5 C 5.5 18.5 10.5 21 12 25.5 C 12.6 27.2 11.2 28.5 9.2 28.5 L -9.2 28.5 C -11.2 28.5 -12.6 27.2 -12 25.5 C -10.5 21 -5.5 18.5 -5 14.5 Z"
                fill="url(#glass-base-dome)"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth={0.9}
              />
              {/* Soft glass rim highlight matching the dome base */}
              <path
                d="M -7.5 24.5 C -5 21.8 5 21.8 7.5 24.5"
                fill="none"
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </motion.g>
          </motion.g>

          {/* 4. Forearm Link: Tapered white/silver glass capsule (front layer) */}
          <g filter="url(#glass-arm-shadow)">
            <motion.path
              d={forearmPath}
              fill="url(#glass-limb-shell)"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
          </g>

          {/* Elbow dark pivot pin */}
          <motion.g style={{ x: elbowX, y: elbowY }}>
            <circle cx="0" cy="0" r="5.5" fill="#181B24" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
