import { memo } from "react";

interface CardArtworkProps {
  cardId: number;
  className?: string;
}

function CostumeSvg({
  primary,
  accent,
  trim,
  withLabel,
}: Readonly<{
  primary: string;
  accent: string;
  trim: string;
  withLabel?: boolean;
}>) {
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      {/* Shoulders & bodice */}
      <path
        d="M36 14 L43 18 L50 16 L57 18 L64 14 L73 25 L68 55 L64 56 L62 42 L38 42 L36 56 L32 55 L27 25 Z"
        fill={primary}
        stroke="#181A27"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Sleeves */}
      <path
        d="M27 25 L22 52 L29 53 L34 33"
        fill={accent}
        stroke="#181A27"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M73 25 L78 52 L71 53 L66 33"
        fill={accent}
        stroke="#181A27"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Collar / chest panel */}
      <path
        d="M41 18 L50 30 L59 18"
        fill="none"
        stroke={trim}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Waist belt */}
      <rect
        x="37"
        y="40"
        width="26"
        height="5"
        rx="1.5"
        fill={trim}
        stroke="#181A27"
        strokeWidth="1.8"
      />
      {/* Pleated skirt & tails */}
      <path
        d="M37 45 L26 88 L40 84 L46 89 L50 82 L54 89 L60 84 L74 88 L63 45 Z"
        fill={primary}
        stroke="#181A27"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M43 45 L38 84 M50 45 L50 82 M57 45 L62 84"
        stroke="#181A27"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {withLabel ? (
        <text
          x="50"
          y="29"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="800"
          fill="#181A27"
        >
          BONA
        </text>
      ) : null}
    </svg>
  );
}

