---
name: Mažoretky BONA
description: Crisp club showcase and interactive sorting game for Mažoretky BONA Považská Bystrica
colors:
  primary: "#C0182E"
  primary-hover: "#9E1023"
  oxblood: "#3A0314"
  ink: "#141218"
  ink-muted: "#524D59"
  navy: "#11131C"
  surface: "#FFFFFF"
  paper: "#FAF9F6"
  paper-warm: "#F4EFE9"
  canvas: "#FAFAF8"
  surface-blush: "#FFF0F2"
  border-subtle: "#E4DED7"
  gold-tint: "#FEF3C7"
  gold-ink: "#92400E"
  silver-tint: "#F1F5F9"
  silver-ink: "#475569"
  bronze-tint: "#FFEDD5"
  bronze-ink: "#9A3412"
  emerald-deep: "#15803D"
  status-error: "#DC2626"
  cat-costume: "#FCE7F3"
  cat-gymnastics: "#E0F2FE"
  cat-equipment: "#FEF3C7"
  cat-competition: "#DCFCE7"
typography:
  display:
    fontFamily: "Albert Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 3.2vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  editorial:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.5rem + 3.2vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Albert Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.5rem, 1.25rem + 1.2vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Albert Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Albert Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Albert Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.01em"
  caption:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.01em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "10px 22px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 22px"
  nav-pill-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
  card-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  status-banner:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
---

# Design System: Mažoretky BONA

## Overview

**Creative North Star: "The Championship Clubroom"**

Mažoretky BONA pairs crisp white editorial clarity with energetic crimson accents and warm pastel category coding. The interface feels like a modern Slovak sports club handbook: generous whitespace, unmistakable hierarchy, real competition proof, and tactile interactive cards powered by the `LiquidGlass` physics layer.

**Key Characteristics:**
- Pure white canvas (`#FFFFFF`) anchored by a deep charcoal-navy (`#181A27`) footer and game status bar.
- Blush rose (`#FDF2F4`) hero bands and info cards that soften the transition between header and structured grids.
- Crimson red (`#C0182E`) reserved strictly for active navigation, primary actions, section kickers, and competition years.
- Distinct pastel category coding (`#FCE7F3`, `#E0F2FE`, `#FEF3C7`, `#DCFCE7`) for the 4-bucket sorting game and medal placement pills.

## Colors

A restrained white-and-ink foundation punctuated by BONA crimson and semantic pastel tints for medals and game categories.

### Primary
- **BONA Crimson** (`#C0182E`): Active navigation pill, primary CTA (`Zahrať hru`), section kickers (`O KLUBE`, `ÚSPECHY`, `HRA`), competition years, and inline action links (`Zobraziť →`, `Hrať →`).
- **Crimson Hover** (`#A11225`): Hover and pressed states on primary crimson buttons.

### Secondary
- **Blush Rose** (`#FDF2F4`): Full-width hero bands on `O klube` and `Úspechy`, and the `Kategórie` / `Tréningy a kontakt` info cards.
- **Championship Gold Tint** (`#FEF3C7` with `#92400E` ink): Highlight achievement cards (`Majsterky sveta 2024`, etc.), `1. miesto` badges, and the `Náčinie` category zone.

### Tertiary
- **Medal Silver** (`#F1F5F9` with `#475569` ink): `2. miesto` placement badges.
- **Medal Bronze** (`#FFEDD5` with `#9A3412` ink): `3. miesto` placement badges.
- **Game Category Pastels**: `Kostým` (`#FCE7F3`), `Gymnastický prvok` (`#E0F2FE`), `Náčinie` (`#FEF3C7`), `Súťaž` (`#DCFCE7`).

### Neutral
- **Deep Charcoal-Navy** (`#181A27`): Primary headings, body emphasis, game card number badges, dark status banner, and site footer.
- **Slate Muted** (`#525866`): Subtitles, body paragraphs, trainer roles, and source citations.
- **Pure White** (`#FFFFFF`): Page canvas and elevated card surfaces.
- **Hairline Border** (`#E5E7EB`): Subtle structural framing around white cards and secondary buttons.

### Named Rules
**The Crimson Scarcity Rule.** BONA Crimson (`#C0182E`) is never used for large background blocks outside the hero artwork; in UI chrome it marks only the active route, primary CTA, kickers, and years.

## Typography

**Display Font:** Albert Sans (upright) paired with **Fraunces** (italic editorial accents, `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** Albert Sans (with `system-ui, -apple-system, sans-serif` fallback)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, SFMono-Regular, monospace` fallback) — used for robotic arm telemetry, Scene2Model marker IDs, coordinates, and tabular counters.

**Character:** Expressive neo-grotesque editorial display in natural sentence case paired with a crisp `1rem` (`16px`) Slovak body face and monospace laboratory telemetry.

### Apple HIG Typography Rules
- **Dynamic Type & `rem` scaling:** Root stays at `100%` (`1rem = 16px`), layout spacing scales in `rem`, and touch inputs remain at least `16px` on coarse pointers to prevent iOS auto-zoom.
- **Size-specific tracking:** Large display headings use negative tracking (`-0.02em` to `-0.03em`); body text stays at `0em`; small labels (`11px`–`12px`) use slightly positive tracking (`+0.01em`) and never negative tracking.
- **Inverse leading:** Tight line-height (`1.02`–`1.12`) on display headings, comfortable leading (`1.5`–`1.6`) on body prose.
- **Optical sizing & floor:** `font-optical-sizing: auto` enabled for variable faces (`Albert Sans`, `Fraunces`); minimum text size is `0.6875rem` (`11px`, iOS HIG Caption 2 floor).

