import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Play, RotateCcw, Square } from "lucide-react";
import { motion } from "motion/react";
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

type AssignedByCategory = Record<CategoryId, number[]>;

const INITIAL_ASSIGNED: AssignedByCategory = {
  costume: [],
  gymnastics: [],
  equipment: [],
  competition: [],
};

const CATEGORY_TOP_BAR: Record<CategoryId, string> = {
  costume: "bg-[#C0182E]",
  gymnastics: "bg-[#0284C7]",
  equipment: "bg-[#D97706]",
  competition: "bg-[#15803D]",
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function GamePage() {
  // Start with card #1 already loaded on the scanning pad for zero-friction UX
  const [selectedCardId, setSelectedCardId] = useState<number | null>(1);
  const [assignedByCategory, setAssignedByCategory] =
    useState<AssignedByCategory>(INITIAL_ASSIGNED);
  const [errors, setErrors] = useState(0);
  const [statusMessage, setStatusMessage] = useState(
    "Kartička č. 01 (Mostík) je na snímacej podložke — klikni na priehradku pod rukou (alebo stlač 1–4).",
  );
  const [shakingCategory, setShakingCategory] = useState<CategoryId | null>(
    null,
  );
  const [dragOverCategory, setDragOverCategory] = useState<CategoryId | null>(
    null,
  );

  // Dobot arm simulation state
  const [robotPhase, setRobotPhase] = useState<RobotPhase>("carrying");
  const [robotCardId, setRobotCardId] = useState<number | null>(1);
  const [robotTargetCategory, setRobotTargetCategory] =
    useState<CategoryId | null>(null);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  // Monotonic cancellation token for async animation sequences (manual + auto)
  const runTokenRef = useRef(0);
  const assignedRef = useRef<AssignedByCategory>(INITIAL_ASSIGNED);
  assignedRef.current = assignedByCategory;

  const cancelRunningAnimations = useCallback(() => {
    runTokenRef.current += 1;
    setIsBusy(false);
  }, []);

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

      setSelectedCardId(card.id);
      setRobotCardId(card.id);
      setRobotTargetCategory(null);
      setRobotPhase("scanning");

      if (announce) {
        setStatusMessage(
          `Načítaná značka S2M-${String(card.id).padStart(2, "0")} (${card.label}) — vyber priehradku pod rukou (1–4).`,
        );
      }

      await sleep(260);
      if (runTokenRef.current !== token) return;
      setRobotPhase("carrying");
    },
    [],
  );

  const handleSelectCard = useCallback(
    (cardId: number) => {
      if (isAutoRunning || isBusy || assignedCardIds.has(cardId)) return;
      void loadCardOntoPad(cardId, true);
    },
    [assignedCardIds, isAutoRunning, isBusy, loadCardOntoPad],
  );

  const assignCardManual = useCallback(
    async (cardId: number, categoryId: CategoryId) => {
      const categoryObj = GAME_CATEGORIES.find((c) => c.id === categoryId);
      const { isCorrect, card } = evaluateAssignment(cardId, categoryId);
      if (!card || !categoryObj) return;

      const token = ++runTokenRef.current;
      setIsBusy(true);

      if (isCorrect) {
        setRobotCardId(card.id);
        setRobotTargetCategory(categoryId);
        setRobotPhase("placing");
        setStatusMessage(
          `Ruka prenáša S2M-${String(card.id).padStart(2, "0")} (${card.label}) do priehradky ${categoryObj.label}…`,
        );

        // Wait for the rigid IK arm to visibly arrive over the target bay before dropping
        await sleep(460);
        if (runTokenRef.current !== token) return;

        const nextAssignedIds = new Set(assignedCardIds);
        nextAssignedIds.add(card.id);

        setAssignedByCategory((prev) => {
          if (prev[categoryId].includes(card.id)) return prev;
          return {
            ...prev,
            [categoryId]: [...prev[categoryId], card.id],
          };
        });

        const nextRemaining = GAME_CARDS.find((c) => !nextAssignedIds.has(c.id));

        if (!nextRemaining) {
          setSelectedCardId(null);
          setRobotPhase("idle");
          setRobotCardId(null);
          setRobotTargetCategory(null);
          setIsBusy(false);
          setStatusMessage(
            errors === 0
              ? "Výborne! Všetkých 16 kartičiek je v priehradkách bez jedinej chyby."
              : `Hotovo! Všetkých 16 kartičiek je roztriedených (počet chýb: ${errors}).`,
          );
          return;
        }

        setStatusMessage(
          `Uložené: S2M-${String(card.id).padStart(2, "0")} (${card.label}) → ${categoryObj.label}.`,
        );

        await sleep(180);
        if (runTokenRef.current !== token) return;

        setIsBusy(false);
        void loadCardOntoPad(nextRemaining.id, false);
        return;
      }

      // Wrong category: arm moves toward bay, flashes red error LED, recoils back to hold
      setErrors((prev) => prev + 1);
      setRobotCardId(card.id);
      setRobotTargetCategory(categoryId);
      setRobotPhase("error");
      setShakingCategory(categoryId);
      setStatusMessage(
        `Chyba: ${card.label} (S2M-${String(card.id).padStart(2, "0")}) nepatrí do ${categoryObj.label}. Skús inú priehradku.`,
      );

      await sleep(480);
      if (runTokenRef.current !== token) return;

      setShakingCategory((curr) => (curr === categoryId ? null : curr));
      setRobotPhase("carrying");
      setRobotTargetCategory(null);
      setIsBusy(false);
    },
    [assignedCardIds, errors, loadCardOntoPad],
  );

  const handleSelectCategory = useCallback(
    (categoryId: CategoryId) => {
      if (isAutoRunning || isBusy || completed) return;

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
      isBusy,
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
        isBusy ||
        completed ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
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
  }, [completed, handleSelectCategory, isAutoRunning, isBusy]);

  const handleReset = useCallback(() => {
    cancelRunningAnimations();
    setIsAutoRunning(false);
    setAssignedByCategory(INITIAL_ASSIGNED);
    assignedRef.current = INITIAL_ASSIGNED;
    setErrors(0);
    setShakingCategory(null);
    setDragOverCategory(null);
    setSelectedCardId(1);
    setRobotCardId(1);
    setRobotTargetCategory(null);
    setRobotPhase("carrying");
    setStatusMessage(
      "Hra resetovaná. Kartička č. 01 (Mostík) je pripravená — vyber priehradku pod rukou (1–4).",
    );
  }, [cancelRunningAnimations]);

  // Clean sequential async loop for Auto mode (Scan -> Grip -> Carry to Bay -> Drop -> Next)
  const runAutoSequence = useCallback(async (startFromEmpty: boolean) => {
    const token = ++runTokenRef.current;
    setIsAutoRunning(true);
    setIsBusy(true);

    const alreadyPlaced = new Set<number>();
    if (!startFromEmpty) {
      for (const list of Object.values(assignedRef.current)) {
        for (const id of list) alreadyPlaced.add(id);
      }
    }

    const queue = GAME_CARDS.filter((c) => !alreadyPlaced.has(c.id));

    for (const card of queue) {
      if (runTokenRef.current !== token) return;

      const categoryObj = GAME_CATEGORIES.find((c) => c.id === card.category);
      setSelectedCardId(card.id);
      setRobotCardId(card.id);
      setRobotTargetCategory(null);
      setRobotPhase("scanning");
      setStatusMessage(
        `[AUTO] Skenujem S2M-${String(card.id).padStart(2, "0")} (${card.label})…`,
      );

      await sleep(340);
      if (runTokenRef.current !== token) return;

      setRobotPhase("carrying");
      await sleep(280);
      if (runTokenRef.current !== token) return;

      setRobotTargetCategory(card.category);
      setRobotPhase("placing");
      setStatusMessage(
        `[AUTO] Prenášam S2M-${String(card.id).padStart(2, "0")} → ${categoryObj?.label ?? card.category}`,
      );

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
    setIsBusy(false);
    setStatusMessage(
      "Auto-simulácia dokončená: robotická ruka roztriedila všetkých 16 kartičiek.",
    );
  }, []);

  const toggleAutoDemo = useCallback(() => {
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
      setStatusMessage("Auto-simulácia pozastavená. Pokračuj manuálne.");
      return;
    }

    if (completed) {
      cancelRunningAnimations();
      setAssignedByCategory(INITIAL_ASSIGNED);
      assignedRef.current = INITIAL_ASSIGNED;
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

  return (
    <div className="mx-auto max-w-[1160px] px-3 py-4 sm:px-6 sm:py-8">
      {/* Compact Header & HUD (mobile-optimized single-glance controls) */}
      <section className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center lg:gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#11131C] sm:text-4xl">
            Simulácia robotickej ruky
          </h1>
          <p className="mt-1 hidden text-sm text-[#525866] sm:block">
            Vyber kartičku napravo (alebo nechaj automatický posun) a klikni na
            priehradku priamo pod ramenom robota, prípadne použi klávesy{" "}
            <kbd className="rounded border border-[#E4E2DC] bg-white px-1.5 py-0.5 font-mono-tech text-[11px] font-bold text-[#11131C]">
              1–4
            </kbd>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
          <StaticGlass
            roundedClass="rounded-full"
            className="border border-[#E4E2DC] !bg-white px-3 py-1.5 text-[11px] font-bold text-[#11131C] sm:px-3.5 sm:text-xs"
          >
            <span className="font-mono-tech">
              {totalAssigned}/{TOTAL_GAME_CARDS}
            </span>
          </StaticGlass>

          <StaticGlass
            roundedClass="rounded-full"
            className="border border-[#E4E2DC] !bg-white px-3 py-1.5 text-[11px] font-bold text-[#11131C] sm:px-3.5 sm:text-xs"
          >
            <span className="font-mono-tech">Chyby: {errors}</span>
          </StaticGlass>

          <LiquidGlassButton
            onClick={toggleAutoDemo}
            className={cn(
              "px-3 py-1.5 text-[11px] font-bold whitespace-nowrap sm:px-3.5 sm:text-xs focus-visible:ring-[#C0182E] focus-visible:ring-offset-[#FAFAF8]",
              isAutoRunning
                ? "!bg-[#11131C] hover:!bg-[#232738] !text-white"
                : "!bg-[#C0182E] hover:!bg-[#9E1023] !text-white shadow-[0_4px_12px_rgba(192,24,46,0.24)]",
            )}
          >
            <span className="inline-flex items-center gap-1.5">
              {isAutoRunning ? (
                <>
                  <Square className="size-3 fill-current" aria-hidden="true" />
                  Zastaviť auto
                </>
              ) : (
                <>
                  <Play className="size-3 fill-current" aria-hidden="true" />
                  Auto simulácia
                </>
              )}
            </span>
          </LiquidGlassButton>

          <LiquidGlassButton
            onClick={handleReset}
            className="!bg-white hover:!bg-[#F3F0EA] !text-[#11131C] border border-[#11131C] px-3 py-1.5 text-[11px] font-bold whitespace-nowrap sm:px-3.5 sm:text-xs focus-visible:ring-[#11131C] focus-visible:ring-offset-[#FAFAF8]"
          >
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw className="size-3" aria-hidden="true" />
              <span className="hidden sm:inline">Hrať znova</span>
              <span className="sm:hidden">Reset</span>
            </span>
          </LiquidGlassButton>
        </div>
      </section>

      {/* Responsive Cockpit: Desktop = side-by-side; Mobile = compact thumb-friendly workbench + horizontal card strip */}
      <section className="mt-4 grid grid-cols-1 items-start gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-[1.28fr_0.72fr]">
        {/* LEFT: Unified Workbench (Light Editorial Instrument Window) */}
        <div className="overflow-hidden rounded-2xl border border-[#E4E2DC] bg-white shadow-[0_14px_38px_rgba(17,19,28,0.06)]">
          <RoboticArmWorkbench
            phase={robotPhase}
            activeCardId={robotCardId}
            activeCardLabel={activeRobotCard?.label ?? null}
            targetCategory={robotTargetCategory}
            assignedByCategory={assignedByCategory}
            isAutoRunning={isAutoRunning}
          />

          {/* 4 Directly Integrated Clickable & Droppable Sorting Bays */}
          <div className="grid grid-cols-2 gap-2 border-t border-[#E4E2DC] bg-[#F3F0EA] p-2.5 sm:grid-cols-4 sm:gap-2.5 sm:p-3">
            {GAME_CATEGORIES.map((category, idx) => {
              const placedIds = assignedByCategory[category.id];
              const progress = getCategoryProgress(
                assignedByCategory,
                category.id,
              );
              const isFull = progress === CARDS_PER_CATEGORY;
              const isShaking = shakingCategory === category.id;
              const isDragTarget = dragOverCategory === category.id;

              return (
                <motion.div
                  key={category.id}
                  animate={isShaking ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                  transition={{ duration: 0.3 }}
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
                    if (isAutoRunning || isBusy) return;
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
                    ariaLabel={`Priehradka ${idx + 1}: ${category.label}, ${progress} z ${CARDS_PER_CATEGORY}`}
                    roundedClass="rounded-xl"
                    springScale={!completed && !isAutoRunning}
                    magnetic={false}
                    onClick={() => handleSelectCategory(category.id)}
                    className={cn(
                      "min-h-[96px] w-full border p-2.5 text-left transition-colors sm:min-h-[144px] sm:p-3 focus-visible:ring-[#C0182E] focus-visible:ring-offset-[#F3F0EA]",
                      isDragTarget
                        ? "border-[#C0182E] !bg-[#FFF5F6] ring-1 ring-[#C0182E]"
                        : isFull
                          ? "border-[#16A34A]/50 !bg-[#F0FDF4]"
                          : "border-[#E4E2DC] !bg-white hover:border-[#11131C]/40",
                    )}
                    innerClassName="flex h-full min-h-[76px] w-full flex-col items-stretch justify-between text-left sm:min-h-[120px]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={cn(
                            "h-1.5 w-7 rounded-full sm:w-8",
                            CATEGORY_TOP_BAR[category.id],
                          )}
                        />
                        <span className="font-mono-tech text-[10px] font-bold text-[#525866]">
                          <span className="hidden sm:inline">[{idx + 1}] </span>
                          {progress}/{CARDS_PER_CATEGORY}
                        </span>
                      </div>
                      <span className="mt-1.5 block text-xs font-bold leading-snug text-[#11131C] sm:mt-2 sm:text-[13px]">
                        {category.label}
                      </span>
                    </div>

                    {placedIds.length > 0 ? (
                      <div className="mt-1.5 flex flex-wrap gap-1 sm:mt-2">
                        {placedIds.map((id) => (
                          <span
                            key={id}
                            className="inline-flex items-center gap-1 rounded border border-[#E4E2DC] bg-[#FAFAF8] px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#11131C]"
                          >
                            #{String(id).padStart(2, "0")}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="mt-1.5 text-[11px] font-medium text-[#64748B] sm:mt-2">
                        {isFull ? "Kompletné ✓" : "Ťukni pre uloženie"}
                      </span>
                    )}
                  </InteractiveGlass>
                </motion.div>
              );
            })}
          </div>

          {/* Editorial Ink Status Ticker inside Workbench */}
          <div
            role="status"
            aria-live="polite"
            className="border-t border-[#11131C] bg-[#11131C] px-3.5 py-2 text-xs font-medium text-white/90 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            {statusMessage}
          </div>
        </div>

        {/* RIGHT (Desktop 4x4) / BOTTOM (Mobile horizontal swipe strip): Marked Card Deck */}
        <div className="overflow-hidden rounded-2xl border border-[#E4E2DC] bg-white shadow-[0_14px_38px_rgba(17,19,28,0.06)]">
          <div className="flex items-center justify-between gap-2 border-b border-[#E4E2DC] bg-[#F3F0EA] px-4 py-2">
            <h2 className="font-mono-tech text-[11px] font-bold tracking-wider text-[#11131C] uppercase">
              Kartičky · 16 ks
            </h2>
            <span className="font-mono-tech text-[11px] text-[#525866]">
              <span className="lg:hidden">Potiahni →</span>
              <span className="hidden lg:inline">S2M-01–16</span>
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto p-3 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible lg:p-3.5">
            {GAME_CARDS.map((card) => {
              const isAssigned = assignedCardIds.has(card.id);
              const isSelected = selectedCardId === card.id;

              return (
                <div
                  key={card.id}
                  className="w-[72px] shrink-0 snap-start lg:w-auto"
                  draggable={!isAssigned && !isAutoRunning && !isBusy}
                  onDragStart={(e) => {
                    if (isAssigned || isAutoRunning || isBusy) return;
                    e.dataTransfer.setData("text/plain", String(card.id));
                    handleSelectCard(card.id);
                  }}
                >
                  <InteractiveGlass
                    as="button"
                    type="button"
                    disabled={isAssigned || isAutoRunning}
                    ariaLabel={`Kartička ${card.id}: ${card.label}${isAssigned ? " (zaradená)" : ""}`}
                    aria-pressed={isSelected}
                    springScale={!isAssigned && !isAutoRunning}
                    magnetic={false}
                    roundedClass="rounded-xl"
                    onClick={() => handleSelectCard(card.id)}
                    className={cn(
                      "aspect-square w-full border p-1.5 transition-colors focus-visible:ring-[#C0182E] focus-visible:ring-offset-white",
                      isAssigned
                        ? "cursor-default border-[#E4E2DC] !bg-[#F3F0EA]/80 opacity-40"
                        : isSelected
                          ? "border-[#C0182E] !bg-[#FFF5F6] ring-2 ring-[#C0182E]"
                          : "border-[#E4E2DC] !bg-[#FAFAF8] hover:border-[#11131C]/40 hover:!bg-white",
                    )}
                    innerClassName="relative flex items-center justify-center pt-3.5"
                  >
                    <span className="font-mono-tech absolute top-0 left-0 inline-flex h-4 min-w-[20px] items-center justify-center rounded bg-[#11131C] px-1 text-[9px] font-bold text-white">
                      {String(card.id).padStart(2, "0")}
                    </span>

                    {isAssigned ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 right-0 inline-flex size-4 items-center justify-center rounded-full bg-[#16A34A] text-white"
                      >
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="absolute top-0 right-0 opacity-80">
                        <MarkerBadge cardId={card.id} className="size-3.5" />
                      </span>
                    )}

                    <div className="size-11 sm:size-12">
                      <CardArtwork cardId={card.id} />
                    </div>
                  </InteractiveGlass>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
