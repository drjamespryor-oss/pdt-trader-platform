# Design Brief: PDT Trader Platform ClassTrack Dashboard

**Purpose:** Professional trading dashboard with ClassTrack-style two-tab proficiency tracking for traders managing domain expertise and performance metrics.

**Tone:** Data-driven, precise, professional SaaS with purposeful interactivity and zero decoration.

**Visual Differentiation:** Dark monolithic trading interface (no gradients) with vibrant green accents strictly for bullish/positive states and color-coded progress indicators (green/orange/red).

## Palette

| Token | Light OKLCH | Dark OKLCH | Usage |
|-------|----------|-----------|-------|
| primary | 0.45 0.15 142 | 0.75 0.28 142 | Vibrant bull-green, tab indicators, positive states |
| background | 0.98 0 0 | 0.15 0 0 | Page foundation (#f9fafb light, #0a0e27 dark) |
| card | 1 0 0 | 0.19 0 0 | Elevated surfaces, tabs, expandable cards |
| border | 0.90 0 0 | 0.28 0 0 | Card borders, dividers, subtle structural lines |
| muted-foreground | 0.50 0 0 | 0.65 0 0 | Secondary text, inactive states |
| destructive | 0.58 0.24 27 | 0.58 0.24 27 | Bear-red, negative/loss indicators |
| accent (warning) | 0.63 0.27 304 | 0.63 0.27 304 | Progress bar orange 50-70% |

## Typography

| Usage | Font | Weight | Size | Spacing |
|-------|------|--------|------|--------|
| Display | General Sans | 600 | 24px | 1.2 |
| Body | General Sans | 400 | 14px | 1.5 |
| Mono | Geist Mono | 400 | 12px | 1.4 |

## Structural Zones

| Zone | Background | Border | Elevation |
|------|------------|--------|--------|
| Header/TabBar | --card (0.19) | --border (0.28) | `shadow-card-subtle` |
| Content (active tab) | --background (0.15) | None | None |
| Card/Expandable | --card (0.19) | --border (0.28) | `shadow-card-subtle`, hover → `shadow-card-hover` |
| Footer | --card (0.19) | --border top | None |

## Component Patterns

- **Tabs:** Indicator-style underline (bottom border). Active: --bull-green text + border. Inactive: --muted-foreground, hover brightens text.
- **Cards (Expandable):** Subtle border, soft shadow, interactive hover lift. Expand icon rotates 180° on open.
- **Progress Bars:** Color-coded: `>70% green (0.75 0.28 142)`, `50-70% orange (0.63 0.27 304)`, `<50% red (0.58 0.24 27)`.
- **Proficiency Breakdown:** Row-per-domain layout with domain label, percentage text right-aligned, progress bar below.

## Motion

- Tab indicator border fade: `transition-colors 200ms`
- Card hover: `shadow-card-subtle → shadow-card-hover` (`200ms all`)
- Expand icon rotation: `rotate-0 → rotate-180` (`200ms transform`)

## Spacing & Rhythm

- Tab padding: `px-4 py-2`
- Card padding: `p-4` (16px)
- Vertical gap between cards: `gap-3` (12px)
- Content inset: `p-6` (24px)

## Constraints & Accessibility

- Foreground-on-background contrast ≥ 0.70 lightness delta.
- Tab borders and hover states provide focus indicators.
- Progress bar colors meet WCAG AA contrast thresholds.
- No animation motion exceeds 300ms; respects `prefers-reduced-motion`.

## Signature Detail

Bull-green (#00FF41 / `oklch(0.75 0.28 142)`) appears only on positive indicators (bullish trends, active tabs, success states). Progress bars follow a three-tier hierarchy: confident green, cautious orange, critical red — enabling traders to scan domain strength at a glance without text labels.
