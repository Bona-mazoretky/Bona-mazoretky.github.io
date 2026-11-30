import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Award, Check, Play, RotateCcw, Square } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { InteractiveGlass } from "../components/LiquidGlass/Glass";
import { LiquidGlassButton } from "../components/LiquidGlass/Button";
import { StaticGlass } from "../components/LiquidGlass/StaticGlass";
import { CardArtwork } from "../components/game/CardArtwork";
import { MarkerBadge } from "../components/game/MarkerBadge";
import {
  RoboticArmWorkbench,
  type RobotPhase,
} from "../components/game/RoboticArmWorkbench";
import {
  CARDS_PER_CATEGORY,
  evaluateAssignment,
  GAME_CARDS,
  GAME_CATEGORIES,
  getCategoryProgress,
  isGameComplete,
  TOTAL_GAME_CARDS,
  type CategoryId,
} from "../data/gameCards";
import { cn } from "../utils/cn";
import { EASE, SPRING } from "../utils/springConfig";

type AssignedByCategory = Record<CategoryId, number[]>;

const CATEGORY_TOP_BAR: Record<CategoryId, string> = {
  costume: "bg-primary",
  gymnastics: "bg-cat-gymnastics-accent",
  equipment: "bg-cat-equipment-accent",
  competition: "bg-emerald-deep",
};

const STORAGE_KEY = "bona-hra-state-v1";

interface StatusBannerState {
  text: string;
  showKeyHint?: boolean;
  quiet?: boolean;
}

interface PersistedGameState {
  assignedByCategory: AssignedByCategory;
  errors: number;
}

function cloneInitialAssigned(): AssignedByCategory {
  return {
    costume: [],
    gymnastics: [],
    equipment: [],
    competition: [],
  };
}

function parseAssignedByCategory(rawAssigned: unknown): AssignedByCategory {
  const nextAssigned = cloneInitialAssigned();
  if (!rawAssigned || typeof rawAssigned !== "object") {
    return nextAssigned;
  }

  const assignedRecord = rawAssigned as Record<string, unknown>;
  const validCardIds = new Set(GAME_CARDS.map((c) => c.id));
  const seenIds = new Set<number>();

  for (const cat of GAME_CATEGORIES) {
    const list = assignedRecord[cat.id];
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (
        typeof item === "number" &&
        validCardIds.has(item) &&
        !seenIds.has(item)
      ) {
        seenIds.add(item);
        nextAssigned[cat.id].push(item);
      }
    }
  }

  return nextAssigned;
}

function loadPersistedGameState(): PersistedGameState {
  const fallback: PersistedGameState = {
    assignedByCategory: cloneInitialAssigned(),
    errors: 0,
  };
  if (typeof window === "undefined") return fallback;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;

    const record = parsed as Record<string, unknown>;
    const rawErrors = record.errors;
    const errors =
      typeof rawErrors === "number" &&
      Number.isInteger(rawErrors) &&
      rawErrors >= 0
        ? rawErrors
        : 0;

    return {
      assignedByCategory: parseAssignedByCategory(record.assignedByCategory),
      errors,
    };
  } catch {
    return fallback;
  }
}

function buildAutoQueue(
  assigned: AssignedByCategory,
  startFromEmpty: boolean,
) {
  if (startFromEmpty) return [...GAME_CARDS];
  const alreadyPlaced = new Set<number>();
  for (const list of Object.values(assigned)) {
    for (const id of list) alreadyPlaced.add(id);
  }
  return GAME_CARDS.filter((c) => !alreadyPlaced.has(c.id));
}

function getBaySurfaceClass(isDragTarget: boolean): string {
  return isDragTarget ? "ring-1 ring-primary" : "";
}

function getDeckCardTint(isAssigned: boolean, isSelected: boolean): string {
  if (isAssigned) return "var(--color-sand)";
  if (isSelected) return "var(--color-blush-selected)";
  return "var(--color-canvas)";
}

function getDeckCardSurfaceClass(
  isAssigned: boolean,
  isSelected: boolean,
): string {
  if (isAssigned) {
    return "cursor-default opacity-45";
  }
  if (isSelected) {
    return "ring-2 ring-primary";
  }
  return "";
}

function commitCardToCategory(
  prev: AssignedByCategory,
  categoryId: CategoryId,
  cardId: number,
): AssignedByCategory {
  if (prev[categoryId].includes(cardId)) return prev;
  return {
    ...prev,
    [categoryId]: [...prev[categoryId], cardId],
  };
}

