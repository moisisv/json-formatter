# AnoSys Dashboard — Design System & Visual Specification

> **Portable Blueprint:** Copy this file into any new frontend project to replicate the exact look, feel, color palette, typography, geometry, layout shell, and component styling of **AnoSys Dashboard**.

---

## 1. Visual Identity & Core Design Principles

AnoSys Dashboard uses a high-density, low-noise enterprise observability aesthetic built around a **"Steel Blue" dark palette** (default) and a **crisp Slate light palette**.

1. **Dark-First, Dual-Theme Parity:** Dark mode (`class="dark"` on `<html>`) is the primary experience, with full light mode parity. Every surface, border, text token, badge, and popover adapts cleanly via Tailwind `dark:` variants and CSS custom properties.
2. **Surface Layering Over Heavy Shadows (Dark Mode):** In dark mode, hierarchy comes from subtle luminance steps (`#0C1117` sidebar → `#0F141B` canvas → `#18202B` card surface → `#212B39` raised/active surface) paired with crisp `1px` hairline borders (`#2E3A4B`), rather than muddy drop shadows. Light mode pairs `#F8FAFC` canvas with `#FFFFFF` cards, `border-slate-200/80`, and `shadow-sm`.
3. **Disciplined Geometry (`6px` / `8px`):** Interactive controls (buttons, inputs, tabs, chips, nav items) use a **`6px`** radius (`rounded-control`). Cards, dialogs, alerts, and popovers use an **`8px`** radius (`rounded-surface`) or **`12px`** (`rounded-xl`) for outer dashboard panels/tables. Full pills (`rounded-full`) are reserved strictly for status badges, switches, avatars, and circular icon toggles.
4. **Selective Glassmorphism:** Translucent `backdrop-blur` surfaces are reserved exclusively for floating chrome—fixed top header (`backdrop-blur-md`), floating dropdown/popover menus (`backdrop-blur-[12px]`), command palette (`backdrop-blur-xl`), tooltips, and modal backdrops (`backdrop-blur-sm`). Standard cards and tables stay crisp and opaque.
5. **Stationary Luminous Hover (Zero Layout Jitter):** Interactive cards, tiles, and graph nodes illuminate on hover via border brightening, subtle tint shifts, or ambient glow shadows—**never** `hover:-translate-y-*` vertical lifting.
6. **Desktop Analytics Density:** Engineered for `1280×720` through `1920×1080` displays using compact `14px` base UI copy, `tabular-nums` on metrics, slim `5px`/`8px` scrollbars, and zero horizontal overflow.

---

## 2. Brand Mark & Logos

The AnoSys wordmark (`AnosysWordmark` / `anosyslogod.svg` / `anosyslogol.svg`) pairs geometric uppercase **ANOSYS** letterforms with a signature **floating triangle** inside the `A` chevron (`viewBox="-6 -6 839.3 112"`):

| Asset / Context | Letterform Fill | Floating Triangle Fill | Dimensions |
|---|---|---|---|
| **Header Logo — Dark Mode** (`anosyslogod.svg`) | `#FFFFFF` | `#E5192A` (Crimson Red) | `width={200} height={27}` |
| **Header Logo — Light Mode** (`anosyslogol.svg`) | `#111111` | `#E5192A` (Crimson Red) | `width={200} height={27}` |
| **Monogram Mark** (`variant="mark"`) | `currentColor` | `currentColor` | `viewBox="-6 -6 137.56 112"` |
| **Loader (`AppLoader`)** | Thin spinning arc (`1.1s`, `strokeWidth="3"`, `strokeDasharray="34 104"`) over a `0.2` opacity track ring in `slate-400`/`slate-500`, with a pulsing `42%`-width `A` monogram centered inside when size ≥ `24px`. |

---

## 3. Color System

### 3.1 Steel Blue Dark Mode Tokens (Primary Default)

Source of truth: `src/@anosys/constants/uiColors.js` and `.dark` in `src/assets/styles/tailwind.css`.

