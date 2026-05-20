# UI Guidelines — Design Principles (Generic)

These principles govern **every** piece of UI. They are derived from high-quality design patterns and must be followed consistently to maintain a premium, cohesive experience.

---

## 1. Component Strategy & Shared Wrappers

Never reach for a raw, unstyled primitive library component when a custom themed wrapper or standardized component should be used. Ensure all standard UI elements have consistent configurations wrapped in shared project components:

| Need | Generic Component / Strategy | Notes |
|---|---|---|
| Buttons | `Button` wrapper (with textTransform: 'none', standard variants) | Standardizes typography, loading states, and casing |
| Card / Panel | Card wrapper | Uniform borders, padding, shadows, and elevation |
| Confirmation Dialog | Reusable Dialog wrapper | Consistent action button layouts (e.g., Cancel left, Action right) |
| Badge / Chip | Chip wrapper | Precise size, border-radius, and text transformations |
| Text Input | Form Text Field wrapper | Consistent sizing, helper text, and integration with form state |
| Selection Options | Custom card selection components | Prominent clickable area instead of standard radio/select options |
| View Switcher | Horizontal Tab/Pill toggle component | Subtle tinted container with active border/tint for mode switching |
| Loading Indicator | Spinner / Skeleton loader | Clean transitions, never block user actions without visual feedback |
| Empty State | Centered box with illustration and text | Friendly empty-state graphics or messages |
| Markdown / Code Viewer | Dialog with syntax highlighting | Consistent typography, word wrap, and copy buttons |
| Scrollable Container | Scrollbar wrapper (e.g., custom overlay scrollbar) | Custom styled scrollbars matching the theme |

Raw library primitives should only be customized inside core shared components, not inline in arbitrary application modules.

---

## 2. Spacing & Layout

### Grid Layouts
- Use the standard 12-column grid system for form layouts.
- Standard form column widths: `xs={12} md={6}` for side-by-side fields, `xs={12} md={12}` for full-width components.
- Avoid custom pixel widths for layout — rely on fluid spacing and the grid.

### Content Separation
- **Section Headers:** Use a clear heading hierarchy and divider:
```jsx
<Typography variant="h3" sx={{ mt: 4, mb: 2 }}>Section Title</Typography>
<Divider sx={{ mb: 6 }} />
```
- **Vertical Dividers:** Use vertical dividers inside flex container rows to separate horizontal elements (stats, filters, metadata).

### Spacing Scale (Spacing units → px)
Stick to a strict spacing multiplier (typically `8px` per unit) to keep spacing consistent:

| Token | px | Description |
|---|---|---|
| `1` | 8px | Tiny padding, dense spacing |
| `2` | 16px | Standard gap, small container padding |
| `3` | 24px | Standard container padding, moderate gap |
| `4` | 32px | Section spacing |
| `6` | 48px | Large structural spacing |
| `8` | 64px | Page margins or deep vertical separation |

---

## 3. Typography

Use system typography variants consistently to avoid arbitrary font size overrides:

| Role | Variant | Notes |
|---|---|---|
| Page / Dialog Title | `h3` (or equivalent large bold heading) | Major section / page headers |
| Card / Panel Title | `h4` (or equivalent medium bold heading) | Main container titles |
| Field Group Label | `h6` (or equivalent small bold heading) | Sub-labels within sections |
| Body Copy | `body1` (or equivalent standard body text) | Primary readable text |
| Supplementary Text | `body2` with secondary color | Descriptions, inline hints, minor context |
| Tiny Labels / Captions | `caption` (or equivalent tiny text) | Table headers, metadata, small tags |

- **Text Transform:** Avoid uppercase transformations on main typography. Reserve it only for `caption`-level labels where it helps section scannability.
- **Font Weights:**
  - Bold titles: `fontWeight: 600` (or semi-bold)
  - Semi-bold labels: `fontWeight: 500`
  - Regular body: Default/Regular (no override)

---

## 4. Theme-Aware Color Palette

**Never use hardcoded hex values for backgrounds or borders.** Use helper functions (like color alpha transparency utilities) relative to theme tokens so the UI adapts gracefully to both light and dark modes.

```jsx
// ✅ Correct — theme-adaptive
sx={{
  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
  border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
}}

// ❌ Wrong — breaks dark mode
sx={{ bgcolor: "#f5f5f5", border: "1px solid #e0e0e0" }}
```