function PomPomSvg({
  colorA,
  colorB,
  colorC,
}: Readonly<{
  colorA: string;
  colorB: string;
  colorC: string;
}>) {
  const palette = [colorA, colorB, colorC] as const;
  const petals = Array.from({ length: 16 }, (_, idx) => {
    const angle = idx * 22.5;
    const fill = palette[idx % 3];
    return (
      <path
        key={idx}
        d="M50 50 L44 14 Q50 8 56 14 Z"
        fill={fill}
        stroke="#181A27"
        strokeWidth="1.7"
        strokeLinejoin="round"
        transform={`rotate(${angle} 50 50)`}
      />
    );
  });

  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      {petals}
      <circle
        cx="50"
        cy="50"
        r="12"
        fill={colorA}
        stroke="#181A27"
        strokeWidth="2"
      />
      <path
        d="M42 46 Q50 40 58 46 M42 54 Q50 60 58 54"
        fill="none"
        stroke="#181A27"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const CardArtwork = memo(function CardArtwork({
  cardId,
  className = "size-full",
}: Readonly<CardArtworkProps>) {
  return (
    <div className={className}>
      {cardId === 1 && (
        // Mostík (Bridge / backbend)
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <line
            x1="14"
            y1="82"
            x2="86"
            y2="82"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="28"
            cy="58"
            r="6.5"
            fill="#FFFFFF"
            stroke="#181A27"
            strokeWidth="2"
          />
          <path
            d="M24 81 L25 60 Q48 34 69 55 L74 81"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 52 Q50 42 64 52"
            fill="none"
            stroke="#181A27"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M28 64 L22 81 M71 58 L78 81"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}

      {cardId === 2 && (
        <CostumeSvg
          primary="#F9A8D4"
          accent="#FBCFE8"
          trim="#F472B6"
          withLabel
        />
      )}

      {cardId === 3 && (
        // Pohár (Trophy)
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <path
            d="M30 24 C16 24 14 44 29 48"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M70 24 C84 24 86 44 71 48"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M29 18 H71 L66 49 C64 60 57 65 50 65 C43 65 36 60 34 49 Z"
            fill="#F8FAFC"
            stroke="#181A27"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M45 65 V76 H55 V65"
            fill="#E2E8F0"
            stroke="#181A27"
            strokeWidth="2.2"
          />
          <path
            d="M33 76 H67 L70 86 H30 Z"
            fill="#E2E8F0"
            stroke="#181A27"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M37 25 L39 48"
            stroke="#CBD5E1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {cardId === 4 && (
        <PomPomSvg colorA="#DC2626" colorB="#CBD5E1" colorC="#FFFFFF" />
      )}

      {cardId === 5 && (
        <CostumeSvg primary="#166534" accent="#22C55E" trim="#BBF7D0" />
      )}

      {cardId === 6 && (
        // Stojka (Handstand)
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <path
            d="M32 52 C26 42 26 30 33 22"
            fill="none"
            stroke="#181A27"
            strokeWidth="1.6"
            strokeDasharray="3 2"
            strokeLinecap="round"
          />
          <path d="M31 21 L35 24 L31 27 Z" fill="#181A27" />
          <circle
            cx="50"
            cy="70"
            r="6"
            fill="#FFFFFF"
            stroke="#181A27"
            strokeWidth="2"
          />
          <path
            d="M43 86 L46 65 L54 65 L57 86"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M45 45 L55 45 L53 64 L47 64 Z"
            fill="#F1F5F9"
            stroke="#181A27"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M47 45 L41 16 M53 45 L62 18"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      {cardId === 7 && (
        <PomPomSvg colorA="#EAB308" colorB="#FDE047" colorC="#CA8A04" />
      )}

      {cardId === 8 && (
        // Porota (Judges panel)
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          {[22, 40, 58, 76].map((x) => (
            <g key={x}>
              <circle
                cx={x}
                cy="34"
                r="5.5"
                fill="#FFFFFF"
                stroke="#181A27"
                strokeWidth="1.9"
              />
              <path
                d={`M${x - 7} 52 C${x - 7} 43 ${x + 7} 43 ${x + 7} 52`}
                fill="#F8FAFC"
                stroke="#181A27"
                strokeWidth="1.9"
              />
            </g>
          ))}
          <rect
            x="10"
            y="52"
            width="80"
            height="18"
            rx="2"
            fill="#FFFFFF"
            stroke="#181A27"
            strokeWidth="2.2"
          />
          <line
            x1="18"
            y1="70"
            x2="18"
            y2="82"
            stroke="#181A27"
            strokeWidth="2.2"
          />
          <line
            x1="82"
            y1="70"
            x2="82"
            y2="82"
            stroke="#181A27"
            strokeWidth="2.2"
          />
          <rect x="22" y="57" width="12" height="5" fill="#E2E8F0" />
          <rect x="44" y="57" width="12" height="5" fill="#E2E8F0" />
          <rect x="66" y="57" width="12" height="5" fill="#E2E8F0" />
        </svg>
      )}

      {cardId === 9 && (
        // Stupeň víťazov (Podium 1-2-3)
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <rect
            x="14"
            y="56"
            width="24"
            height="26"
            fill="#F8FAFC"
            stroke="#181A27"
            strokeWidth="2"
          />
          <rect
            x="38"
            y="40"
            width="24"
            height="42"
            fill="#FFFFFF"
            stroke="#181A27"
            strokeWidth="2.2"
          />
          <rect
            x="62"
            y="62"
            width="24"
            height="20"
            fill="#F1F5F9"
            stroke="#181A27"
            strokeWidth="2"
          />
          <text
            x="26"
            y="73"
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fill="#181A27"
          >
            2
          </text>
          <text
            x="50"
            y="60"
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            fill="#181A27"
          >
            1
          </text>
          <text
            x="74"
            y="76"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#181A27"
          >
            3
          </text>
        </svg>
      )}

      {cardId === 10 && (
        <CostumeSvg
          primary="#0D9488"
          accent="#14B8A6"
          trim="#99F6E4"
          withLabel
        />
      )}

      {cardId === 11 && (
        // Hviezdica (Cartwheel)
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <path
            d="M25 32 L27 36 L31 38 L27 40 L25 44 L23 40 L19 38 L23 36 Z"
            fill="#CBD5E1"
          />
          <path
            d="M72 24 L74 28 L78 30 L74 32 L72 36 L70 32 L66 30 L70 28 Z"
            fill="#CBD5E1"
          />
          <circle
            cx="51"
            cy="64"
            r="5.5"
            fill="#FFFFFF"
            stroke="#181A27"
            strokeWidth="2"
          />
          <path
            d="M36 80 L48 56 L58 56 L66 80"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M46 42 L56 42 L56 57 L46 57 Z"
            fill="#F1F5F9"
            stroke="#181A27"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M47 42 L26 22 M55 42 L74 22"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      {cardId === 12 && (
        <PomPomSvg colorA="#94A3B8" colorB="#E2E8F0" colorC="#CBD5E1" />
      )}

      {cardId === 13 && (
        // Šnúra (Splits)
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <circle
            cx="50"
            cy="31"
            r="6"
            fill="#FFFFFF"
            stroke="#181A27"
            strokeWidth="2"
          />
          <path
            d="M44 40 L56 40 L58 66 L42 66 Z"
            fill="#F1F5F9"
            stroke="#181A27"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M44 43 L28 52 M56 43 L72 52"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M14 73 L46 66 M54 66 L86 73"
            fill="none"
            stroke="#181A27"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      )}

      {cardId === 14 && (
        <PomPomSvg colorA="#0D9488" colorB="#1E293B" colorC="#5EEAD4" />
      )}

      {cardId === 15 && (
        <CostumeSvg primary="#CA8A04" accent="#EAB308" trim="#FEF08A" />
      )}

      {cardId === 16 && (
        // Medaila 1. miesto
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <path
            d="M37 14 H63 L58 40 H42 Z"
            fill="#E2E8F0"
            stroke="#181A27"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line
            x1="46"
            y1="14"
            x2="48"
            y2="40"
            stroke="#181A27"
            strokeWidth="1.5"
          />
          <line
            x1="54"
            y1="14"
            x2="52"
            y2="40"
            stroke="#181A27"
            strokeWidth="1.5"
          />
          <circle
            cx="50"
            cy="63"
            r="22"
            fill="#FFFFFF"
            stroke="#181A27"
            strokeWidth="2.4"
          />
          <circle
            cx="50"
            cy="63"
            r="17"
            fill="#F8FAFC"
            stroke="#181A27"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <text
            x="50"
            y="54"
            textAnchor="middle"
            fontSize="5"
            fontWeight="700"
            fill="#181A27"
          >
            1. MIESTO
          </text>
          <text
            x="50"
            y="71"
            textAnchor="middle"
            fontSize="16"
            fontWeight="800"
            fill="#181A27"
          >
            1
          </text>
          <text
            x="50"
            y="78"
            textAnchor="middle"
            fontSize="5"
            fontWeight="700"
            fill="#525866"
          >
            2024
          </text>
        </svg>
      )}
    </div>
  );
});

CardArtwork.displayName = "CardArtwork";