| Token | Hex | RGB Channels | Usage |
|---|---|---|---|
| `canvas` / `--background` | `#0F141B` | `15 20 27` | Main viewport background, page canvas |
| `sidebar` | `#0C1117` | `12 17 23` | Persistent left navigation rail |
| `surface` / `--paper` | `#18202B` | `24 32 43` | Cards, panels, dialogs, default outlined button fill, nav hover |
| `surface-raised` (`raised`) | `#212B39` | `33 43 57` | Raised surfaces, table sticky headers, active nav items, floating menus, tab containers |
| `surface-input` (`input`) | `#0F141B` | `15 20 27` | Inset form inputs, text fields, selects, code/example blocks |
| `surface-border` (`--border`) | `#2E3A4B` | `46 58 75` | 1px card, input, header, sidebar, and dialog borders |
| `--divider` | `rgba(255, 255, 255, 0.08)` | — | Subtle hairline dividers and row separators |
| `content-primary` (`--foreground`) | `#E4EAF2` | `228 234 242` | Headings, primary body copy, active nav text |
| `content-secondary` (`--foreground-secondary`) | `#9FACBD` | `159 172 189` | Subtitles, descriptions, inactive nav labels, secondary metadata |
| `content-muted` (`--foreground-disabled`) | `#7F8DA1` | `127 141 161` | Inactive nav icons, disabled text, placeholders |
| `interactive` | `#7DB0F2` | `125 176 242` | Active nav icon accent, dark-mode text links, focus rings |
| `action-primary` (`primaryButton`) | `#3568C4` | `53 104 196` | Solid primary CTA fill (`primaryButtonText`: `#FFFFFF`) |

### 3.2 Light Mode Tokens

Source of truth: `:root` in `src/assets/styles/tailwind.css` and `defaultConfig.js`.

| Token | Hex | RGB Channels | Usage |
|---|---|---|---|
| `--background` | `#F8FAFC` | `248 250 252` | Main page canvas (`slate-50`) |
| `--paper` | `#FFFFFF` | `255 255 255` | Cards, dialogs, sidebar (`#FFFFFF`), popovers |
| `--border` | `#E2E8F0` | `226 232 240` | Card, header, and input borders (`slate-200`) |
| `--divider` | `rgba(0, 0, 0, 0.08)` | — | Hairline dividers |
| `--foreground` | `#0F172A` | `15 23 42` | Primary headings and text (`slate-900`) |
| `--foreground-secondary` | `#64748B` | `100 116 139` | Subtitles, labels, descriptions (`slate-500`) |
| `--foreground-disabled` | `#94A3B8` | `148 163 184` | Muted icons, disabled labels (`slate-400`) |
| Light Sidebar Text | `#475569` | — | Inactive sidebar nav text (`slate-600`) |
| Light Sidebar Active | `#0A8FDC` on `rgba(10, 143, 220, 0.10)` (or `slate-900` on `#E2E8F0`) | — | Active navigation item highlight |

### 3.3 Brand & Semantic Accent Palette (RGB Channel CSS Variables)

Stored as space-separated RGB channels so Tailwind opacity modifiers (`bg-primary/10`, `border-primary/45`, `dark:bg-primary/18`) work dynamically at runtime:

| Semantic Role | CSS Variable | Hex | RGB Channels | Light Tint Variant |
|---|---|---|---|---|
| **Primary (Brand Blue)** | `--color-primary` | `#0A8FDC` | `10 143 220` | Light `#4AB5F0` (`74 181 240`) / Dark `#0070B3` (`0 112 179`) |
| **Secondary (Teal)** | `--color-secondary` | `#00D2B4` | `0 210 180` | — |
| **Success (Emerald)** | `--color-success` | `#10B981` | `16 185 129` | `#D1FAE5` |
| **Warning (Amber)** | `--color-warning` | `#F59E0B` | `245 158 11` | `#FEF3C7` |
| **Error (Red)** | `--color-error` | `#EF4444` | `239 68 68` | `#FEE2E2` |
| **Info (Blue)** | `--color-info` | `#2196F3` | `33 150 243` | — |

### 3.4 Domain & Data Visualization Palettes

- **LLM Message Role Colors:**
  - Assistant: `#3B82F6` (Blue)
  - User: `#10B981` (Emerald)
  - Tool: `#F59E0B` (Amber)
  - System: `#8B5CF6` (Violet)
- **Telemetry / Series Accents:** `#6366f1` (Indigo), `#8b5cf6` (Violet), `#06b6d4` (Cyan), `#10b981` (Emerald), `#ef4444` (Red), `#f59e0b` (Amber)
- **Trace Flow / DAG Node Gradients (Dark Mode):**
  - Agent: `from-[#064e3b]/90 to-[#022c22]/95`
  - Chain: `from-[#581c87]/90 to-[#3b0764]/95`
  - LLM: `from-[#1e3a8a]/90 to-[#172554]/95`
  - Function: `from-[#164e63]/90 to-[#083344]/95`
  - Tool: `from-[#78350f]/90 to-[#451a03]/95`
  - Error: `from-[#881337]/95 to-[#4c0519]/95`
  *(Light mode uses matching pastel gradients like `from-emerald-100/95 to-emerald-50/95` with `border-2` at 50% opacity.)*
