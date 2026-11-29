---
trigger: model_decision
description: LiquidGlass UI primitives (LiquidGlassButton, InteractiveGlass, StaticGlass, Tabs, DraggableTabs) and surface variants ("glass", "tinted", "filled"). Read before creating or modifying any button, CTA link, card, badge, container, modal, toolbar, tab, or clickable surface.
---

# LiquidGlass Primitives & Guidelines

Tactile glass design system providing responsive physical feedback, specular highlight glows, 2D magnetic pull, spring scale bloom, and smooth sliding tabs.

---

## 1. Component Selection & Variants

Use named imports directly from each primitive's module under `src/components/LiquidGlass/` (e.g., `import { InteractiveGlass } from "../LiquidGlass/Glass";`), never namespace-style access.

### Component Primitives

| Component | Path | Use Case | Physics & Motion |
|---|---|---|---|
| `InteractiveGlass` | `src/components/LiquidGlass/Glass` | Cards, landmark containers, clickable surfaces (`CaseStudyCard`, `JournalEntry`, `FaqItem`, `ProcessDesktopCard`, `Skills` badges) | Dynamic desktop physics (2D magnetic pull, clamped specular glow, resting 1.0x scale, hold expansion, and dual-stage physical recoil) and mobile touch handling. |
| `StaticGlass` | `src/components/LiquidGlass/StaticGlass` | Non-interactive containers, toolbars, badges, controls, layout shells (`ProcessMobileControls`) | Zero physics overhead. Stripped of motion listeners and spring calculations for optimal performance. |
| `LiquidGlassButton` | `src/components/LiquidGlass/Button` | Tactile interactive buttons and CTA anchor links | Pre-configured `InteractiveGlass` with `as={href ? "a" : "button"}`, resting 1.0x scale, hold-expansion physics, magnetic pull, and keyboard accessibility. |
| `Tabs`, `Tab` | `src/components/LiquidGlass/Tabs` | Segmented controls, filter bars, view switchers | Sliding highlight pill with spring physics, 2 variants (`"capsule"` and `"segmented"`), and keyboard navigation. |
| `DraggableTabs`, `DraggableTab` | `src/components/LiquidGlass/DraggableTabs` | Top navigation bars with interactive draggable pill (`Navbar`) | Extends `Tabs`/`Tab` behavior with pointer-draggable active highlight pill and rubber-band overscroll on desktop. |

### Surface Mapping

Default to `LiquidGlass` for every surface that can be glass:

| UI Surface | Required Primitive | Notes |
|---|---|---|
| Standalone button or CTA link | `<LiquidGlassButton>` | Pass `href` for links; use `variant="filled"` for primary CTAs, `"tinted"` for colored actions, `"glass"` for secondary. |
| Clickable card or interactive surface | `<InteractiveGlass as="article">` | Set `as` (`"div"`, `"button"`, `"a"`, `"article"`, `"span"`) for semantic HTML. |
| Non-interactive card, badge, toolbar, or shell | `<StaticGlass>` | Use `"div"` or `"span"` via `as`. |
| Segmented control, filter bar, or view switcher | `<Tabs>` + `<Tab>` | Use `variant="capsule"` or `"segmented"`. |
| Top navigation bar | `<DraggableTabs>` + `<DraggableTab>` | Pointer-draggable active highlight pill. |

### Glass Variants (`variant` & `tint`)

`StaticGlass`, `InteractiveGlass`, and `LiquidGlassButton` share `GlassVariant = "glass" | "tinted" | "filled"` and an optional `tint?: string` CSS color prop (`--lg-tint` resets to `initial` on nested surfaces unless explicitly passed):

| Variant | Appearance & Behavior | When to Use |
|---|---|---|
| `"glass"` (default) | Translucent frosted surface (`rgb(255 255 255 / 0.6)`, `--color-text-primary`), shifting to `rgb(236 236 240 / 0.85)` on hover/active. With `tint`, applies `--lg-tint` to text color (`.lg-glass-tinted`). | Default cards, containers, secondary buttons, and neutral surfaces. |
| `"tinted"` | Colored translucent surface (`color-mix` 85% `--lg-tint`, intensifying to 100% on hover and darkening on active) with `--color-text-primary` text. | Colored badges, status pills, or tinted cards/buttons; pair with `tint="<css-color>"`. |
| `"filled"` | Saturated CTA surface (`--lg-tint` with `--color-primary` fallback), subtle top-to-bottom sheen gradient, `#ffffff` text, and `opacity: 0.35` when disabled. | Primary CTAs and high-emphasis action buttons. |

---

## 2. Rules & Constraints

1. **Props Allocation**:
   - Reserve physics props (`springScale`, `magnetic`, `magneticStrength`) for `InteractiveGlass` and `LiquidGlassButton`.
   - Use `roundedClass` (e.g., `rounded-2xl`, `rounded-full`, `rounded-xl`, `rounded-lg`) to specify border curvature.
2. **Tabs Variants**:
   - Use `variant="capsule"` (default) for floating stadium pill navigation bars and modals (`rounded-full`).
   - Use `variant="segmented"` for segmented controls and card selectors. Follow concentric geometry ($R_{\text{inner}} = R_{\text{outer}} - \text{padding}$, e.g., outer `rounded-xl` with `p-1.25` padding and inner `rounded-lg`) with dynamic scale-compensated `borderRadius` on the highlight pill.
3. **Border Geometry & Chromatic Dispersion**:
   - Use inset box shadows instead of external 1px border strokes across glass elements.
   - Glass surfaces employ dual-vertical (12 & 6 o'clock) specular rims: key light on top (`inset 0 1px ...`) and ground bounce reflection on bottom (`inset 0 -1px ...`).
   - Glass surfaces and active highlight pills include vertical prismatic chromatic dispersion margins:
     `inset 0 1.5px 2px -0.5px var(--color-dispersion-cyan)`
     `inset 0 -1.5px 2px -0.5px var(--color-dispersion-amber)`
   - Flat inactive tab highlights use inset borders (`box-shadow: inset 0 0 0 1px ...`) without CSS borders.
4. **Non-Reconciling Specular Rim Sheen & Hold Physics**:
   - Use `useTransform` with MotionValue inputs to interpolate reactive inset specular box shadows directly without React component re-renders or compiler bailouts.
   - Update MotionValues directly on pointer tracking without dispatching React component state on pointer move.
   - Clamped sheen coordinates (`normX` and `normY` clamp to $\pm 0.65$ on hold/drag with $0.75\text{px}$ multiplier via `computeReactiveSheenBoxShadow`) prevent rim mask blowout.
   - Resting scale remains 1.0x; scale expansion triggers strictly on pointer hold or touch drag via `computeGlisseBaseScale` and `computeAnisotropicStretch`.
   - Dual-stage physical springs (`glassPress`/`glassRelease` for mouse, `glassTouchPress`/`glassTouchRelease` for touch) deliver tactile physical feedback.
   - The specular highlight renders as a reactive inset bevel (`.liquid-glass-specular-bevel`) that shifts toward the cursor angle without mask-composite exclude stencil cuts, rubber gaskets, or interior surface blobs.
   - Glass containers declare `isolation: isolate` (via Tailwind `isolate`) to bound visual blending to the element.
