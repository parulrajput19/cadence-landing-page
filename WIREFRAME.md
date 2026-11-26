# Wireframe & Layout Plan — Cadence Landing Page

## 1. Concept & Design Goals
**Product**: **Cadence** — a calm sprint-planning and deep-focus workspace for small product teams.
**Design Direction**: Editorial warmth meets crisp utility. High-contrast ink (`#14181F`) on warm ivory (`#FAF9F6`), paired with burnt terracotta (`#C84B31`) and deep teal (`#1F6E6C`) accents. All graphics are rendered with semantic HTML/CSS and inline SVGs so the project works 100% offline with zero broken assets.

---

## 2. Wireframe Sketches

### Desktop Layout (`>= 1024px`)

```text
+-----------------------------------------------------------------------+
| [Logo] Cadence          Features  Workflow  Pricing  FAQ   [Get Start]|  <- Sticky Header (Flexbox)
+-----------------------------------------------------------------------+
|                                                                       |
|  [Eyebrow Pill: Release 2.4]        +-------------------------------+ |
|  Ship calm work,                    |  Interactive Workspace Mockup | |
|  without the status chaos.          |  [Board | Focus | Timeline]   | |
|                                     |  +-------------------------+  | |
|  Subheadline explaining value...    |  | Task cards & progress   |  | |
|                                     |  +-------------------------+  | |
|  [Start Free]  [Explore Workflow]   +-------------------------------+ |
|  12k+ Teams | 99.9% Uptime | 4.9/5                                    |  <- Hero (2-col CSS Grid)
+-----------------------------------------------------------------------+
|        Trusted by teams at:  [Northstar] [Kite] [Bramble] [Ochre]     |  <- Social Proof Strip
+-----------------------------------------------------------------------+
|                       Feature Highlights                              |
|                [All] [Planning] [Focus] [Collaboration]               |  <- JS Category Filter
|  +-----------------+   +-----------------+   +-----------------+      |
|  | [Icon] Feature  |   | [Icon] Feature  |   | [Icon] Feature  |      |
|  +-----------------+   +-----------------+   +-----------------+      |
|  +-----------------+   +-----------------+   +-----------------+      |
|  | [Icon] Feature  |   | [Icon] Feature  |   | [Icon] Feature  |      |
|  +-----------------+   +-----------------+   +-----------------+      |  <- 3-col CSS Grid
+-----------------------------------------------------------------------+
|                     How Cadence Works (3 Steps)                       |
|  [01 Capture] --------> [02 Sequence] --------> [03 Ship Calmly]      |  <- 3-col Step Grid
+-----------------------------------------------------------------------+
|                     Simple, Predictable Pricing                       |
|                    ( ) Monthly   (*) Annual -20%                      |  <- JS Billing Toggle
|  +-----------------+   +-----------------+   +-----------------+      |
|  | Starter ($0)    |   | Studio ($12) *  |   | Org ($28)       |      |
|  +-----------------+   +-----------------+   +-----------------+      |  <- 3-col Pricing Grid
+-----------------------------------------------------------------------+
|                 Frequently Asked Questions (Accordion)                |
|  [+ Question 1                                                      ] |
|  [+ Question 2                                                      ] |
|  [+ Question 3                                                      ] |
+-----------------------------------------------------------------------+
|                 Ready to reclaim your team's focus?                   |
|              [ Enter work email...        ] [Join Waitlist]           |  <- Validated CTA Form
+-----------------------------------------------------------------------+
|  Cadence           Product          Company          Legal            |
|  Summary & socials Links...         Links...         Links...         |
|  -------------------------------------------------------------------  |
|  (c) 2026 Cadence Inc.                              [Back to top ^]   |  <- Multi-col Footer
+-----------------------------------------------------------------------+
```

### Tablet Layout (`640px – 1023px`)
- Header keeps full links on larger tablets (`>= 768px`) and collapses to a hamburger drawer below `768px`.
- Hero stacks to 1 column (`1fr`) with the text block first and interactive mockup below.
- Feature grid adapts to 2 columns via `repeat(auto-fit, minmax(260px, 1fr))`.
- Pricing cards stack or form a 2+1 layout cleanly; footer uses a 2x2 grid.

### Mobile Layout (`< 640px`)
- Header displays Logo + accessible Menu Toggle button (`aria-expanded`).
- Navigation opens as a full-width vertical drawer with large touch targets (`min-height: 44px`).
- All multi-column grids collapse to single-column vertical flow with comfortable padding (`1rem`–`1.25rem`).
- CTA buttons and email input stack full-width for thumb-friendly tapping.

---

## 3. Responsive Breakpoints & Techniques
1. **Fluid Sizing**: `clamp()` for headings (`h1`, `h2`) and section spacing so typography scales smoothly between `320px` and `1280px+`.
2. **Intrinsic Grids**: `grid-template-columns: repeat(auto-fit, minmax(..., 1fr))` for feature cards.
3. **Media Queries (Mobile-First)**:
   - Base styles: `< 640px` (mobile-first single column)
   - `@media (min-width: 640px)`: wider spacing, horizontal CTA group, 2-col grids
   - `@media (min-width: 768px)`: inline desktop navigation bar, expanded footer columns
   - `@media (min-width: 1024px)`: 2-column hero split, 3-column pricing & workflow grids
4. **Accessibility & Motion**:
   - Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), `focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` support.