- **Dual-Token Badge Rule:** Custom semantic badges define explicit light/dark class pairs (e.g., `dark: "text-blue-400 bg-blue-400/10 border-blue-400/30"`, `light: "text-blue-800 bg-blue-100 border-blue-300"`).

---

## 4. Typography

### 4.1 Font Families & Rendering

- **Primary Sans (`font-sans`):**
  ```text
  "Be Vietnam Pro", var(--font-inter), Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
  ```
  Loaded via Google Fonts (`Be Vietnam Pro` weights `100..600` + `Inter` in vertical nav).
- **Monospace (`font-mono`):**
  ```text
  "Fira Code", "JetBrains Mono", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace
  ```
- **Smoothing & Rhythm:** `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; line-height: 1.5;`. Numeric KPIs and counters always add `tabular-nums`.

### 4.2 Type Scale (`AppText` / `textConfig.js`)

| Variant | Element | Tailwind Classes | Intended Usage |
|---|---|---|---|
| `h1` / `pageTitle` | `<h1>` | `text-3xl sm:text-4xl font-bold text-slate-900 dark:text-content-primary leading-tight tracking-tight` | Top-level hero / landing page titles |
| `h2` / `sectionTitle` | `<h2>` | `text-xl font-semibold text-slate-900 dark:text-content-primary leading-snug tracking-tight` | Console page headers (`AppComponentHeader`) & modal titles |
| `h3` / `cardTitle` | `<h3>` | `text-base font-semibold text-slate-800 dark:text-content-primary leading-snug` | Card & panel titles (`AppCard`, `AppAdminPanel`) |
| `h4` / `groupLabel` | `<h4>` | `text-sm font-medium text-slate-700 dark:text-content-primary leading-snug` | Form section labels & sub-panel headers |
| `h5` | `<h5>` | `text-sm font-semibold text-slate-800 dark:text-content-primary leading-snug` | List item titles, message subjects |
| `h6` | `<h6>` | `text-xs font-semibold text-slate-700 dark:text-content-primary leading-snug` | Mini card headers & alert titles |
| `subtitle1` | `<p>` | `text-base font-normal text-slate-600 dark:text-content-secondary leading-normal` | Hero subtitles under `h1` |
| `subtitle2` | `<p>` | `text-sm font-medium text-slate-500 dark:text-content-secondary leading-normal` | Page/card/dialog descriptions under `h2`/`h3` |
| `body1` | `<p>` | `text-base text-slate-800 dark:text-content-primary leading-relaxed` | Long-form prose & documentation |
| `body2` / `body` | `<p>` | `text-sm text-slate-700 dark:text-content-primary leading-normal` | Default UI copy, table cells, descriptions |
| `caption` | `<span>` | `text-xs text-slate-500 dark:text-content-secondary leading-normal` | Timestamps, helper text, secondary meta |
| `overline` | `<span>` | `text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-content-secondary` | Uppercase form headers, step labels, category tags |
| `lead` | `<p>` | `text-lg text-slate-700 dark:text-content-primary leading-relaxed` | Lead callout paragraphs |
| `muted` | `<p>` | `text-sm text-slate-500 dark:text-content-secondary leading-normal` | Empty states & muted notes |
| `code` | `<code>` | `font-mono text-xs bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-content-primary px-1.5 py-0.5 rounded border border-slate-200/60 dark:border-surface-border` | Inline SQL/JSON identifiers & tokens |

**Nesting Rule:** Never nest `<p>` inside `<p>`, `<button>`, or inline flex rows; use `component="span"` for inline text elements.

---

## 5. Shape, Borders & Elevation

| Token | Value | Where Applied |
|---|---|---|
| `rounded-control` / `rounded-btn` | `6px` | Buttons, inputs, search bars, tab switchers, chips, badges, close buttons, sidebar nav items |
| `rounded-surface` | `8px` | `AppCard`, `Paper`, `AppDialog`, `AppAlert`, `Menu` popovers, `AppCommandPalette` |
| `rounded-xl` | `12px` | `AppAdminPanel`, `AppAdminTable`, `AppStatTile` overview cards, list rows |
| `rounded-2xl` | `16px` | Outer list wrapper cards, execution trace flow nodes |
| `rounded-full` | `9999px` | `AppStatusBadge`, `AppSwitch`, avatars, circular sidebar toggle, status dots |