### Hierarchy
- **Display** (`600`, `clamp(2.25rem, 1.5rem + 3.2vw, 3.75rem)`, line-height `1.02`, tracking `-0.03em`): Page hero titles (`Mažoretky BONA`, `Kto sú mažoretky BONA`).
- **Headline** (`600`, `clamp(1.5rem, 1.25rem + 1.2vw, 2.25rem)`, line-height `1.12`, tracking `-0.02em`): Section titles (`Čo tu nájdete`, `Vedúca súboru`, `Zoznam úspechov`).
- **Title** (`600`, `1.125rem` / `18px`, line-height `1.3`, tracking `-0.01em`): Card headings (`O klube`, `Úspechy`, `Hra`, `Mgr. Elena Martinková`, category box titles).
- **Body** (`400`, `1rem` / `16px`, line-height `1.6`, tracking `0em`): Descriptions, bios, and game instructions (max `65ch`).
- **Label / Caption** (`500`, `0.75rem` / `12px` and `0.6875rem` / `11px`, tracking `+0.01em`, sentence case): Metadata, counts, keycaps, and Scene2Model marker IDs.

## Layout

Centered single-column container (`max-width: 1120px`, horizontal padding `24px` on desktop, `16px` on mobile) with generous vertical rhythm (`48px` between major sections, `24px`–`32px` inside sections).

- **Úvod:** Full-width hero banner (`16:7` / `20px` radius) → title + CTA split row → 3-column feature card grid (`grid-cols-1 md:grid-cols-3 gap-6`).
- **O klube:** Full-bleed blush hero band (text left, photo right) → single-column `Vedúca súboru` card → 5-column `Trénerky` grid (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4`) → 2-column `Kategórie` & `Tréningy a kontakt` grid.
- **Úspechy:** Full-bleed blush hero band → 3-column gold highlight cards → single-column stacked achievement rows (`gap-3`).
- **Hra:** Compact header with pom-pom badge, instructions, and HUD (`Zaradené`, `Chyby`, `Hrať znova`) → full-width dark status bar → 8×2 card grid (`grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3`) → 4-column category drop zones (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`) → explanation card.

## Elevation & Depth

Flat-by-default tonal layering with crisp `1px` hairline borders (`#E5E7EB`) and subtle specular highlights on interactive `LiquidGlass` surfaces. Heavy drop shadows are avoided; depth is communicated through surface contrast (`#FFFFFF` on `#FDF2F4` or `#E5E7EB` borders) and tactile spring scale on hover/press.

### Named Rules
**The Tactile Feedback Rule.** Static information cards stay flat at rest; interactive surfaces (`LiquidGlassButton`, `InteractiveGlass` cards, `DraggableTabs`) provide physical spring recoil and subtle magnetic pull on pointer interaction.

## Shapes

- **Cards & Containers:** Softly rounded (`16px` for feature/info cards, `12px` for compact trainer/achievement/game cards, `20px` for the home hero banner).
- **Buttons, Nav & Badges:** Full capsule pills (`9999px`) for navigation items, primary/secondary CTAs, HUD counters, and medal placement badges.
- **Game Category Zones:** `16px` rounded containers with `1.5px dashed #181A27` borders to signal interactive drop/click targets.

## Components

### Navigation (`LiquidGlassButton` pills + `MobileNavDrawer`)
- **Style:** Top bar (`64px`–`72px` height) with BONA pom-pom emblem + bold `Mažoretky BONA` wordmark on the left, and capsule navigation pills (`Úvod`, `O klube`, `Úspechy`, `Hra`) on the right (`MobileNavDrawer` on mobile).
- **Active State:** Solid `#C0182E` filled `LiquidGlassButton` pill with `#FFFFFF` text.

### Buttons (`LiquidGlassButton`)
- **Primary:** `#C0182E` background, `#FFFFFF` text, `9999px` radius, `10px 22px` padding.
- **Secondary / Outline:** `#FFFFFF` background, `#181A27` text, `1px solid #181A27` (or `#E5E7EB` for HUD reset), `9999px` radius.

### Feature & Info Cards (`InteractiveGlass` / `StaticGlass`)
- **Corner Style:** `16px` radius (`rounded-2xl`).
- **Background:** `#FFFFFF` (or `#FDF2F4` for club info panels, `#FEF3C7` for achievement highlights).
- **Border:** `1px solid #E5E7EB` (or inset specular rim on `LiquidGlass` surfaces).

### Game Cards & Category Zones (`InteractiveGlass`)
- **Game Card:** `12px` radius, `#FFFFFF` background, `1px solid #E5E7EB`, top-left `#181A27` numbered badge (`1`–`16`), centered illustration. Selected state adds `#C0182E` ring; matched state shows subtle checkmark/dimming or moves into its category.
- **Category Zone:** `16px` radius, `1.5px dashed #181A27`, pastel fill per category, title + `X / 4` counter at top, `Klikni sem pre zaradenie` prompt at bottom.

## Do's and Don'ts

### Do:
- **Do** use `LiquidGlassButton`, `InteractiveGlass`, `StaticGlass`, and `DraggableTabs` from `src/components/LiquidGlass` for all interactive controls and cards.
- **Do** keep all Slovak copy, coach names, competition dates, and category counts faithful to the approved designs.
- **Do** ensure the 8×2 game grid collapses cleanly to 4×4 on tablet and 2×8 on mobile without horizontal overflow.

### Don't:
- **Don't** invent extra pages, unverified competition results, or dark-mode themes not present in the design.
- **Don't** replace the dark status banner (`#181A27`) or pastel category coding in `Hra` with generic monochrome boxes.
- **Don't** use standard `<button>` elements where `LiquidGlassButton` is required by `.agents/rules/liquid-glass.md`.
