import { useEffect, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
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
  costume: "#C0182E",
  gymnastics: "#0284C7",
  equipment: "#D97706",
  competition: "#15803D",
};

const PHASE_LABEL: Record<RobotPhase, string> = {
  idle: "READY",
  scanning: "SCAN · QR",
  carrying: "GRIP · HOLD",
  placing: "DROP · BAY",
  error: "MISMATCH",
};

const ARM_SPRING = {
  stiffness: 140,
  damping: 22,
  mass: 0.9,
};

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

  const rawBaseX = useMotionValue(railBaseXTarget);
  const rawTargetX = useMotionValue(targetPoint.x);
  const rawTargetY = useMotionValue(targetPoint.y);

  const smoothBaseX = useSpring(rawBaseX, ARM_SPRING);
  const smoothTargetX = useSpring(rawTargetX, ARM_SPRING);
  const smoothTargetY = useSpring(rawTargetY, ARM_SPRING);

  useEffect(() => {
    rawBaseX.set(railBaseXTarget);
    rawTargetX.set(targetPoint.x);
    rawTargetY.set(targetPoint.y);
  }, [railBaseXTarget, rawBaseX, rawTargetX, rawTargetY, targetPoint.x, targetPoint.y]);

  const ikFrame = useTransform(
    [smoothBaseX, smoothTargetX, smoothTargetY],
    ([bx, tx, ty]: number[]) =>
      solveTwoBoneIK({ x: bx, y: BASE_Y }, { x: tx, y: ty }, UPPER_LINK, LOWER_LINK),
  );

  const elbowX = useTransform(ikFrame, (r) => r.elbow.x);
  const elbowY = useTransform(ikFrame, (r) => r.elbow.y);
  const effX = useTransform(ikFrame, (r) => r.effector.x);
  const effY = useTransform(ikFrame, (r) => r.effector.y);

  const markerCode =
    activeCardId !== null
      ? `S2M-${String(activeCardId).padStart(2, "0")}`
      : "S2M---";

  const isHoldingCard =
    activeCardId !== null &&
    (phase === "carrying" || phase === "placing" || phase === "error");

  const statusDotColor =
    phase === "error"
      ? "#DC2626"
      : phase === "placing"
        ? "#16A34A"
        : phase === "scanning" || phase === "carrying"
          ? "#C0182E"
          : "#64748B";

  return (
    <div className="bg-white text-[#11131C]">
      {/* Warm Editorial Instrument Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E2DC] bg-[#F3F0EA] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className="inline-block size-2 rounded-full"
            style={{ backgroundColor: statusDotColor }}
          />
          <span className="font-mono-tech text-[11px] font-bold tracking-wider text-[#11131C] uppercase">
            Dobot Magician
          </span>
          {isAutoRunning ? (
            <span className="rounded-full bg-[#C0182E] px-2 py-0.5 font-mono-tech text-[10px] font-bold tracking-wider text-white uppercase">
              AUTO
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] text-[#525866]">
          <span>
            <strong className="text-[#11131C]">{PHASE_LABEL[phase]}</strong>
          </span>
          <span className="rounded bg-white px-1.5 py-0.5 font-bold text-[#C0182E] ring-1 ring-[#E4E2DC]">
            {markerCode}
          </span>
          {activeCardLabel ? (
            <span className="hidden font-sans font-bold text-[#11131C] sm:inline">
              {activeCardLabel}
            </span>
          ) : null}
        </div>
      </div>

      {/* Light Studio Drafting Mat & Kinematic Dobot Arm */}
      <div className="relative w-full bg-[#F8F7F4] px-2 pt-2 pb-1">
        <svg
          viewBox="0 0 760 250"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Kinematická simulácia robotickej ruky Dobot Magician"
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
            <linearGradient id="dobot-arm-body" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#262A3B" />
              <stop offset="100%" stopColor="#11131C" />
            </linearGradient>
            <linearGradient id="dobot-forearm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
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
              y="11"
              fill="#64748B"
              fontSize="9"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              CAMERA · SCENE2MODEL
            </text>
          </g>

          {/* Subtle Crimson Camera Scan Beam */}
          {phase === "scanning" ? (
            <motion.polygon
              points="102,24 62,140 142,140"
              fill="url(#scan-beam-light)"
              initial={{ opacity: 0.25 }}
              animate={{ opacity: [0.3, 0.85, 0.3] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            />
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
              y="192"
              textAnchor="middle"
              fill="#64748B"
              fontSize="8.5"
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

          {/* 4 Drop Chute Alignment Guides along bottom edge */}
          {GAME_CATEGORIES.map((cat) => {
            const x = TRAY_DROP_X[cat.id];
            const accent = TRAY_ACCENT[cat.id];
            const count = assignedByCategory[cat.id].length;
            const isTargeted =
              targetCategory === cat.id &&
              (phase === "placing" || phase === "error");

            return (
              <g key={cat.id}>
                <line
                  x1={x}
                  y1="202"
                  x2={x}
                  y2="246"
                  stroke={
                    isTargeted
                      ? phase === "error"
                        ? "#DC2626"
                        : "#16A34A"
                      : accent
                  }
                  strokeWidth={isTargeted ? 2.5 : 1.2}
                  strokeDasharray="3 3"
                  opacity={isTargeted ? 1 : 0.45}
                />
                <circle
                  cx={x}
                  cy="244"
                  r={isTargeted ? 5 : 3.5}
                  fill={
                    isTargeted
                      ? phase === "error"
                        ? "#DC2626"
                        : "#16A34A"
                      : count === 4
                        ? "#16A34A"
                        : accent
                  }
                />
              </g>
            );
          })}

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

          {/* Rigid Articulated Dobot Magician Arm */}
          {/* Upper Link: Deep ink structural arm with crimson racing stripe */}
          <motion.line
            x1={smoothBaseX}
            y1={BASE_Y}
            x2={elbowX}
            y2={elbowY}
            stroke="url(#dobot-arm-body)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <motion.line
            x1={smoothBaseX}
            y1={BASE_Y}
            x2={elbowX}
            y2={elbowY}
            stroke="#C0182E"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Forearm Link: Crisp white Dobot shell with dark outline */}
          <motion.line
            x1={elbowX}
            y1={elbowY}
            x2={effX}
            y2={effY}
            stroke="#11131C"
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          <motion.line
            x1={elbowX}
            y1={elbowY}
            x2={effX}
            y2={effY}
            stroke="url(#dobot-forearm)"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Motorized Base Carriage */}
          <motion.g style={{ x: smoothBaseX, y: BASE_Y }}>
            <rect
              x="-24"
              y="-11"
              width="48"
              height="22"
              rx="6"
              fill="#11131C"
            />
            <circle
              cx="0"
              cy="0"
              r="7"
              fill="#C0182E"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </motion.g>

          {/* Elbow Joint */}
          <motion.g style={{ x: elbowX, y: elbowY }}>
            <circle
              cx="0"
              cy="0"
              r="9"
              fill="#FFFFFF"
              stroke="#11131C"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="0" r="3.5" fill="#C0182E" />
          </motion.g>

          {/* Suction Cup End-Effector + Held Card */}
          <motion.g style={{ x: effX, y: effY }}>
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="13"
              stroke="#11131C"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M-7.5 13 H7.5 L9.5 18 H-9.5 Z"
              fill={
                phase === "error"
                  ? "#DC2626"
                  : isHoldingCard
                    ? "#16A34A"
                    : "#475569"
              }
            />
            <circle
              cx="0"
              cy="0"
              r="5.5"
              fill="#FFFFFF"
              stroke="#11131C"
              strokeWidth="2.2"
            />

            {isHoldingCard && activeCardId !== null ? (
              <g transform="translate(-19, 19)">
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
                  <CardArtwork cardId={activeCardId} />
                </foreignObject>
              </g>
            ) : null}
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