**Shadows & Popovers:**
- **Static Cards:** Light `shadow-sm`; Dark `shadow-none` + `border-surface-border`.
- **Floating Popovers (`.app-popover-menu`):**
  - Light: `rgba(255, 255, 255, 0.98)`, `border: 1px solid rgba(226, 232, 240, 0.9)`, `box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.18)`, `backdrop-filter: blur(12px)`.
  - Dark: `bg-surface-raised` (`#212B39`), `border-surface-border` (`#2E3A4B`), `box-shadow: 0 12px 30px -4px rgba(0, 0, 0, 0.6)`, `backdrop-filter: blur(12px)`.
- **Modals & Command Palette:** `shadow-2xl` over backdrop `bg-black/60 backdrop-blur-sm`.
- **Glow Utilities:** `glow-xs` (`0 0 6px`), `glow-sm` (`10px`), `glow` (`15px`), `glow-md` (`22px`), `glow-lg` (`32px`).

---

## 6. Layout Shell & Page Anatomy

### 6.1 Application Shell (`UserHeader` Layout)

```text
Root Shell (min-h-screen flex flex-col bg-slate-50 dark:bg-canvas)
└── Wrapper (flex-1 flex flex-col pt-16 box-border)         ← 64px top clearance for fixed header
    ├── AppHeader (fixed top-0 left-0 right-0 z-[1000] h-16)
    │     ├── Mobile Drawer Toggle (< lg)
    │     ├── AppLogo (200×27 SVG wordmark)
    │     ├── Center Command Palette Trigger (min-w-[260px] max-w-[420px], "Ctrl K" badge)
    │     └── Right Utilities (AI status loader, Theme toggle, Notifications, UserInfo)
    ├── AppSidebar (lg:fixed top-16 left-0 z-[900] h-[calc(100vh-64px)])
    │     ├── Width: w-[240px] expanded | w-16 (64px) collapsed (duration-300)
    │     ├── Surface: bg-white (light) | bg-sidebar #0C1117 (dark), border-r border-surface-border
    │     └── Circular Collapse Toggle (w-7 h-7 rounded-full -right-3.5 top-6)
    └── mainContent (flex-1 flex flex-col min-h-0 lg:w-[calc(100%-240px)] lg:ml-[240px])
          └── AppContentView
                └── <main className="flex-1 flex flex-col min-h-0 px-3 sm:px-4 md:px-5 xl:px-6 pt-4 pb-6">
```

**Scroll Prevention Rule:** Never put `min-h-screen` on `.mainContent` inside a wrapper that already has top padding (`pt-16` / `pt-5`), or the page gains a permanent extra scrollbar. Always use `flex-1 min-h-0`.

### 6.2 Sidebar Navigation Metrics (`VerticalNav`)

- **Top-level item height:** `38px`; **Nested child item height:** `34px`
- **Font:** `Inter`, `14px` top-level / `13.5px` nested, weight `400` (`500` when active)
- **Indentation:** `basePadding = 12px`, `iconWidth = 19px`, `iconGap = 10px`, `nestIndent = 29px * level`
- **Dark Mode States:**
  - Default: text `#9FACBD`, icon `#7F8DA1`
  - Hover: `bg-surface` (`#18202B`), text `#E4EAF2`
  - Active destination: `bg-surface-raised` (`#212B39`), text `#E4EAF2`, icon `#7DB0F2` (`interactive`)
  - Expanded ancestor folder: transparent background so only the active leaf stands out

### 6.3 Standard Page Composition (`AppAdminPage`)

Every console page follows this vertical rhythm:
1. **`AppComponentHeader`:** Slides down (`transition.slideDownIn`, `delay={300}`). `AppText variant="h2"` title + `AppText variant="subtitle2"` description + optional right-aligned actions. (Add `pr-0 xl:pr-[580px]` if a page uses `AppFloatingIslandSlot` at top-right.)
2. **Animated Content Body:** Wrapped in `<AppAnimate animation="transition.slideUpIn" delay={200}>` with `mt-4 sm:mt-6`.
3. **Standard Spacing Scale:** `gap-2` (`8px`), `gap-4` (`16px`), `gap-6` (`24px`), `gap-8` (`32px`).