### Semantic Color Guidelines
| Purpose | Theme Token |
|---|---|
| Primary action | `primary.main` |
| Destructive / Delete | `error.main` |
| Warning / Caution | `warning.main` |
| Success / Confirm | `success.main` |
| Muted label | `text.secondary` |
| Disabled / Placeholder | `text.disabled` |

For status elements and badges requiring custom colors, use a map containing dynamic values for dark and light modes:
```js
const CUSTOM_STATUS_COLORS = {
  active: { vibrant: "#66bb6a", deep: "#1b5e20", bg: "#e8f5e9" },
  inactive: { vibrant: "#42a5f5", deep: "#0d47a1", bg: "#e3f2fd" },
};
// Use vibrant (for dark mode contrast) or deep/bg (for light mode readability) based on theme.
```

---

## 5. Interactive Feedback

### Buttons
- Always show a loading indicator (like a spinner) on the button when executing async operations. Do not disable buttons without visual feedback.
- `contained` variant = Primary call-to-action (limit to one per section).
- `outlined` variant = Secondary or destructive actions.

### Copy-to-Clipboard
Provide quick, short-lived visual feedback when copying content:
```jsx
const [copied, setCopied] = useState(false);

const handleCopy = () => {
  navigator.clipboard.writeText(content).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  });
};

// In JSX:
{copied ? <CheckIcon /> : <ContentCopyIcon />}
```

### Toggle States
When elements switch between multiple views:
1. Provide an explicit selector/toggle button — never rely on obscure interactions.
2. Use icons to clarify the active mode.
3. Add helper tooltips to describe the behavior.

### Hover Effects
Use subtle background transitions on interactive items:
```jsx
"&:hover": {
  bgcolor: (theme) => alpha(theme.palette.action.hover, 1),
}
```
Apply smooth background transitions (e.g., `transition: "background 0.15s"`) for a premium interactive feel.

---

## 6. Form Architecture

- **State Management:** Use forms with automatic change tracking, submission states, and validations (e.g., standard library hooks like Formik + Yup or React Hook Form).
- **Validation:** Display validation errors inline with inputs. Cross-field or global validation errors should appear in high-visibility warning text directly in the relevant layout section, rather than in transient snackbars.
- **Actions:** Place form submit and cancel actions at the bottom, separated by a Divider. Always confirm destructive operations (like deletes) using a confirmation modal.

---

## 7. Grouped Field Panels (Detail Views)

When rendering metadata or field values, group them into clean sections:

```jsx
{/* Outer container */}
<Box
  sx={{
    mb: 2,
    borderRadius: 2,
    border: "1px solid",
    borderColor: (theme) => alpha(theme.palette.divider, 1),
    overflow: "hidden",
  }}
>
  {/* Header */}
  <Box
    sx={{
      px: 2, py: 0.75,
      bgcolor: (theme) => alpha(theme.palette.action.hover, 0.5),
      borderBottom: "1px solid",
      borderColor: "divider",
    }}
  >
    <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "text.disabled", fontSize: "0.68rem" }}>
      Section Title
    </Typography>
  </Box>

  {/* Body */}
  <Box>
    {/* Label-left / value-right rows */}
  </Box>
</Box>
```

### Row Design:
- **Label:** `minWidth: 140px`, `caption` variant, `fontWeight: 600`, `color: text.secondary`.
- **Value:** `flex: 1`, `body2` variant, `wordBreak: "break-word"`.
- Separate rows with `borderBottom: "1px solid divider"`, omitting it on the final row.

---

## 8. Status Badges & Chips

Use a compact status display with custom styling:

```jsx
<Chip
  label={status}
  size="small"
  sx={{
    bgcolor: isDark ? alpha(color.vibrant, 0.15) : color.bg,
    color: isDark ? color.vibrant : color.deep,
    border: "1px solid",
    borderColor: isDark ? alpha(color.vibrant, 0.4) : alpha(color.deep, 0.15),
    fontWeight: 700,
    fontSize: "0.72rem",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    height: 24,
    borderRadius: "6px",
  }}
/>
```

- **Border Radius:** Use `borderRadius: "6px"` for compact table cells and dense views instead of large capsule rounded values (`16px`) to save space.

---

## 9. Code & JSON Display

