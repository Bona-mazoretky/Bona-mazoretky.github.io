# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite + Tailwind CSS + Motion (extending the existing `src/components/LiquidGlass` tactile UI primitives).

## Users

1. **Visitors, parents, and prospective members** discovering Mažoretky BONA (club history, coaches, age categories, training location, and contact details).
2. **Students and evaluators** exploring the interactive sorting game for the university course *Manažérske hry a simulácie* (demonstrating how a robotic arm classifies 16 marked cards into 4 categories).
3. **Club members and supporters** browsing competition results and medal placements across Slovak, European, and World championships.

## Product Purpose

Present Mažoretky BONA from Považská Bystrica in a clear, structured four-page web experience (`Úvod`, `O klube`, `Úspechy`, `Hra`) that combines club identity, verified competition achievements, and an interactive 16-card classification game mirroring a physical robotic-arm sorting exercise.

## Positioning

Combines an authentic local majorette ensemble's 25+ year history and championship record with an interactive educational sorting game tied directly to a physical robotic-arm simulation exercise (*Manažérske hry a simulácie*).

## Operating Context

- **Language:** Slovak (`sk`), with full diacritic support.
- **Navigation:** Four primary routes (`Úvod`, `O klube`, `Úspechy`, `Hra`) accessible from a persistent top navigation bar.
- **Game mechanics (`Hra`):** Two-step click-to-assign interaction (1. select card `1`–`16`, 2. select one of 4 categories: `Kostým`, `Gymnastický prvok`, `Náčinie`, `Súťaž`), tracking `Zaradené: X / 16`, `Chyby: Y`, live feedback banner, and `Hrať znova` reset.

## Capabilities and Constraints

- All copy, coach names, age categories, contact details, achievement records, and game instructions must match the approved PDF/image designs verbatim.
- Must use the existing `src/components/LiquidGlass` primitives (`LiquidGlassButton`, `InteractiveGlass`, `StaticGlass`, `Tabs`/`DraggableTabs`) for interactive surfaces, buttons, cards, and navigation per `.agents/rules/liquid-glass.md`.
- Static client-side web application (no backend required; game state is client-side).

## Brand Commitments

- **Name:** Mažoretky BONA · Považská Bystrica (BONA Majorettes Považská Bystrica).
- **Signature colors:** Crimson red (`#C0182E`), deep charcoal-navy (`#181A27`), crisp white (`#FFFFFF`), and soft blush rose (`#FDF2F4`).
- **Footer attribution:** Left: `Mažoretky BONA · Považská Bystrica` | Right: `Projekt z predmetu Manažérske hry a simulácie`.

## Evidence on Hand

- Approved visual designs for all 4 pages: `Úvod` (PDF), `O klube` (PDF), `Úspechy` (image), `Hra` (PDF).
- Verified club facts: founded 1999/2000 at CVČ Považská Bystrica under Mgr. Elena Martinková (AMaS president); 5 coaches; 4 age categories (`Deti`, `Kadetky`, `Juniorky`, `Seniorky`); 14 chronological competition results (2006–2024).
- Missing raster assets to be generated or sourced cleanly: `FOTO ZO SÚŤAŽE` placeholder on `Úspechy` (unless user supplies a real photo), hero silhouette banner on `Úvod`, club/trophy/pom-pom images, and the 16 numbered card illustrations for `Hra`.

## Product Principles

1. **Clarity over ornament:** Every page has one clear job—orient (`Úvod`), inform (`O klube`), prove (`Úspechy`), or engage (`Hra`).
2. **Fidelity to club truth:** Preserve exact Slovak names, dates, placements, and contact details without invention.
3. **Tactile feedback:** Interactive cards, navigation pills, and game controls respond with physical spring feedback via `LiquidGlass`.