---

## 7. Component Visual Specifications

### 7.1 Buttons (`AppButton`)
- **Geometry:** `rounded-btn` (`6px`), `font-medium normal-case leading-[1.5]`, `transition-[background-color,border-color,opacity,box-shadow,color] duration-75 ease-out`, focus ring `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-canvas`.
- **Sizes:**
  - `toolbar`: `h-8 px-3 py-1.5 text-sm shadow-none`
  - `icon`: `h-8 w-8 p-0 text-sm shadow-none`
  - `small`: `px-3.5 py-1.5 text-xs`
  - `medium` *(default)*: `px-6 py-2.5 text-sm`
  - `large`: `px-8 py-3.5 text-[0.9375rem]`
- **Color & Variant Treatments:**
  - `primary`: Light `text-primary border border-primary/45 bg-primary/8 shadow-[0_2px_6px_rgba(0,0,0,0.12)] hover:border-primary hover:bg-primary/15`; Dark `dark:text-white dark:border-primary/65 dark:bg-primary/18 dark:hover:border-primary dark:hover:bg-primary/28 dark:hover:shadow-[0_4px_16px_rgba(0,0,0,0.4)]`.
  - Neutral Default (`outlined`): Light `text-black border-black/[.16] bg-black/[.04] hover:bg-black/[.08]`; Dark `dark:text-content-primary dark:border-surface-border dark:bg-surface dark:hover:bg-surface-raised dark:shadow-none`.
  - `secondary` / `inherit`: Light `text-black/[.72] border-black/15 bg-black/[.025]`; Dark `dark:text-content-primary dark:border-surface-border dark:bg-surface`.
  - `variant="black"`: `bg-[#111] text-white border border-white/15 shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:bg-[#222]`.
  - `variant="text"`: Transparent background/border, subtle `/10` (`dark:/18`) tint on hover.
  - Semantic (`error` / `warning` / `success` / `info`): `bg-{c}/6 dark:bg-{c}/12 border-{c}/55 dark:border-{c}/35 text-{c}`, brightening to `/12` (`dark:/22`) on hover.

### 7.2 Cards, Panels & KPI Tiles
- **`AppCard`:** `rounded-surface` (`8px`), `border border-slate-200/80 bg-white shadow-sm dark:border-surface-border dark:bg-surface dark:shadow-none`. Header `px-5 pt-4`, body `px-5 pb-4 pt-3`, optional footer `px-5 pb-3 pt-1`.
- **`AppAdminPanel`:** `p-4 sm:p-5 mb-4 rounded-xl border border-slate-200/80 dark:border-surface-border bg-white dark:bg-surface/50`.
- **`AppStatTile` (KPI Summary Tile):** `p-4 rounded-xl border bg-white dark:bg-surface/50`. Label in `text-xs font-medium text-slate-500 dark:text-slate-400` with `13px` Lucide icon; headline metric in `text-xl font-bold leading-none tabular-nums text-slate-900 dark:text-slate-50`; optional `StatMeter` (`h-1.5 rounded-full`), `StatSparkline` (`h-8 gap-[2px]` bars with `rgba(148,163,184,0.25)` empty stubs), or `StatMix` legend.

### 7.3 Inputs, Search & Command Palette
- **`TextField` / `Select` (Outlined):** `rounded-control` (`6px`), `border border-slate-300 dark:border-surface-border bg-white dark:bg-surface-input`, `focus-within:border-primary dark:focus-within:border-interactive focus-within:ring-2 focus-within:ring-primary/30`. Error state uses `border-error` & `text-error`.
- **`AppSearchBar`:** `h-9 text-sm rounded-control font-medium`, `bg-slate-100/90 dark:bg-white/[.07] border border-slate-200 dark:border-surface-border`, expands on focus (`w-44 md:w-56 focus:w-60 md:focus:w-72`), `focus:bg-white dark:focus:bg-surface-raised`.
- **`AppCommandPalette` (`Ctrl+K`):** Centered top-offset modal (`max-w-2xl pt-16 sm:pt-24`), `bg-white/95 dark:bg-surface/95 backdrop-blur-xl rounded-surface shadow-2xl border`, inset search input, category filter pills, and scrollable result rows (`bg-primary/10 dark:bg-primary/18 border-primary/40` on active selection).