function findNextUnassignedCard(assigned: AssignedByCategory) {
  const assignedIds = new Set<number>();
  for (const list of Object.values(assigned)) {
    for (const id of list) assignedIds.add(id);
  }
  return GAME_CARDS.find((c) => !assignedIds.has(c.id)) ?? null;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

interface CompletionSummaryCardProps {
  accuracyPercent: number;
  totalAssigned: number;
  errors: number;
  assignedByCategory: AssignedByCategory;
  shouldReduceMotion: boolean;
  onReset: () => void;
}

function CompletionSummaryCard({
  accuracyPercent,
  totalAssigned,
  errors,
  assignedByCategory,
  shouldReduceMotion,
  onReset,
}: Readonly<CompletionSummaryCardProps>) {
  const stats = [
    { label: "Úspešnosť", value: `${accuracyPercent} %` },
    { label: "Zaradené", value: `${totalAssigned}/${TOTAL_GAME_CARDS}` },
    { label: "Počet chýb", value: String(errors) },
  ];

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={shouldReduceMotion ? { duration: 0.15 } : SPRING.modal}
    >
      <StaticGlass
        variant="tinted"
        tint="var(--color-surface)"
        roundedClass="rounded-2xl"
        className="mt-6 flex w-full p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep/10 text-emerald-deep">
              <Award className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="font-display text-xl font-semibold tracking-snug text-ink sm:text-2xl">
              Všetkých 16 kartičiek{" "}
              <span className="italic text-emerald-deep">roztriedených</span>
            </h2>
          </div>

          <LiquidGlassButton
            variant="filled"
            onClick={onReset}
            innerClassName="gap-2"
            className="min-h-11 shrink-0 px-5 py-3 text-xs font-medium whitespace-nowrap focus-visible:ring-primary focus-visible:ring-offset-white"
          >
            <RotateCcw
              className="size-4 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Hrať znova
          </LiquidGlassButton>
        </div>

        <div className="mt-6 grid grid-cols-3 divide-x divide-rule border-y border-rule py-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.12 : 0.25,
                delay: shouldReduceMotion ? 0 : idx * 0.045,
                ease: EASE.out,
              }}
              className="px-3 first:pl-0 last:pr-0 sm:px-5"
            >
              <div className="text-xs font-medium text-ink-muted">
                {stat.label}
              </div>
              <div className="font-display mt-1 text-2xl font-semibold italic tabular-nums text-ink sm:text-3xl">
                {stat.value}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted">
          {GAME_CATEGORIES.map((cat) => (
            <span key={cat.id} className="inline-flex items-center gap-2">
              <span className="text-ink">{cat.label}</span>
              <span className="font-mono-tech inline-flex items-center gap-1 font-medium tabular-nums text-emerald-deep">
                {assignedByCategory[cat.id].length}/{CARDS_PER_CATEGORY}
                <Check
                  className="size-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
            </span>
          ))}
        </div>
      </StaticGlass>
    </motion.div>
  );
}

