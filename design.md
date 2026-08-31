# IMAGETEXT — Notion-Style UI Redesign Spec

> **Scope:** Visual/UI redesign ONLY. Do **not** rewrite, refactor, or change any
> logic, data flow, API calls, routing, state, validation, or functionality. This
> document is a style guide — a coding agent should read it and restyle the
> existing components and pages described below.
>
> **Reference aesthetic:** Notion (notion.so) — calm, minimal, understated,
> distraction-free. Soft neutral surfaces, hairline borders, restrained
> typography, zero neon, zero heavy glow.

---

## 1. Design Principles (the "why")

Apply these to every element you restyle:

1. **Understated over flashy.** No gradients, no neon, no glow. Color is used
   sparingly and only to signal *state* or *primary actions*.
2. **Soft neutral palette.** Warm off-whites, warm grays, and muted ink text.
   Nothing pure white `#fff` against pure black `#000`; everything slightly warm.
3. **Subtle, quiet borders.** 1px hairline borders with low-opacity grays, not
   colored or glowing borders.
4. **Whitespace is a feature.** Generous but calm spacing; content breathes.
5. **Typography-led hierarchy.** Hierarchy comes from font size, weight, and
   color strength — not from colored boxes or shadows.
6. **Light theme by default, dark theme optional.** Rebuild around a neutral
   light canvas (like Notion's default) while still supporting the dark
   variant via the existing Tailwind `dark:` classes and CSS variables.

---

## 2. Color Tokens

Replace the current violet/fuchsia neon tokens with this neutral system.
Define these in `globals.css` `:root` (and a `.dark` / `@media (prefers-color-scheme: dark)`
scope) and map them to Tailwind theme colors via the existing `@theme inline` block.

### Light theme (default)
| Token | Hex | Use |
|---|---|---|
| `--bg` (page canvas) | `#FFFFFF` | App background |
| `--bg-secondary` | `#F7F6F3` | Raised panels, drop zones, muted surfaces |
| `--surface` | `#FFFFFF` | Cards, inputs |
| `--border` | `#E9E8E4` | Hairline borders, dividers |
| `--text` | `#37352F` | Primary text (Notion ink) |
| `--text-secondary` | `#787774` | Secondary text, meta |
| `--text-faint` | `#9B9A97` | Placeholders, disabled |
| `--accent` | `#37352F` | Primary button (ink/black) |
| `--accent-text` | `#FFFFFF` | Text on primary buttons |
| `--interactive` | `#2383E2` | Links, focus rings (Notion blue, used sparingly) |
| `--success` | `#0F7B0F` | Success / positive states |
| `--error` | `#EB5757` | Errors / destructive states |
| `--warning` | `#D9730D` | Warnings |

### Dark theme (optional, via `dark:` variants)
| Token | Hex |
|---|---|
| `--bg` | `#191919` |
| `--bg-secondary` | `#202020` |
| `--surface` | `#1F1F1F` |
| `--border` | `#373737` |
| `--text` | `rgba(255,255,255,0.81)` |
| `--text-secondary` | `rgba(255,255,255,0.51)` |
| `--text-faint` | `rgba(255,255,255,0.35)` |
| `--accent` | `#FFFFFF` |
| `--accent-text` | `#191919` |

**Rules:**
- `--accent` is the **only** saturated color used on large surfaces, and even it
  should read as near-neutral (ink black / white).
- `--interactive` (blue) appears only on links, the active nav item, and focus
  rings — never as a large fill.
- Remove all `violet-*`, `fuchsia-*`, `purple-*` decorative usage and ALL
  `.btn-glow`, `.glow-card`, and `.text-gradient` glow/gradient effects.

> **Tailwind v4 variable syntax (IMPORTANT):** when referencing a CSS variable
> directly in a utility, use the **parenthesis shorthand** — `bg-(--accent)`,
> `text-(--text)`, `border-(--border)`, `ring-(--interactive)`. Opacity modifiers
> work as expected: `bg-(--text)/80`, `ring-(--interactive)/40`.
> **Do NOT use `bg-[--accent]` / `text-[--text]`** — in Tailwind v4 that square-
> bracket "bare variable" form compiles to invalid CSS (e.g. `color: --text;`)
> and silently produces no styling. The equivalent valid forms are the
> parenthesis shorthand above, or `bg-[var(--accent)]` / `text-[var(--text)]`.

---

## 3. Typography

Keep the existing loaded font (Geist sans from `next/font`) but restyle usage:

- **Display / page titles:** `text-2xl`–`text-3xl`, `font-semibold`, `tracking-tight`,
  ink (`--text`). No gradient text.
- **Section headings:** `text-base`–`text-lg`, `font-semibold`, ink.
- **Body:** `text-sm`–`text-base`, `font-normal`, `--text-secondary`.
- **Labels / meta:** `text-xs`–`text-sm`, `--text-faint` / `--text-secondary`.
- **Code / monospace** (the AI prompt output): keep Geist Mono, `text-sm`,
  `whitespace-pre-wrap`, on `--bg-secondary` with a hairline border.

Remove the `.text-gradient` (violet→magenta) class entirely from headings and
branding; use plain ink text and a subtle logo mark instead.

---

## 4. Shapes, Spacing, Depth

- **Border radius:** Calm and small — `rounded (4px)` for inputs/buttons,
  `rounded-lg (8px)` for cards and panels. No `rounded-full` on large elements.
- **Borders instead of shadows.** Cards use a `1px` border in `--border` and
  *at most* a barely-visible `box-shadow: 0 1px 3px rgba(15,15,15,0.06)`.
  On hover, darken the border to `--text-faint` — no glow.
- **Spacing rhythm (Tailwind):** consistent `p-4`/`p-6` inside cards, `gap-3`/`gap-4`
  between items, `space-y-6` between sections, `max-w-5xl` content containers.
- **Depth comes from surface tone**, not shadows: raised panels use
  `--bg-secondary`, overlays (modals/toasts) use `--surface` with a `--border`
## 5. Component-Level Rules (map to existing files)

A coding agent must restyle **each of these files** — keep their props, state,
handlers, and behavior identical; change only classNames/styling.

### Logo / Brand (`Header.tsx`, `Sidebar.tsx`, `TopNav.tsx`)
- Replace the violet→fuchsia gradient square with a **neutral, minimal mark**:
  solid `--accent` background, white lettering, `rounded-md`, no glow.
- Wordmark "IMAGETEXT" in plain ink (`--text`), `font-semibold`;
  remove `.text-gradient` from "TEXT".

### Buttons (`Button.tsx` and all inline `<button>`/`<a>` CTAs)
- **Primary:** `bg-(--accent) text-(--accent-text)` (ink/black button),
  `rounded`, `px-4 py-2`, `text-sm font-medium`, `hover:opacity-80`, `disabled:opacity-50`.
  No gradient, no `.btn-glow`.
- **Secondary / ghost:** transparent bg, `border border-(--border) text-(--text)`,
  `hover:bg-(--bg-secondary)`.
- **Tertiary (e.g., Copy/Save in generator):** plain text buttons,
  `text-(--text-secondary) hover:text-(--text)`, no colored fill.

### Inputs & Textareas (`Input.tsx`, generator `textarea`)
- `bg-(--bg-secondary)`, `border border-(--border)`, `rounded`,
  `px-3 py-2 text-sm`. Focus: `border-(--interactive) ring-1 ring-(--interactive)/40`.
  Remove all `violet-*` borders and black backgrounds.

### DropZone (`DropZone.tsx`)
- Dashed hairline border in `--border`, `bg-(--bg-secondary)`, `rounded-lg`.
  Normal: hover `border-(--text-faint)`. Drag-active: `border-(--interactive)
  bg-(--interactive)/5`.
- Keep the existing upload SVG icon but restyle to `--text-secondary` stroke.
- Keep all validation logic, error messages, and preview behavior exactly as-is.

### Modal (`Modal.tsx`)
- `bg-(--surface)`, `border border-(--border)`, `rounded-lg`, `shadow-xl`,
  white/`--text` text, no purple glow shadow. Backdrop stays a dim neutral overlay.

### Toast (`Toast.tsx`)
- Neutral toast: `bg-(--text) text-(--bg)` (inverse ink toast), `rounded`,
  subtle border. Remove `.btn-glow` and violet fill.

### Sidebar (`Sidebar.tsx`)
- `bg-(--bg)`, `border-r border-(--border)`, no backdrop blur needed on solid
  neutral bg (or keep a subtle blur). Nav items: `text-(--text-secondary)`,
  `hover:bg-(--bg-secondary) hover:text-(--text)`, `rounded`.
  Active item: `bg-(--bg-secondary) text-(--text)` with a small `--interactive`
  left indicator.
- Replace emoji icons with minimal inline SVG icons at `w-4 h-4`, or keep emoji
  but style consistently neutral. (Keep the same nav items/hrefs.)

### Header / TopNav / Footer
- `bg-(--bg)` (or `bg-(--bg)/80 backdrop-blur`), `border-b border-(--border)`.
  Links `text-(--text-secondary) hover:text-(--text)`. Footer text `--text-faint`.

### Cards / Panels (all pages: home, dashboard, gallery, pricing, etc.)
- Replace `bg-gradient-to-br from-violet-900/30 ... border-violet-500/20` with
  `bg-(--surface) border border-(--border) rounded-lg shadow-sm`.
  Hover: `hover:border-(--text-faint)`. Remove `.glow-card`.
- Stat numbers (dashboard): `text-(--text)`, labels `--text-secondary`.
  Remove `text-violet-300`.

### Themed "Glow" background blobs (home hero, root layout ambient backdrop)
- **Remove or neutralize** the violet/fuchsia blurred orbs. Replace with a very
  subtle neutral radial wash (`bg-(--bg-secondary)` blob at low opacity) or drop
  them entirely for a clean flat canvas. Do not add new glow.

---

## 6. Pages to Restyle (content/logic unchanged)

- `src/app/page.tsx` — hero, features, CTA (remove glow orbs + gradients)
- `src/app/dashboard/page.tsx` — stats, recent sessions, quick actions
- `src/app/generator/page.tsx` — upload, style hint, results, copy/save
- `src/app/gallery/page.tsx`
- `src/app/pricing/page.tsx`
- `src/app/history/page.tsx`
- `src/app/about/page.tsx`, `contact`, `faq`, `how-it-works`, `privacy`, `terms`,
  `signin`, `signup`
- Root-level chrome: `src/app/layout.tsx`, and `components/`
  (`Header`, `Sidebar`, `TopNav`, `Footer`, `Button`, `Input`, `DropZone`,
  `Modal`, `Toast`)

---

## 7. CSS Cleanup (`globals.css`)

- Move the new neutral tokens into `:root` (and dark scope if adding dark mode).
- **Delete** `.text-gradient`, `.btn-glow`, and `.glow-card` classes.
- Keep the `@theme inline` mapping but point it at the new tokens
  (e.g., `--color-background`, `--color-foreground`, `--color-accent`).
- Ensure `body` uses `--bg` / `--text`.

---

## 8. Guardrails (MUST follow)

- **Do not** modify any `.ts/.tsx` logic: `useState`, `useEffect`, handlers,
  `fetch` calls, `FormData`, validation, props, or routing.
- **Do not** change component signatures, exported names, or page routes.
- **Do not** change Tailwind version, add new dependencies, or alter
  `next.config.ts`, `api/`, or any security-related code.
- **Do not** introduce images/assets unless already present.
- Work top-down: tokens in `globals.css` first, then shared components
  (`Button`, `Input`, `DropZone`, `Modal`, `Toast`, nav/footer), then pages.
- After restyling, run `npm run lint` and `npm run build` and confirm both pass.

---

## Acceptance Checklist (all green before done)

- [ ] No violet/fuchsia/purple gradient fills or glow shadows remain in UI.
- [ ] `.btn-glow`, `.glow-card`, `.text-gradient` removed from `globals.css` and all components/pages.
- [ ] Buttons/inputs/cards use neutral `--bg`/`--surface`/`--border`/`--text` tokens.
- [ ] Only `--interactive` (blue) used for links/focus/active nav; sparingly.
- [ ] Font loaded via existing `next/font` (Geist); no new Google Fonts dependency.
- [ ] All component props, state, handlers, routes, and API calls unchanged (git diff shows only class/className/style changes).
- [ ] `npm run lint` and `npm run build` pass.