### 7.4 Form Controls & Segment Switchers
- **`AppSwitch`:** Pill track `w-[42px] h-[24px]` (`small`: `34×20px`), `rounded-full`, unchecked `bg-black/10 dark:bg-white/10 border-black/20 dark:border-white/20` with `slate-400/500` thumb; checked `bg-primary/20 border-primary/45 dark:bg-primary/25` with `bg-primary dark:bg-interactive` thumb (`18px` / `14px`).
- **`AppCheckbox`:** Box `w-5 h-5 rounded-[6px]` (`small`: `w-4 h-4 rounded-[5px]`), checked fills `bg-primary border-primary text-white shadow-xs shadow-primary/25`. Also supports `chip` and `card` variants.
- **`AppTabSelection`:** `p-1 rounded-control border border-slate-200 dark:border-surface-border bg-slate-100 dark:bg-surface-raised`. Active tab: `bg-white dark:bg-surface text-slate-900 dark:text-white shadow-sm rounded-control`.
- **`AppCloseButton`:** `h-8 w-8 rounded-control` (`6px`) with `16px` Lucide `X`, `hover:bg-slate-500/10`.

### 7.5 Badges, Chips, Alerts & Tooltips
- **`AppChip`:** Outlined tinted pill with `rounded-control` (`6px`). Small `h-6 px-2 text-[0.72rem]`, Medium `h-7 px-2.5 text-[0.78rem]`, Large `h-8 px-3 text-[0.8125rem]`. Semantic colors use `border-{c}/45 bg-{c}/10 text-{c} dark:border-{c}/55 dark:bg-{c}/20`.
- **`AppStatusBadge`:** `rounded-full border` pill (`xs`/`sm`/`md`) with `withDot` (`w-2 h-2 rounded-full`, pulsing `animate-ping` for `running`/`in_progress`/`processing`). Subtle variant uses `-50`/`-700`/`-200/60` (light) and `-950/40`/`-300`/`-800/40` (dark).
- **`AppAlert`:** `p-3.5 rounded-surface border text-sm flex items-start gap-3` with `bg-{color}-500/10 border-{color}-500/25` (standard), `18px` Lucide icon (`Info`, `CheckCircle2`, `AlertTriangle`, `AlertCircle`).
- **`AppTooltip`:** Portal tooltip `px-2.5 py-1.5 rounded-md text-[11px] font-medium backdrop-blur-md`: Light `bg-white/95 text-slate-800 border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.12)]`; Dark `dark:bg-surface-raised/95 dark:text-content-primary dark:border-surface-border dark:shadow-[0_4px_20px_rgba(0,0,0,0.5)]`.

### 7.6 Tables, Management Rows & Dialogs
- **`AppAdminTable`:** `rounded-xl border border-slate-200/80 dark:border-surface-border bg-white dark:bg-surface overflow-hidden`. Sticky header cells use `!py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-surface-raised`. Body rows use `border-b border-border/60 last:border-b-0 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]`.
- **Management List Rows:** Outer container `p-4 rounded-2xl border border-slate-200/80 dark:border-surface-border bg-white/50 dark:bg-surface/40 backdrop-blur-sm`; column header bar `bg-slate-100/70 dark:bg-slate-800/50 text-[11px] font-bold uppercase tracking-wider rounded-xl px-3.5 py-2`; creation row `bg-primary/5 dark:bg-primary/10 border border-dashed border-primary/30 rounded-xl`; item rows `px-3.5 py-2 rounded-xl bg-white dark:bg-surface border shadow-sm` with **`19px`** action icons.
- **`AppDialog`:** `rounded-surface border border-slate-200 dark:border-surface-border bg-white dark:bg-surface shadow-2xl` over `bg-black/60 backdrop-blur-sm`, sticky header (`px-6 pt-5 pb-3`), `AppScrollbar` middle body, and footer (`px-6 py-3.5 border-t bg-slate-50/50 dark:bg-white/[.02]`).
- **Destructive Confirmations:** Red circular `AlertTriangle` badge (`w-9 h-9 rounded-full bg-red-500/10 text-red-500 border border-red-500/20`) + bold entity name.

