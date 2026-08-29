# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

`imagetext` — a Next.js 16 App Router scaffold. **The repository is currently the unmodified `create-next-app` starter** (`src/app/page.tsx` still says "To get started, edit the page.tsx file"). The repo name implies an image-to-text feature, but none is implemented yet. Treat all work as greenfield: no API routes, no database, no state library, no tests.

Repo lives at https://github.com/zaid84-maker/imagetext (private). Description on GitHub: "Next.js scaffold — image-to-text feature to be implemented" — update it once the feature exists.

## Commands

From repo root:

| Action | Command |
|---|---|
| Install | `npm install` |
| Dev server (http://localhost:3000) | `npm run dev` |
| Production build | `npm run build` |
| Run built app | `npm start` |
| Lint | `npm run lint` |

No tests are configured. To validate changes, run `npm run lint` and `npm run build`. Both must pass before considering work complete.

## Layout worth knowing

- `src/app/layout.tsx` — root HTML shell, fonts via `next/font/google` (Geist + Geist Mono), metadata.
- `src/app/page.tsx` — current home page (still starter content).
- `src/app/globals.css` — Tailwind v4 entry (`@import "tailwindcss"`) + `--background` / `--foreground` CSS variables and the dark-mode media query.
- `next.config.ts` — empty config; add options here, not in `next.config.js`.
- `tsconfig.json` — `@/*` alias → `src/*`; strict mode on.

## Conventions that matter

- **App Router only.** No `pages/` directory; do not introduce one.
- **Server components by default.** Add `"use client"` only when the component genuinely needs browser-only interactivity (event handlers, `useState`, browser APIs).
- **Use the `@/*` alias** for anything under `src/` rather than long relative paths.
- **Styled via Tailwind v4 + CSS variables in `globals.css`.** Don't introduce a second styling system (CSS Modules, styled-components, etc.) unless asked.
- **`layout.tsx` uses the typed-routes helper `LayoutProps<"/">`** — keep that pattern when adding nested layouts.
- **`eslint-config-next` extends `core-web-vitals` and `typescript`** — runs of `npm run lint` enforce those rules; don't disable them without a reason.

## Things explicitly out of scope (don't add unless asked)

- API routes / backend / database
- Authentication
- State management library (Redux, Zustand, etc.)
- Test framework (no Jest/Vitest/Playwright is set up)
- Deployment configuration (Vercel, Docker, etc.)

## Git workflow

- Default branch: `main`, tracks `origin/main` → `zaid84-maker/imagetext`.
- Second remote `imagetext2` → `https://github.com/zaid84-maker/imagetext2.git` is configured but unused. `git push` with no args goes to `origin` only.
- Local git identity is set per-repo (not globally): `zaid84-maker <zaid84-maker@users.noreply.github.com>`.
- `.gitignore` excludes `node_modules`, `.next`, and `.env*`. Do not commit env files.

## Related instructions

Copilot instructions live at `.github/copilot-instructions.md`. They overlap with this file on commands and conventions — the Copilot file has a more detailed architecture tour; this file focuses on what a fresh session can't derive from `ls src/`.
