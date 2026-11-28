import { memo } from "react";

interface MarkerBadgeProps {
  cardId: number;
  className?: string;
}

/**
 * Deterministic 4x4 fiducial / Scene2Model visual marker pattern per card ID (1..16).
 * Mirrors how the overhead camera identifies each physical card.
 */
export const MarkerBadge = memo(function MarkerBadge({
  cardId,
  className = "size-4",
}: Readonly<MarkerBadgeProps>) {
  // Encode cardId into a visually distinct 3x3 inner bit pattern inside a solid fiducial border.
  const bits = Array.from({ length: 9 }, (_, i) => {
    const hash = ((cardId * 29 + i * 17 + 7) % 11) > 4;
    return {
      id: `${cardId}-r${Math.floor(i / 3)}-c${i % 3}`,
      filled: i === 4 ? true : hash,
      row: Math.floor(i / 3),
      col: i % 3,
    };
  });

  return (
    <svg
      viewBox="0 0 18 18"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="16.5"
        height="16.5"
        rx="2"
        fill="#FFFFFF"
        stroke="#11131C"
        strokeWidth="1.5"
      />
      {bits.map((bit) => {
        if (!bit.filled) return null;
        return (
          <rect
            key={bit.id}
            x={3 + bit.col * 4}
            y={3 + bit.row * 4}
            width="3.2"
            height="3.2"
            rx="0.4"
            fill="#11131C"
          />
        );
      })}
    </svg>
  );
});

MarkerBadge.displayName = "MarkerBadge";