### 7.7 Steppers & Grouped Detail Panels
- **Inline Stepper:** `w-7 h-7 rounded-full` step circles. Completed: `bg-primary text-white border-primary` + `<Check size={14} />`; Current: `bg-primary/15 text-primary border-primary/70 shadow-[0_0_12px_rgba(59,130,246,0.25)]`; Upcoming: `bg-[#0E1526] text-slate-500 border-slate-700/60`. Labels centered underneath (`left-1/2 -translate-x-1/2 top-9`) with `<div className="h-6" />` spacer; `flex-1 h-[1px]` connecting lines with `bg-primary` animated fill (`duration-300`).
- **Grouped Detail Panels:** `rounded-lg border border-slate-200 dark:border-slate-700/60 overflow-hidden`, header strip `px-3 py-1.5 bg-slate-50 dark:bg-slate-800/50 text-[0.68rem] font-bold tracking-widest uppercase text-slate-400`, label-left (`min-w-[140px] text-xs font-semibold`) / value-right (`flex-1 text-sm`) rows.

---

## 8. Motion, Scrollbars & Browser Polish

- **Entrance Keyframes (`0.35s cubic-bezier(0.4, 0, 0.2, 1) both`):**
  - `slideUpIn` (`translateY(16px)` → `0`), `slideDownIn` (`translateY(-16px)` → `0`), `slideLeftIn` (`translateX(16px)` → `0`), `slideRightIn` (`translateX(-16px)` → `0`), `fadeIn` (`opacity: 0` → `1`).
- **Micro-interaction Durations:** `duration-75` for button color/border states, `duration-150` for row hovers and switches, `duration-200` for chip glows, modals, and chevrons (`rotate-180`), `duration-300` for sidebar collapse and stepper progress.
- **Scrollbars:** `scrollbar-gutter: stable` on `html`. Native scrollbars are `5px × 5px` with transparent tracks and rounded thumbs (`rgba(148,163,184,0.3)` light, `rgba(255,255,255,0.2)` dark). SimpleBar uses `8px` tracks with pill thumbs.
- **Tap/Focus Hygiene:** `-webkit-tap-highlight-color: transparent` on interactive elements; `:focus:not(:focus-visible) { outline: none; }`.

---

## 9. Copy-Paste Starter Files for Your New Project

### 9.1 `uiColors.js` & `uiShape.js`

```js
// uiColors.js
export const UI_COLORS = Object.freeze({
  canvas: "#0F141B",
  sidebar: "#0C1117",
  surface: "#18202B",
  raised: "#212B39",
  input: "#0F141B",
  border: "#2E3A4B",
  text: "#E4EAF2",
  textSecondary: "#9FACBD",
  textMuted: "#7F8DA1",
  interactive: "#7DB0F2",
  primaryButton: "#3568C4",
  primaryButtonText: "#FFFFFF",
});

// uiShape.js
export const UI_RADIUS = Object.freeze({
  control: "6px",
  surface: "8px",
});
```

### 9.2 `tailwind.config.js`

```js
const { UI_RADIUS } = require("./src/constants/uiShape");
const { UI_COLORS } = require("./src/constants/uiColors");

module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Be Vietnam Pro",
          "var(--font-inter)",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          '"Fira Code"',
          '"JetBrains Mono"',
          "Menlo",
          "Monaco",
          "Consolas",
          '"Liberation Mono"',
          '"Courier New"',
          "monospace",
        ],
      },
      colors: {
        canvas: UI_COLORS.canvas,
        sidebar: UI_COLORS.sidebar,
        surface: UI_COLORS.surface,
        "surface-raised": UI_COLORS.raised,
        "surface-secondary": UI_COLORS.raised,
        "surface-input": UI_COLORS.input,
        "surface-border": UI_COLORS.border,
        "content-primary": UI_COLORS.text,
        "content-secondary": UI_COLORS.textSecondary,
        "content-muted": UI_COLORS.textMuted,
        interactive: UI_COLORS.interactive,
        "action-primary": UI_COLORS.primaryButton,
        "action-text": UI_COLORS.primaryButtonText,

        background: "rgb(var(--background-rgb) / <alpha-value>)",
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
        foreground: "rgb(var(--foreground-rgb) / <alpha-value>)",
        "foreground-secondary": "rgb(var(--foreground-secondary-rgb) / <alpha-value>)",
        "foreground-disabled": "rgb(var(--foreground-disabled-rgb) / <alpha-value>)",
        border: "rgb(var(--border-rgb) / <alpha-value>)",
        divider: "var(--divider)",

        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          light: "rgb(var(--color-primary-light) / <alpha-value>)",
          dark: "rgb(var(--color-primary-dark) / <alpha-value>)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "rgb(var(--color-secondary) / <alpha-value>)",
          foreground: "var(--secondary-foreground)",
        },
        error: { DEFAULT: "rgb(var(--color-error) / <alpha-value>)" },
        warning: { DEFAULT: "rgb(var(--color-warning) / <alpha-value>)" },
        success: { DEFAULT: "rgb(var(--color-success) / <alpha-value>)" },
        info: { DEFAULT: "rgb(var(--color-info) / <alpha-value>)" },
      },
      borderRadius: {
        card: "var(--radius)",
        btn: UI_RADIUS.control,
        control: UI_RADIUS.control,
        surface: UI_RADIUS.surface,
      },
      boxShadow: {
        "glow-xs": "0 0 6px var(--tw-shadow-color)",
        "glow-sm": "0 0 10px var(--tw-shadow-color)",
        glow: "0 0 15px var(--tw-shadow-color)",
        "glow-md": "0 0 22px var(--tw-shadow-color)",
        "glow-lg": "0 0 32px var(--tw-shadow-color)",
      },
      opacity: { 8: "0.08", 12: "0.12", 18: "0.18", 22: "0.22", 28: "0.28" },
    },
  },
  plugins: [],
};
```

