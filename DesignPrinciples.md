# UI Guidelines — Design Principles

These principles govern **every** piece of UI written in DevSuite Toolkit. They are derived from the real patterns in the codebase and must be followed consistently to maintain a premium, cohesive experience.

---

## 1. Component Hierarchy — Always Use Shared Components

Never reach for a raw MUI primitive when a local `Shared` wrapper already exists.

| Need | Use |
|---|---|
| Any button | `SharedButton` (never raw `<Button>`) |
| A card or panel | `SharedCard` (never raw `<Paper>` or `<Card>` for main containers) |
| A confirmation dialog | `SharedDialog` (never raw `<Dialog>`) |
| A chip / badge | `SharedChip` (never raw `<Chip>`) |
| A text field / input | `SharedTextField` (never raw `<TextField>`) |
| Tab/Toggle switcher | `SharedTabSelection` (horizontal mode switcher) |

Raw MUI components (`Button`, `TextField`, etc.) are only acceptable **inside** these shared components themselves, not in application modules.

---

## 2. Spacing & Layout

### Grid Layouts
- Use MUI `<Grid container spacing={2}>` for form layouts, side-by-side components, or multi-input structures.
- Never use custom pixel widths for layout — rely on the 12-column grid.

### Content Separation
- **Section Headers:** When a form has logical sections, use:
```jsx
<Typography variant="h3" sx={{ mt: 4, mb: 2 }}>Section Title</Typography>
<Divider sx={{ mb: 6 }} />
```
- **Vertical Dividers:** Use `<Divider orientation="vertical" flexItem />` inside a `<Stack direction="row">` to separate horizontal items (stats, filters, etc.).

### Spacing Scale (MUI `sx` units → px)
| Token | px |
|---|---|
| `1` | 8px |
| `2` | 16px |
| `3` | 24px |
| `4` | 32px |
| `6` | 48px |
| `8` | 64px |

Stick to this scale. Never use fractional or arbitrary values unless overriding third-party library styles.

---

## 3. Typography

Use MUI `variant` consistently — never override `font-size` directly on Typography unless absolutely necessary.

| Role | Variant | Notes |
|---|---|---|
| Page / header title | `h4` | Main application titles |
| Card / panel title | `h5` | `SharedCard` titles |
| Section / group header | `h6` | Sub-labels within sections |
| Body copy | `body1` | Primary readable text |
| Supplementary text | `body2` with `color="text.secondary"` | Descriptions, hints |
| Tiny labels / captions | `caption` | Metadata, field tags, headers |

**Never** set `textTransform: 'uppercase'` on `Typography` — use it only on `caption`-level labels where it aids scannability (e.g. section names inside grouped field panels).

**`fontWeight`:**
- Bold titles: `fontWeight: 600`
- Semi-bold labels: `fontWeight: 500`
- Regular body text: default (no override needed)

---

## 4. Colour — Always Theme-Aware

**Never use hardcoded hex values for backgrounds or borders.** Use `alpha()` from MUI relative to theme tokens so the UI adapts to both light and dark mode.

```jsx
import { alpha } from "@mui/material/styles";

// ✅ Correct — theme-adaptive
sx={{
  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
  border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
}}

// ❌ Wrong — breaks dark mode
sx={{ bgcolor: "#f5f5f5", border: "1px solid #e0e0e0" }}
```

### Semantic Colour Usage
| Purpose | Token |
|---|---|
| Primary action | `primary.main` |
| Destructive / delete | `error.main` |
| Warning / caution | `warning.main` |
| Success / confirm | `success.main` |
| Muted label | `text.secondary` |
| Disabled / placeholder | `text.disabled` |

---

## 5. Interactive Feedback — Every Action Must Respond

### Buttons
- Use `SharedButton` with `loading={true}` when an async operation is in progress — never disable a button without showing a spinner or loading feedback.
- `variant="contained"` = primary call-to-action (one per section).
- `variant="outlined"` = secondary or auxiliary actions.
- `textTransform: 'none'` is enforced globally by `SharedButton`.

### Copy-to-Clipboard
Always provide visual confirmation with a short-lived state change:
```jsx
const [copied, setCopied] = useState(false);

const handleCopy = () => {
  navigator.clipboard.writeText(content).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  });
};

// In JSX:
<SharedButton
  variant="outlined"
  onClick={handleCopy}
  startIcon={copied ? <Check /> : <ContentCopy />}
>
  {copied ? "Copied!" : "Copy Result"}
</SharedButton>
```

### Hover Effects
Subtle hover backgrounds on interactive elements:
```jsx
"&:hover": {
  bgcolor: (theme) => theme.palette.action.hover,
}
```
Use `transition: "background-color 0.15s"` for a smooth feel.

---

## 6. Form & Input Architecture

### State-Driven Forms
- Use standard React controlled state patterns for input validation and submissions.
- For custom inputs or options, prefer inline selectors like `SharedTabSelection` over basic checkboxes or select menus where visual clarity matters.