- **Readability:** Set syntax highlight themes to default dark styles for high contrast. Wrap long lines and target a readable monospace size (e.g., `0.775rem`).
- **Layout:** Place copy-to-clipboard actions near the code block container for quick execution. Give the option to toggle between raw code views and parsed visual components where applicable.

---

## 10. Performance & Memoization

- Wrap expensive derived data in `useMemo` (e.g., list filtering, sorting, parsing data structures).
- Wrap callback functions passed to memoized children in `useCallback`.
- Avoid executing heavy calculations directly in the render cycle without hooks.

---

## 11. Transitions & Animations

- Use subtle entry transitions (like fade or slide-up) when mounting main panels or detail views to make the experience feel smooth and fluid.
- Avoid `transition: "all"`. Target specific properties instead (e.g., `transition: "background 0.15s, border-color 0.2s"`).
- Add rotations on icons when expanding/collapsing:
```jsx
transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
transition: 'transform 0.2s'
```

---

## 12. Summary & Stats Banners

Display key metrics in a dedicated horizontal stats container:

```jsx
<Paper
  elevation={0}
  sx={{
    p: 3, mb: 4,
    borderRadius: 2,
    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
    border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  }}
>
  <Stack direction="row" spacing={4} alignItems="center" flexWrap="wrap">
    <Box>
      <Typography variant="caption" color="text.secondary" display="block">Metric Label</Typography>
      <Typography variant="h5" fontWeight="600">1,234</Typography>
    </Box>
    <Divider orientation="vertical" flexItem />
    {/* Additional Stats */}
  </Stack>
</Paper>
```

- Use a primary-colored alpha tint (`0.08`) for backgrounds to visually anchor the banner.
- Use vertical dividers between stat blocks.

---

## 13. Visual Timelines & Segments

When representing progress, state transitions, or timeline segments:
1. **Layout:** Render segments as horizontal flex elements.
2. **Heights:** Maintain a consistent default height (e.g., `40px` for execution views).
3. **Rounding:** Round only the outer borders of the first and last segments (e.g., `borderRadius: "4px 0 0 4px"` for the start, `"0 4px 4px 0"` for the end).
4. **Tooltips:** Every segment must contain hover metadata explaining details.

---

## 14. Legends & Keys

Keep visual guides clean and positioned correctly below charts or metrics:
- Use a neutral, slightly transparent background (`background.default` at `0.5` alpha).
- Keep legend color markers small (e.g., `20x20px` boxes with small rounded corners).
- Labels must use the `caption` typography variant.

---

## 15. Dark Mode Checklist

Every element must dynamically support light and dark theme configurations:
- [ ] Use theme-relative colors (`alpha(theme.palette.X, n)`) rather than hardcoded hex codes.
- [ ] Borders reference `theme.palette.divider`.
- [ ] Text uses semantic theme colors (`text.primary`, `text.secondary`, `text.disabled`).
- [ ] Custom labels adapt chip variants using theme mode parameters.

---

## 16. Selection Cards (Prominent Options)

For choice layouts (2-4 major options), use large, styled selectable containers instead of tiny radios or selectors:
1. **State:** The entire container should highlight its border/background with the primary brand color when active.
2. **Accessibility:** Ensure proper form state tracking and keyboard navigation focus.
3. **Layout:** Stack cards vertically or horizontally with consistent margins.

---

## 17. Tab Selection (Horizontal Switchers)

For mode switching (e.g., "Table" vs "JSON"):
- Wrap switchers in a subtle container background with active/inactive state styles matching selection cards.
- Prefer explicit button bars over standard tab sliders for major UI mode toggles.

---

## 18. Range Pickers & Indicators

Styled inputs combining icons and status elements:
- Use transparent primary-colored backgrounds with subtle borders.
- Display badges indicating state (e.g., real-time vs static).
- Support localized formats and timezone configurations.

---

## 19. Item Configuration & Hover Summaries

Keep listing tables or lists clean by rendering settings actions on hover:
1. **Default:** Show core info only.
2. **Hover:** Display a subtle uppercase summary label and settings trigger (e.g., Gear icon).
3. **Popover:** Open detailed inline configurations inside popovers, auto-saving choices to avoid bulky save actions.

---

## 20. Custom Scrollbars

Ensure all custom scrollable areas within dashboard panels use standard custom scrollbar widgets rather than default browser scrollbars. Ensure padding is applied to scroll contents so scrollbar placement remains flush.
