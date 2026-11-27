import { useCallback, useMemo, useState } from "react";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { InteractiveGlass } from "../components/LiquidGlass/Glass";
import { LiquidGlassButton } from "../components/LiquidGlass/Button";
import { StaticGlass } from "../components/LiquidGlass/StaticGlass";
import { CardArtwork } from "../components/game/CardArtwork";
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

const INITIAL_STATUS = "Vyber si prvú kartičku.";

export function GamePage() {
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [assignedByCategory, setAssignedByCategory] =
    useState<AssignedByCategory>(INITIAL_ASSIGNED);
  const [errors, setErrors] = useState(0);
  const [statusMessage, setStatusMessage] = useState(INITIAL_STATUS);
  const [shakingCategory, setShakingCategory] = useState<CategoryId | null>(
    null,
  );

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

  const handleSelectCard = useCallback(
    (cardId: number) => {
      if (assignedCardIds.has(cardId)) return;

      if (selectedCardId === cardId) {
        setSelectedCardId(null);
        setStatusMessage("Výber zrušený. Vyber si kartičku z mriežky.");
        return;
      }

      const card = GAME_CARDS.find((item) => item.id === cardId);
      setSelectedCardId(cardId);
      setStatusMessage(
        card
          ? `Vybraná kartička č. ${card.id} (${card.label}). Teraz klikni na kategóriu, kam patrí.`
          : `Vybraná kartička č. ${cardId}. Teraz klikni na kategóriu.`,
      );
    },
    [assignedCardIds, selectedCardId],
  );

  const handleSelectCategory = useCallback(
    (categoryId: CategoryId) => {
      if (completed) {
        setStatusMessage(
          "Všetkých 16 kartičiek je už zaradených! Klikni na Hrať znova.",
        );
        return;
      }

      if (selectedCardId === null) {
        setStatusMessage("Najprv klikni na kartičku z mriežky vyššie.");
        return;
      }

      const categoryObj = GAME_CATEGORIES.find((c) => c.id === categoryId);
      const { isCorrect, card } = evaluateAssignment(selectedCardId, categoryId);

      if (!card || !categoryObj) return;

      if (isCorrect) {
        const nextAssigned: AssignedByCategory = {
          ...assignedByCategory,
          [categoryId]: [...assignedByCategory[categoryId], card.id],
        };
        const nextTotal = totalAssigned + 1;
        setAssignedByCategory(nextAssigned);
        setSelectedCardId(null);

        if (nextTotal === TOTAL_GAME_CARDS) {
          setStatusMessage(
            errors === 0
              ? "Výborne! Všetkých 16 kartičiek si zaradil/a bez jedinej chyby."
              : `Hotovo! Všetkých 16 kartičiek je správne zaradených (počet chýb: ${errors}).`,
          );
        } else {
          setStatusMessage(
            `Správne! Kartička č. ${card.id} (${card.label}) patrí do kategórie ${categoryObj.label}. Vyber ďalšiu kartičku.`,
          );
        }
        return;
      }

      setErrors((prev) => prev + 1);
      setShakingCategory(categoryId);
      window.setTimeout(() => {
        setShakingCategory((curr) => (curr === categoryId ? null : curr));
      }, 360);
      setStatusMessage(
        `Skús znova: kartička č. ${card.id} (${card.label}) nepatrí do kategórie ${categoryObj.label}.`,
      );
    },
    [assignedByCategory, completed, errors, selectedCardId, totalAssigned],
  );

  const handleReset = useCallback(() => {
    setSelectedCardId(null);
    setAssignedByCategory(INITIAL_ASSIGNED);
    setErrors(0);
    setShakingCategory(null);
    setStatusMessage(INITIAL_STATUS);
  }, []);

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Header & HUD */}
      <section className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <img
            src="/images/pompom-emblem.jpg"
            alt="Pom-pom BONA"
            className="size-16 shrink-0 object-contain sm:size-24"
          />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#C0182E]">
              HRA
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#181A27] sm:text-4xl sm:leading-[1.12]">
              Zaraď kartičku do kategórie
            </h1>
            <p className="mt-2 max-w-[54ch] text-xs leading-relaxed text-[#525866] sm:text-sm">
              1. Klikni na kartičku. &nbsp; 2. Klikni na kategóriu, kam patrí. V
              každej kategórii sú 4 kartičky.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <StaticGlass
            roundedClass="rounded-full"
            className="border border-[#E5E7EB] !bg-white px-4 py-2 text-xs font-bold text-[#181A27] sm:text-sm"
          >
            <span className="tabular-nums">
              Zaradené: {totalAssigned} / {TOTAL_GAME_CARDS}
            </span>
          </StaticGlass>

          <StaticGlass
            roundedClass="rounded-full"
            className="border border-[#E5E7EB] !bg-white px-4 py-2 text-xs font-bold text-[#181A27] sm:text-sm"
          >
            <span className="tabular-nums">Chyby: {errors}</span>
          </StaticGlass>

          <LiquidGlassButton
            onClick={handleReset}
            className="!bg-white hover:!bg-[#FDF2F4] !text-[#181A27] border border-[#181A27] px-4 py-2 text-xs font-bold sm:text-sm focus-visible:ring-[#181A27] focus-visible:ring-offset-white"
          >
            Hrať znova
          </LiquidGlassButton>
        </div>
      </section>

      {/* Dynamic Status Banner */}
      <div className="mt-6">
        <StaticGlass
          roundedClass="rounded-xl"
          role="status"
          aria-live="polite"
          className="w-full justify-start !bg-[#181A27] px-5 py-3.5 !text-white"
          innerClassName="flex items-center text-left text-sm font-bold"
        >
          {statusMessage}
        </StaticGlass>
      </div>

      {/* 16 Cards Grid */}
      <section className="mt-7">
        <h2 className="text-lg font-extrabold text-[#181A27]">Kartičky</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {GAME_CARDS.map((card) => {
            const isAssigned = assignedCardIds.has(card.id);
            const isSelected = selectedCardId === card.id;

            return (
              <InteractiveGlass
                key={card.id}
                as="button"
                type="button"
                disabled={isAssigned}
                ariaLabel={`Kartička ${card.id}: ${card.label}${isAssigned ? " (zaradená)" : ""}`}
                aria-pressed={isSelected}
                springScale={!isAssigned}
                magnetic={!isAssigned}
                magneticStrength={0.02}
                roundedClass="rounded-xl"
                onClick={() => handleSelectCard(card.id)}
                className={cn(
                  "aspect-[4/4.5] w-full border p-2 transition-colors focus-visible:ring-[#C0182E] focus-visible:ring-offset-white",
                  isAssigned
                    ? "cursor-default border-[#E5E7EB] !bg-[#F8FAFC] opacity-45"
                    : isSelected
                      ? "border-[#C0182E] !bg-[#FDF2F4]/50 ring-2 ring-[#C0182E]"
                      : "border-[#E5E7EB] !bg-white hover:border-[#181A27]/40",
                )}
                innerClassName="relative flex items-center justify-center pt-4"
              >
                <span className="absolute top-0 left-0 inline-flex h-5 min-w-[22px] items-center justify-center rounded-md bg-[#181A27] px-1.5 text-[11px] font-extrabold text-white tabular-nums">
                  {card.id}
                </span>

                {isAssigned ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 inline-flex size-5 items-center justify-center rounded-full bg-[#16A34A] text-white"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                ) : null}

                <div className="size-16 sm:size-[72px]">
                  <CardArtwork cardId={card.id} />
                </div>
              </InteractiveGlass>
            );
          })}
        </div>
      </section>

      {/* 4 Category Drop Zones */}
      <section className="mt-8">
        <h2 className="text-lg font-extrabold text-[#181A27]">Kategórie</h2>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GAME_CATEGORIES.map((category) => {
            const placedIds = assignedByCategory[category.id];
            const progress = getCategoryProgress(
              assignedByCategory,
              category.id,
            );
            const isFull = progress === CARDS_PER_CATEGORY;
            const isShaking = shakingCategory === category.id;

            return (
              <motion.div
                key={category.id}
                animate={
                  isShaking ? { x: [0, -7, 7, -5, 5, 0] } : { x: 0 }
                }
                transition={{ duration: 0.32 }}
              >
                <InteractiveGlass
                  as="button"
                  type="button"
                  ariaLabel={`Kategória ${category.label}, zaradených ${progress} z ${CARDS_PER_CATEGORY}`}
                  roundedClass="rounded-2xl"
                  springScale={!completed}
                  magnetic={false}
                  onClick={() => handleSelectCategory(category.id)}
                  className={cn(
                    "min-h-[215px] w-full border-[1.5px] border-dashed border-[#181A27] p-5 text-left transition-colors focus-visible:ring-[#C0182E] focus-visible:ring-offset-white",
                    category.bgClass,
                    selectedCardId !== null &&
                      !isFull &&
                      "hover:border-[#C0182E]",
                  )}
                  innerClassName="flex h-full min-h-[175px] w-full flex-col items-stretch justify-between text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-lg font-extrabold leading-tight text-[#181A27]">
                      {category.label}
                    </span>
                    <span className="shrink-0 text-sm font-bold text-[#181A27] tabular-nums">
                      {progress} / {CARDS_PER_CATEGORY}
                    </span>
                  </div>

                  {placedIds.length > 0 ? (
                    <div className="my-3 grid grid-cols-2 gap-2">
                      {placedIds.map((id) => (
                        <div
                          key={id}
                          className={cn(
                            "flex items-center gap-1.5 rounded-lg border border-[#181A27]/15 px-2 py-1",
                            category.chipBgClass,
                          )}
                        >
                          <div className="size-6 shrink-0">
                            <CardArtwork cardId={id} />
                          </div>
                          <span className="text-xs font-extrabold tabular-nums">
                            č. {id}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="my-4" />
                  )}

                  <span className="text-xs font-bold text-[#181A27]">
                    {isFull
                      ? "Kategória kompletná ✓"
                      : "Klikni sem pre zaradenie"}
                  </span>
                </InteractiveGlass>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Bottom Explanation Card */}
      <section className="mt-8 pb-4">
        <StaticGlass
          roundedClass="rounded-2xl"
          className="w-full justify-start border border-[#E5E7EB] !bg-white p-5 sm:p-6"
          innerClassName="flex flex-col items-start text-left"
        >
          <h2 className="text-base font-extrabold text-[#181A27]">
            Ako hra nadväzuje na cvičenie
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#525866]">
            Na cvičení triedi tie isté kartičky robotická ruka – každá má
            vlastnú značku, podľa ktorej ju ruka rozpozná a odloží na správne
            miesto. Tu robíš to isté rozhodnutie ty.
          </p>
        </StaticGlass>
      </section>
    </div>
  );
}