export function GamePage() {
  const shouldReduceMotion = useReducedMotion();
  const [initialState] = useState<PersistedGameState>(() =>
    loadPersistedGameState(),
  );

  const initialAssignedIds = useMemo(() => {
    const ids = new Set<number>();
    for (const list of Object.values(initialState.assignedByCategory)) {
      for (const id of list) ids.add(id);
    }
    return ids;
  }, [initialState]);

  const initialNextCard = useMemo(
    () => GAME_CARDS.find((c) => !initialAssignedIds.has(c.id)) ?? null,
    [initialAssignedIds],
  );

  // Start with the first unassigned card already loaded on the scanning pad for zero-friction UX
  const [selectedCardId, setSelectedCardId] = useState<number | null>(
    initialNextCard?.id ?? null,
  );
  const [assignedByCategory, setAssignedByCategory] =
    useState<AssignedByCategory>(initialState.assignedByCategory);
  const [errors, setErrors] = useState(initialState.errors);
  const [statusState, setStatusState] = useState<StatusBannerState>(() => {
    if (!initialNextCard) {
      return {
        text:
          initialState.errors === 0
            ? "Všetkých 16 kartičiek je v priehradkách bez jedinej chyby"
            : `Všetkých 16 kartičiek je roztriedených (počet chýb: ${initialState.errors})`,
      };
    }
    return {
      text: `Pripravená: ${initialNextCard.label} — vyber priehradku`,
      showKeyHint: true,
    };
  });
  const [shakingCategory, setShakingCategory] = useState<CategoryId | null>(
    null,
  );
  const [dragOverCategory, setDragOverCategory] = useState<CategoryId | null>(
    null,
  );
  const [confirmReset, setConfirmReset] = useState(false);

  // Dobot arm simulation state
  const [robotPhase, setRobotPhase] = useState<RobotPhase>(
    initialNextCard ? "carrying" : "idle",
  );
  const [robotCardId, setRobotCardId] = useState<number | null>(
    initialNextCard?.id ?? null,
  );
  const [robotTargetCategory, setRobotTargetCategory] =
    useState<CategoryId | null>(null);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [undoSnapshot, setUndoSnapshot] = useState<PersistedGameState | null>(
    null,
  );

  // Monotonic cancellation token for async animation sequences (manual + auto)
  const runTokenRef = useRef(0);
  const assignedRef = useRef<AssignedByCategory>(
    initialState.assignedByCategory,
  );

  useEffect(() => {
    assignedRef.current = assignedByCategory;
  }, [assignedByCategory]);

  const cancelRunningAnimations = useCallback(() => {
    runTokenRef.current += 1;
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ assignedByCategory, errors }),
      );
    } catch {
      // Ignore storage quota / privacy-mode errors
    }
  }, [assignedByCategory, errors]);

  useEffect(() => {
    if (!confirmReset) return;
    const timer = window.setTimeout(() => setConfirmReset(false), 3500);
    return () => window.clearTimeout(timer);
  }, [confirmReset]);

  useEffect(() => {
    if (!undoSnapshot) return;
    const timer = window.setTimeout(() => setUndoSnapshot(null), 6000);
    return () => window.clearTimeout(timer);
  }, [undoSnapshot]);

  useEffect(() => {
    return () => {
      runTokenRef.current += 1;
    };
  }, []);

  const assignedCardIds = useMemo(() => {
    const ids = new Set<number>();
    for (const list of Object.values(assignedByCategory)) {
      for (const id of list) {
        ids.add(id);
      }
    }
    return ids;
  }, [assignedByCategory]);

  const totalAssigned = assignedCardIds.size;
  const completed = isGameComplete(Array.from(assignedCardIds));

  const activeRobotCard = useMemo(
    () => GAME_CARDS.find((c) => c.id === robotCardId) ?? null,
    [robotCardId],
  );

  const loadCardOntoPad = useCallback(
    async (cardId: number, announce = true) => {
      const card = GAME_CARDS.find((item) => item.id === cardId);
      if (!card) return;
      const token = ++runTokenRef.current;

      setShakingCategory(null);
      setSelectedCardId(card.id);
      setRobotCardId(card.id);
      setRobotTargetCategory(null);
      setRobotPhase("scanning");

      if (announce) {
        setStatusState({
          text: `Načítaná značka S2M-${String(card.id).padStart(2, "0")} (${card.label}). Vyber priehradku pod rukou.`,
          showKeyHint: true,
        });
      }

      await sleep(260);
      if (runTokenRef.current !== token) return;
      setRobotPhase("carrying");
    },
    [],
  );

  const handleSelectCard = useCallback(
    (cardId: number) => {
      if (isAutoRunning || assignedCardIds.has(cardId)) return;
      setConfirmReset(false);
      setUndoSnapshot(null);
      void loadCardOntoPad(cardId, true);
    },
    [assignedCardIds, isAutoRunning, loadCardOntoPad],
  );

  const assignCardManual = useCallback(
    async (cardId: number, categoryId: CategoryId) => {
      const categoryObj = GAME_CATEGORIES.find((c) => c.id === categoryId);
      const { isCorrect, card } = evaluateAssignment(cardId, categoryId);
      if (!card || !categoryObj) return;

      const token = ++runTokenRef.current;
      setConfirmReset(false);
      setUndoSnapshot(null);
      setShakingCategory(null);

      if (isCorrect) {
        const nextAssigned = commitCardToCategory(
          assignedRef.current,
          categoryId,
          card.id,
        );
        assignedRef.current = nextAssigned;
        setAssignedByCategory(nextAssigned);

        const nextRemaining = findNextUnassignedCard(nextAssigned);
        setSelectedCardId(nextRemaining?.id ?? null);

        setRobotCardId(card.id);
        setRobotTargetCategory(categoryId);
        setRobotPhase("placing");
        setStatusState({
          text: `Uložené: S2M-${String(card.id).padStart(2, "0")} (${card.label}) → ${categoryObj.label}.`,
        });

        await sleep(460);
        if (runTokenRef.current !== token) return;

        if (!nextRemaining) {
          setRobotPhase("idle");
          setRobotCardId(null);
          setRobotTargetCategory(null);
          setStatusState({
            text:
              errors === 0
                ? "Všetkých 16 kartičiek je v priehradkách bez jedinej chyby"
                : `Všetkých 16 kartičiek je roztriedených (počet chýb: ${errors})`,
          });
          return;
        }

        void loadCardOntoPad(nextRemaining.id, false);
        return;
      }

      // Wrong category: arm moves toward bay, flashes red error LED, recoils back to hold
      setErrors((prev) => prev + 1);
      setRobotCardId(card.id);
      setRobotTargetCategory(categoryId);
      setRobotPhase("error");
      setShakingCategory(categoryId);
      setStatusState({
        text: `Chyba: ${card.label} (S2M-${String(card.id).padStart(2, "0")}) nepatrí do ${categoryObj.label}. Skús inú priehradku.`,
      });

      await sleep(480);
      if (runTokenRef.current !== token) return;

      setShakingCategory((curr) => (curr === categoryId ? null : curr));
      setRobotPhase("carrying");
      setRobotTargetCategory(null);
    },
    [errors, loadCardOntoPad],
  );

  const handleSelectCategory = useCallback(
    (categoryId: CategoryId) => {
      if (isAutoRunning || completed) return;

      if (selectedCardId === null) {
        const firstUnassigned = GAME_CARDS.find(
          (c) => !assignedCardIds.has(c.id),
        );
        if (firstUnassigned) {
          void loadCardOntoPad(firstUnassigned.id, true);
        }
        return;
      }

      void assignCardManual(selectedCardId, categoryId);
    },
    [
      assignedCardIds,
      assignCardManual,
      completed,
      isAutoRunning,
      loadCardOntoPad,
      selectedCardId,
    ],
  );

  // Keyboard shortcuts 1-4 for fast tactile sorting while watching the arm
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        isAutoRunning ||
        completed ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < GAME_CATEGORIES.length) {
        e.preventDefault();
        handleSelectCategory(GAME_CATEGORIES[idx].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [completed, handleSelectCategory, isAutoRunning]);

  const handleReset = useCallback(() => {
    cancelRunningAnimations();
    setConfirmReset(false);
    setIsAutoRunning(false);
    const hasProgress =
      Object.values(assignedRef.current).some((list) => list.length > 0) ||
      errors > 0;
    setUndoSnapshot(
      hasProgress
        ? {
            assignedByCategory: {
              costume: [...assignedRef.current.costume],
              gymnastics: [...assignedRef.current.gymnastics],
              equipment: [...assignedRef.current.equipment],
              competition: [...assignedRef.current.competition],
            },
            errors,
          }
        : null,
    );
    const freshAssigned = cloneInitialAssigned();
    setAssignedByCategory(freshAssigned);
    assignedRef.current = freshAssigned;
    setErrors(0);
    setShakingCategory(null);
    setDragOverCategory(null);
    setSelectedCardId(1);
    setRobotCardId(1);
    setRobotTargetCategory(null);
    setRobotPhase("carrying");
    setStatusState({
      text: "Hra resetovaná. Kartička č. 1 (Mostík) je pripravená.",
      showKeyHint: true,
    });
  }, [cancelRunningAnimations, errors]);

  const handleUndoReset = useCallback(() => {
    if (!undoSnapshot) return;
    cancelRunningAnimations();
    const restored = undoSnapshot.assignedByCategory;
    setAssignedByCategory(restored);
    assignedRef.current = restored;
    setErrors(undoSnapshot.errors);
    setUndoSnapshot(null);
    setConfirmReset(false);
    setShakingCategory(null);

    const restoredIds = new Set<number>();
    for (const list of Object.values(restored)) {
      for (const id of list) restoredIds.add(id);
    }
    const nextCard = GAME_CARDS.find((c) => !restoredIds.has(c.id)) ?? null;
    setSelectedCardId(nextCard?.id ?? null);
    setRobotCardId(nextCard?.id ?? null);
    setRobotTargetCategory(null);
    setRobotPhase(nextCard ? "carrying" : "idle");
    setStatusState({
      text: "Reset vrátený späť.",
    });
  }, [cancelRunningAnimations, undoSnapshot]);

  const handleResetClick = useCallback(() => {
    if ((totalAssigned > 0 || errors > 0) && !confirmReset) {
      setConfirmReset(true);
      return;
    }
    handleReset();
  }, [confirmReset, errors, handleReset, totalAssigned]);

  // Clean sequential async loop for Auto mode (Scan -> Grip -> Carry to Bay -> Drop -> Next)
  const runAutoSequence = useCallback(async (startFromEmpty: boolean) => {
    const token = ++runTokenRef.current;
    setConfirmReset(false);
    setUndoSnapshot(null);
    setIsAutoRunning(true);

    const queue = buildAutoQueue(assignedRef.current, startFromEmpty);
    setStatusState({
      text: "Auto-simulácia spustená: robotická ruka triedi kartičky.",
    });

    for (const card of queue) {
      if (runTokenRef.current !== token) return;

      const categoryObj = GAME_CATEGORIES.find((c) => c.id === card.category);
      setSelectedCardId(card.id);
      setRobotCardId(card.id);
      setRobotTargetCategory(null);
      setRobotPhase("scanning");
      setStatusState({
        text: `Auto: Skenujem S2M-${String(card.id).padStart(2, "0")} (${card.label})…`,
        quiet: true,
      });

      await sleep(340);
      if (runTokenRef.current !== token) return;

      setRobotPhase("carrying");
      await sleep(280);
      if (runTokenRef.current !== token) return;

      setRobotTargetCategory(card.category);
      setRobotPhase("placing");
      setStatusState({
        text: `Auto: Prenášam S2M-${String(card.id).padStart(2, "0")} → ${categoryObj?.label ?? card.category}`,
        quiet: true,
      });

      await sleep(540);
      if (runTokenRef.current !== token) return;

      setAssignedByCategory((prev) => {
        if (prev[card.category].includes(card.id)) return prev;
        return {
          ...prev,
          [card.category]: [...prev[card.category], card.id],
        };
      });

      await sleep(180);
    }

    if (runTokenRef.current !== token) return;
    setSelectedCardId(null);
    setRobotCardId(null);
    setRobotTargetCategory(null);
    setRobotPhase("idle");
    setIsAutoRunning(false);
    setStatusState({
      text: "Auto-simulácia dokončená: robotická ruka roztriedila všetkých 16 kartičiek.",
    });
  }, []);

  const toggleAutoDemo = useCallback(() => {
    setConfirmReset(false);
    setUndoSnapshot(null);
    if (isAutoRunning) {
      cancelRunningAnimations();
      setIsAutoRunning(false);
      const next = GAME_CARDS.find((c) => !assignedCardIds.has(c.id));
      if (next) {
        void loadCardOntoPad(next.id, false);
      } else {
        setRobotPhase("idle");
        setRobotCardId(null);
        setRobotTargetCategory(null);
      }
      setStatusState({
        text: "Auto-simulácia pozastavená. Pokračuj manuálne.",
      });
      return;
    }

    if (completed) {
      cancelRunningAnimations();
      const freshAssigned = cloneInitialAssigned();
      setAssignedByCategory(freshAssigned);
      assignedRef.current = freshAssigned;
      setErrors(0);
      void runAutoSequence(true);
      return;
    }

    void runAutoSequence(false);
  }, [
    assignedCardIds,
    cancelRunningAnimations,
    completed,
    isAutoRunning,
    loadCardOntoPad,
    runAutoSequence,
  ]);

  const totalAttempts = TOTAL_GAME_CARDS + errors;
  const accuracyPercent = Math.round((TOTAL_GAME_CARDS / totalAttempts) * 100);

  return (
    <div className="mx-auto max-w-290 p-4 sm:px-6 sm:py-8">
      {/* Compact Header & HUD */}
      <section className="flex flex-col justify-between gap-3 border-b border-rule pb-4 lg:flex-row lg:items-center lg:gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            Simulácia <span className="italic text-primary">robotickej ruky</span>
          </h1>
          <p className="mt-1 text-xs leading-snug text-ink-muted sm:hidden">
            Vyber kartičku a ťukni na priehradku pod ramenom robota
          </p>
          <p className="mt-1 hidden text-sm text-ink-muted sm:block">
            Vyber kartičku napravo (alebo nechaj automatický posun) a klikni na
            priehradku priamo pod ramenom robota, prípadne použi klávesy{" "}
            <kbd className="rounded border border-rule bg-white px-2 py-0.5 font-mono-tech text-xs font-medium text-ink">
              1–4
            </kbd>
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <LiquidGlassButton
            variant="filled"
            tint={isAutoRunning ? "var(--color-navy)" : undefined}
            onClick={toggleAutoDemo}
            innerClassName="gap-2"
            className="min-h-11 px-4 py-2 text-xs font-medium whitespace-nowrap focus-visible:ring-primary focus-visible:ring-offset-canvas"
          >
            {isAutoRunning ? (
              <>
                <Square
                  className="size-4 shrink-0 fill-current"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Zastaviť auto
              </>
            ) : (
              <>
                <Play
                  className="size-4 shrink-0 fill-current"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Auto simulácia
              </>
            )}
          </LiquidGlassButton>

          <LiquidGlassButton
            variant={confirmReset ? "tinted" : "glass"}
            tint={confirmReset ? "var(--color-rose-tint)" : undefined}
            onClick={handleResetClick}
            className={cn(
              "min-h-11 px-4 py-2 text-xs font-medium whitespace-nowrap focus-visible:ring-offset-canvas",
              confirmReset
                ? "text-primary focus-visible:ring-primary"
                : "text-navy focus-visible:ring-navy",
            )}
          >
            <motion.span
              key={confirmReset ? "confirm" : "idle"}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, ease: EASE.out }}
              className="inline-flex items-center gap-2"
            >
              <RotateCcw className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {confirmReset ? (
                <>
                  <span className="hidden sm:inline">Naozaj reset?</span>
                  <span className="sm:hidden">Naozaj?</span>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">Hrať znova</span>
                  <span className="sm:hidden">Reset</span>
                </>
              )}
            </motion.span>
          </LiquidGlassButton>
        </div>
      </section>

      {/* Responsive Cockpit: Desktop = side-by-side equal height; Mobile = compact thumb-friendly workbench + horizontal card strip */}
      <section className="mt-4 grid grid-cols-1 items-start gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-game-split lg:items-stretch">
        {/* LEFT: Unified Workbench */}
        <StaticGlass
          variant="tinted"
          tint="var(--color-surface)"
          roundedClass="rounded-2xl"
          className="w-full min-w-0"
          innerClassName="flex min-w-0 flex-col"
        >
          <RoboticArmWorkbench
            phase={robotPhase}
            activeCardId={robotCardId}
            activeCardLabel={activeRobotCard?.label ?? null}
            targetCategory={robotTargetCategory}
            assignedByCategory={assignedByCategory}
            isAutoRunning={isAutoRunning}
          />

          {/* 4 Directly Integrated Clickable & Droppable Sorting Bays */}
          <div className="grid auto-rows-fr grid-cols-2 gap-2 border-t border-rule bg-paper-warm p-2 md:grid-cols-4">
            {GAME_CATEGORIES.map((category, idx) => {
              const placedIds = assignedByCategory[category.id];
              const progress = getCategoryProgress(
                assignedByCategory,
                category.id,
              );
              const isShaking = shakingCategory === category.id;
              const isDragTarget = dragOverCategory === category.id;
              const slotIndices = [0, 1, 2, 3] as const;

              return (
                <motion.div
                  key={category.id}
                  className="h-full"
                  animate={
                    isShaking && !shouldReduceMotion
                      ? { x: [0, -6, 6, -4, 4, 0] }
                      : { x: 0 }
                  }
                  transition={
                    shouldReduceMotion ? { duration: 0 } : { duration: 0.3 }
                  }
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverCategory(category.id);
                  }}
                  onDragLeave={() => {
                    setDragOverCategory((curr) =>
                      curr === category.id ? null : curr,
                    );
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverCategory(null);
                    if (isAutoRunning) return;
                    const raw = e.dataTransfer.getData("text/plain");
                    const droppedId = Number(raw);
                    if (Number.isInteger(droppedId) && droppedId > 0) {
                      void assignCardManual(droppedId, category.id);
                    }
                  }}
                >
                  <InteractiveGlass
                    as="button"
                    type="button"
                    variant="tinted"
                    tint={
                      isDragTarget
                        ? "var(--color-blush-selected)"
                        : category.tintColor
                    }
                    ariaLabel={`Priehradka ${idx + 1}: ${category.label}, ${progress} z ${CARDS_PER_CATEGORY}`}
                    roundedClass="rounded-lg"
                    springScale={!completed && !isAutoRunning}
                    magnetic={false}
                    onClick={() => handleSelectCategory(category.id)}
                    className={cn(
                      "size-full p-2 text-left transition-colors focus-visible:ring-primary focus-visible:ring-offset-paper-warm md:p-3",
                      getBaySurfaceClass(isDragTarget),
                    )}
                    innerClassName="flex h-full w-full flex-col items-stretch justify-between gap-2 text-left"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-1 md:pb-2">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={cn(
                              "size-2 rounded-full",
                              CATEGORY_TOP_BAR[category.id],
                            )}
                            aria-hidden="true"
                          />
                          <kbd className="inline-flex min-w-5 items-center justify-center rounded border border-ink/15 bg-white/80 px-1 py-0.5 font-mono-tech text-micro font-medium leading-none tracking-caption text-ink-muted">
                            {idx + 1}
                          </kbd>
                        </span>
                        <span className="font-mono-tech text-xs font-medium tabular-nums text-ink">
                          {progress}/{CARDS_PER_CATEGORY}
                        </span>
                      </div>
                      <span className="font-display mt-1 block text-xs font-semibold leading-tight text-ink md:mt-2 md:min-h-9 md:text-sm md:leading-snug">
                        {category.label}
                      </span>
                    </div>

                    {/* Fixed 4-slot single-row tray on mobile/small screens (zero height growth) */}
                    <div className="grid grid-cols-4 gap-1 text-xs md:hidden">
                      {slotIndices.map((slotIdx) => {
                        if (slotIdx >= placedIds.length) {
                          return (
                            <span
                              key={`empty-mobile-${category.id}-${slotIdx}`}
                              aria-hidden="true"
                              className="flex h-5 items-center justify-center rounded border border-dashed border-ink/15 bg-white/45"
                            />
                          );
                        }
                        const id = placedIds[slotIdx];
                        return (
                          <motion.span
                            key={id}
                            initial={
                              shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.92 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: shouldReduceMotion ? 0.12 : 0.18,
                              ease: EASE.out,
                            }}
                            className="block min-w-0"
                          >
                            <StaticGlass
                              as="span"
                              roundedClass="rounded"
                              className="flex h-5 w-full font-mono-tech leading-none tabular-nums"
                              innerClassName="gap-0 font-medium"
                            >
                              #{id}
                            </StaticGlass>
                          </motion.span>
                        );
                      })}
                    </div>

                    {/* Fixed 4-slot tray on md+ */}
                    <div className="hidden gap-1 md:grid md:grid-cols-1 md:grid-rows-4">
                      {slotIndices.map((slotIdx) => {
                        if (slotIdx >= placedIds.length) {
                          return (
                            <span
                              key={`empty-${category.id}-${slotIdx}`}
                              aria-hidden="true"
                              className="flex h-6 items-center justify-center rounded border border-dashed border-ink/15 bg-white/45"
                            />
                          );
                        }
                        const id = placedIds[slotIdx];
                        const placedCard = GAME_CARDS.find((c) => c.id === id);
                        return (
                          <motion.span
                            key={id}
                            initial={
                              shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.95, y: -4 }
                            }
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{
                              duration: shouldReduceMotion ? 0.12 : 0.18,
                              ease: EASE.out,
                            }}
                            className="block min-w-0"
                          >
                            <StaticGlass
                              as="span"
                              roundedClass="rounded"
                              className="flex h-6 w-full px-2 text-xs"
                              innerClassName="justify-start gap-1 font-medium"
                            >
                              <span className="font-mono-tech shrink-0 font-medium tabular-nums">
                                #{id}
                              </span>
                              {placedCard ? (
                                <span className="hidden truncate md:inline">
                                  · {placedCard.shortLabel}
                                </span>
                              ) : null}
                            </StaticGlass>
                          </motion.span>
                        );
                      })}
                    </div>
                  </InteractiveGlass>
                </motion.div>
              );
            })}
          </div>

          {/* Warm Light Status Ticker + Telemetry inside Workbench */}
          <div className="flex h-11 flex-nowrap items-center justify-between gap-3 border-t border-rule bg-paper-warm px-4 text-xs font-medium text-ink sm:text-sm">
            <span
              role="status"
              aria-live={statusState.quiet ? "off" : "polite"}
              className="min-w-0 flex-1 truncate"
            >
              {statusState.text}
            </span>

            {undoSnapshot ? (
              <LiquidGlassButton
                variant="tinted"
                tint="var(--color-rose-tint)"
                onClick={handleUndoReset}
                className="h-7 shrink-0 px-2.5 text-xs font-semibold text-primary focus-visible:ring-primary focus-visible:ring-offset-paper-warm"
              >
                Späť
              </LiquidGlassButton>
            ) : null}

            <div className="font-mono-tech flex shrink-0 items-center gap-3 whitespace-nowrap text-xs font-medium tabular-nums">
              <span className="text-ink">
                {totalAssigned}/{TOTAL_GAME_CARDS}
              </span>
              <span className={errors > 0 ? "text-primary" : "text-ink-muted"}>
                Chyby: {errors}
              </span>
            </div>
          </div>
        </StaticGlass>

        {/* RIGHT (Desktop 4x4) / BOTTOM (Mobile horizontal swipe strip): Marked Card Deck */}
        <StaticGlass
          variant="tinted"
          tint="var(--color-surface)"
          roundedClass="rounded-2xl"
          className="w-full min-w-0"
          innerClassName="flex min-w-0 flex-col"
        >
          <div className="flex items-center justify-between gap-2 border-b border-rule bg-paper-warm px-4 py-2">
            <h2 className="font-mono-tech text-xs font-medium text-ink">
              Kartičky · 16 ks
            </h2>
            <span className="font-mono-tech text-xs font-medium text-ink-muted">
              <span className="lg:hidden">Potiahni →</span>
              <span className="hidden lg:inline">S2M-01–16</span>
            </span>
          </div>

          <div className="scrollbar-none flex touch-pan-x snap-x snap-mandatory scroll-px-2 gap-2 overflow-x-auto bg-paper/60 p-2 [&::-webkit-scrollbar]:hidden lg:grid lg:flex-1 lg:auto-rows-fr lg:grid-cols-4 lg:gap-2 lg:overflow-visible lg:p-2">
            {GAME_CARDS.map((card) => {
              const isAssigned = assignedCardIds.has(card.id);
              const isSelected = selectedCardId === card.id;

              return (
                <div
                  key={card.id}
                  className="w-24 shrink-0 snap-start lg:h-full lg:w-auto"
                  draggable={!isAssigned && !isAutoRunning}
                  onDragStart={(e) => {
                    if (isAssigned || isAutoRunning) return;
                    e.dataTransfer.setData("text/plain", String(card.id));
                    handleSelectCard(card.id);
                  }}
                >
                  <InteractiveGlass
                    as="button"
                    type="button"
                    variant="tinted"
                    tint={getDeckCardTint(isAssigned, isSelected)}
                    aria-disabled={isAssigned || isAutoRunning}
                    ariaLabel={`Kartička ${card.id}: ${card.label}${isAssigned ? " (zaradená)" : ""}`}
                    aria-pressed={isSelected}
                    springScale={!isAssigned && !isAutoRunning}
                    magnetic={false}
                    roundedClass="rounded-lg"
                    onClick={() => handleSelectCard(card.id)}
                    className={cn(
                      "min-h-28 w-full p-2 transition-colors focus-visible:ring-primary focus-visible:ring-offset-white lg:h-full",
                      getDeckCardSurfaceClass(isAssigned, isSelected),
                    )}
                    innerClassName="flex h-full w-full flex-col items-stretch justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={cn(
                          "font-mono-tech text-micro font-medium tracking-caption tabular-nums",
                          isSelected ? "text-primary" : "text-ink-muted",
                        )}
                      >
                        {card.id}
                      </span>

                      {isAssigned ? (
                        <span
                          aria-hidden="true"
                          className="inline-flex size-4 items-center justify-center rounded-full bg-emerald-deep text-white"
                        >
                          <Check className="size-4 p-0.5" strokeWidth={1.5} />
                        </span>
                      ) : (
                        <MarkerBadge cardId={card.id} className="size-4 opacity-80" />
                      )}
                    </div>

                    <div className="mx-auto size-10 sm:size-11">
                      <CardArtwork cardId={card.id} />
                    </div>

                    <span className="w-full truncate border-t border-rule/70 pt-1 text-center text-xs font-medium leading-tight text-ink">
                      {card.shortLabel}
                    </span>
                  </InteractiveGlass>
                </div>
              );
            })}
          </div>
        </StaticGlass>
      </section>

      {/* Peak-End Celebratory Completion Summary Card */}
      {completed ? (
        <CompletionSummaryCard
          accuracyPercent={accuracyPercent}
          totalAssigned={totalAssigned}
          errors={errors}
          assignedByCategory={assignedByCategory}
          shouldReduceMotion={Boolean(shouldReduceMotion)}
          onReset={handleReset}
        />
      ) : null}

      {/* Educational Context Card: Robotická ruka + Scene2Model */}
      <StaticGlass
        variant="tinted"
        tint="var(--color-surface)"
        roundedClass="rounded-2xl"
        className="mt-6 flex w-full p-6 sm:p-8"
        innerClassName="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-8"
      >
        <h2 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl lg:col-span-5">
          Ako funguje fyzická simulácia{" "}
          <span className="italic text-primary">robotickej ruky</span> +
          Scene2Model
        </h2>
        <p className="max-w-65ch text-sm leading-relaxed text-ink-muted lg:col-span-7">
          Táto interaktívna úloha simuluje reálne laboratórne cvičenie z predmetu{" "}
          <strong className="font-semibold text-ink">
            Manažérske hry a simulácie
          </strong>
          . V skutočnom prostredí{" "}
          <strong className="font-semibold text-ink">Scene2Model</strong>{" "}
          sníma horná kamera 16 fyzických kartičiek s vizuálnymi značkami (
          <code className="font-mono-tech text-xs text-ink">
            S2M-01
          </code>{" "}
          až{" "}
          <code className="font-mono-tech text-xs text-ink">
            S2M-16
          </code>
          ), rozpozná ich a{" "}
          <strong className="font-semibold text-ink">
            robotická ruka
          </strong>{" "}
          ich pomocou podtlakovej prísavky automaticky roztriedi do štyroch
          tematických priehradiek: Kostým, Gymnastický prvok, Náčinie a Súťaž.
        </p>
      </StaticGlass>
    </div>
  );
}