### 9.3 `globals.css` / `tailwind.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    color-scheme: light;
    --color-primary: 10 143 220;
    --color-primary-light: 74 181 240;
    --color-primary-dark: 0 112 179;
    --color-secondary: 0 210 180;
    --color-error: 239 68 68;
    --color-warning: 245 158 11;
    --color-success: 16 185 129;
    --color-info: 33 150 243;

    --background-rgb: 248 250 252;
    --paper-rgb: 255 255 255;
    --foreground-rgb: 15 23 42;
    --foreground-secondary-rgb: 100 116 139;
    --foreground-disabled-rgb: 148 163 184;
    --border-rgb: 226 232 240;

    --background: #F8FAFC;
    --paper: #FFFFFF;
    --foreground: #0F172A;
    --foreground-secondary: #64748B;
    --foreground-disabled: #94A3B8;
    --primary: #0A8FDC;
    --primary-foreground: #FFFFFF;
    --secondary: #00D2B4;
    --secondary-foreground: #FFFFFF;
    --success: #10B981;
    --warning: #F59E0B;
    --error: #EF4444;
    --border: #E2E8F0;
    --divider: rgba(0, 0, 0, 0.08);
    --radius: 8px;
  }

  .dark {
    color-scheme: dark;
    --background-rgb: 15 20 27;
    --paper-rgb: 24 32 43;
    --foreground-rgb: 228 234 242;
    --foreground-secondary-rgb: 159 172 189;
    --foreground-disabled-rgb: 127 141 161;
    --border-rgb: 46 58 75;

    --background: #0F141B;
    --paper: #18202B;
    --foreground: #E4EAF2;
    --foreground-secondary: #9FACBD;
    --foreground-disabled: #7F8DA1;
    --border: #2E3A4B;
    --divider: rgba(255, 255, 255, 0.08);
  }

  html {
    scrollbar-gutter: stable;
  }

  body {
    background-color: var(--background);
    color: var(--foreground);
    font-family: "Be Vietnam Pro", "Be Vietnam", Inter, ui-sans-serif, system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  html.dark,
  .dark body {
    background-color: theme("colors.canvas");
    color: theme("colors.content-primary");
  }
}

.app-popover-menu {
  background-color: rgba(255, 255, 255, 0.98);
  color: #1e293b;
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.18);
  backdrop-filter: blur(12px);
}

.dark .app-popover-menu {
  background-color: theme("colors.surface-raised");
  color: theme("colors.content-primary");
  border: 1px solid theme("colors.surface-border");
  box-shadow: 0 12px 30px -4px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(12px);
}

*, textarea, .custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
}
*::-webkit-scrollbar, textarea::-webkit-scrollbar { width: 5px; height: 5px; }
*::-webkit-scrollbar-track { background: transparent; }
*::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.3); border-radius: 9999px; }
.dark *::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); }

@keyframes slideUpIn {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slideDownIn {
  from { opacity: 0; transform: translateY(-16px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-slide-up-in { animation: slideUpIn 0.35s cubic-bezier(0.4, 0, 0.2, 1) both; }
.animate-slide-down-in { animation: slideDownIn 0.35s cubic-bezier(0.4, 0, 0.2, 1) both; }
```
