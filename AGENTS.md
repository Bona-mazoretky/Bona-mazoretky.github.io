# Project Guidelines

## Stack & Gotchas
- **React 19 + Vite + TypeScript + Tailwind CSS v4** (`@tailwindcss/vite`, CSS-first `@theme` in `src/index.css`).
- **Motion**: import from `motion/react` (not `framer-motion`) and use shared springs from `src/utils/springConfig.ts`.
- **Hooks**: `src/hooks/useResizeObserver.ts` relies on React 19 `useEffectEvent` and `src/hooks/useMediaQuery.ts` uses `useSyncExternalStore`; keep React 19+ and reuse these hooks instead of rolling new observers or matchMedia listeners.
- **Glass theme tokens**: `LiquidGlass` relies on `--color-surface`, `--color-text-primary`, `--color-dispersion-cyan`, and `--color-dispersion-amber` defined in `src/index.css`.

## UI Primitives
- **LiquidGlass everywhere**: Default to `LiquidGlass` primitives (`LiquidGlassButton`, `InteractiveGlass`, `StaticGlass`, `Tabs`, `DraggableTabs`) for every surface that can use them — buttons, CTA links, cards, badges, pills, toolbars, modals, containers, tabs, and clickable surfaces — using named imports from `src/components/LiquidGlass/`. Read and follow `.agents/rules/liquid-glass.md` before creating or modifying any UI surface.
- **Class merging**: use `cn()` from `src/utils/cn.ts` for conditional Tailwind classes.

## Verification
- After code changes, run `npm run typecheck && npm run lint && npm run test && npm run build` and confirm all pass with **0 errors and 0 warnings** before reporting done (lint warnings are also important and must be resolved).