### Validation & Errors
- Inline validation errors should appear directly on inputs using `SharedTextField`'s `error` and `helperText` properties.
- Global or external errors (e.g. backend connection failure) should be rendered using standard Alert panels or inline styled warnings:
```jsx
{error && (
  <Box sx={{ mt: 2, p: 2, bgcolor: (theme) => theme.palette.error.light, border: "1px solid", borderColor: "error.main", borderRadius: "6px" }}>
    <Typography variant="body2" color="error">{error}</Typography>
  </Box>
)}
```

### Submit & Action Positions
- Place primary actions at the bottom right of form blocks.
- Clears, destructive actions, or database wipes must always open a confirmation modal via `SharedDialog` — never trigger destructive operations immediately.

---

## 7. Grouped Field Panels (Detail Views)

When rendering a set of named values (e.g. timestamp conversion details), group them into labeled panels:

```jsx
<Box
  sx={{
    borderRadius: "6px",
    border: "1px solid",
    borderColor: "divider",
    overflow: "hidden",
  }}
>
  {/* Section Header */}
  <Box
    sx={{
      px: 2, py: 1.25,
      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
      borderBottom: "1px solid",
      borderColor: "divider",
    }}
  >
    <Typography
      variant="caption"
      sx={{
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "text.primary",
        fontSize: "0.68rem",
      }}
    >
      Section Title
    </Typography>
  </Box>

  {/* Rows */}
  <Box>
    <Box sx={{ display: "flex", px: 2, py: 1.5, borderBottom: "1px solid", borderColor: "divider", alignItems: "center" }}>
      <Typography variant="caption" sx={{ minWidth: 140, fontWeight: 600, color: "text.secondary" }}>
        Label Name
      </Typography>
      <Typography variant="body2" sx={{ flex: 1, wordBreak: "break-word" }}>
        Value Content
      </Typography>
    </Box>
  </Box>
</Box>
```

---

## 8. Status Badges & Chips

Use `SharedChip` for compact status indicators or categories. 

Rules:
- Pass a semantic `color` prop (`primary`, `secondary`, `success`, `error`, `warning`, `info`).
- `SharedChip` handles dark and light mode contrast automatically, rendering themed transparent backgrounds and high contrast texts.

---

## 9. Code & Text Views

- Use `@monaco-editor/react` for raw JSON input and formatting.
- For outputting raw text / code results (e.g. MD5 hashes or AES ciphers), use `SharedTextField` with read-only properties and custom styling:
```jsx
<SharedTextField
  value={output}
  InputProps={{ readOnly: true }}
  sx={{
    "& .MuiInputBase-input": {
      fontFamily: "monospace",
      fontSize: "0.85rem",
    },
  }}
/>
```

---

## 10. Performance — Memoize Expensive Computations

- Wrap expensive derived data in `useMemo` — especially list transformations, parsed JSON, and heavy conversions.
- Use `useCallback` for handlers passed as props to child components.

---

## 11. Animation & Transitions

- Use CSS-driven entry animations when switching views or rendering tab contents:
```jsx
<Box
  sx={{
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(8px)",
    transition: "opacity 0.25s ease-out, transform 0.25s ease-out",
  }}
>
  {children}
</Box>
```
- Icon rotations (e.g. expand/collapse chevrons): `transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'` with `transition: 'transform 0.2s'`.

---

## 12. Summary & Stats Banners

For showing high-level metrics (such as active times or translation metrics) at the top of a page or module, use a tinted "Stats Banner":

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
  <Stack
    direction="row"
    spacing={4}
    divider={<Divider orientation="vertical" flexItem />}
    alignItems="center"
    flexWrap="wrap"
    useFlexGap
    rowGap={2}
  >
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontWeight: 600 }}>
        METRIC LABEL
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        Metric Value
      </Typography>
    </Box>
  </Stack>
</Paper>
```

---

## 13. Scrollbars

DevSuite Toolkit styles scrollbars globally inside `globals.css` using custom `-webkit-scrollbar` variables to maintain a slim, modern appearance.

If custom internal elements need thin scrollbars, apply the following snippet inside their styling:
```jsx
"&::-webkit-scrollbar": {
  width: "6px",
  height: "6px",
},
"&::-webkit-scrollbar-thumb": {
  backgroundColor: (theme) => alpha(theme.palette.text.disabled, 0.2),
  borderRadius: "3px",
},
```

---

## 14. Dark Mode — No Exceptions

Every component must look correct in both light and dark themes. Checklist:

- [ ] Backgrounds use `alpha(theme.palette.X, n)` — not hex strings.
- [ ] Borders use `borderColor: "divider"` or `alpha(theme.palette.X, n)`.
- [ ] Text uses semantic tokens (`text.primary`, `text.secondary`, `text.disabled`).
- [ ] No inline `style={{ color: "#555" }}` or similar hardcoded values.
- [ ] Use `useColorMode()` context and theme registry for theme checking.

---

## 15. Tab Selection (Horizontal Switchers) — Always Use SharedTabSelection

When presenting users with a choice between 2-3 views, options, or conversion modes (e.g. "Encode" vs "Decode"), use `SharedTabSelection`.

### Pattern
```jsx
<SharedTabSelection
  value={mode}
  onChange={toggleMode}
  options={[
    { value: "encode", label: "Encode", icon: <KeyboardTab /> },
    { value: "decode", label: "Decode", icon: <MergeType /> },
  ]}
  sx={{ mb: 3 }}
/>
```
