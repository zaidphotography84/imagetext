# Copilot instructions for imagetext

## Project overview

This repository is a Next.js 16 App Router scaffold for an image-to-text feature, but the feature itself is not implemented yet. The app is effectively a greenfield starter: there is no backend API layer, database, auth flow, state management library, or automated test framework configured.

Key files and their roles:

- `src/app/layout.tsx` defines the root HTML shell, metadata, and Google font setup for Geist/Geist Mono.
- `src/app/page.tsx` is the current landing page and the main starting point for UI work.
- `src/app/globals.css` is the Tailwind v4 entry point and holds the shared CSS variables used across the app.
- `next.config.ts` is the project-level Next.js config file.
- `tsconfig.json` enables strict TypeScript and the `@/*` alias mapping to `src/*`.

The repo is currently effectively the unmodified `create-next-app` starter, so feature work should stay intentionally minimal and App Router-oriented unless a new requirement clearly warrants additional structure.

## Build, test, and lint commands

From the repository root:

- Install dependencies: `npm install`
- Start the dev server: `npm run dev`
- Run a production build: `npm run build`
- Start the built app: `npm start`
- Lint the codebase: `npm run lint`

There is no automated test runner configured in this repository (no Jest, Vitest, Playwright, or Cypress setup). There is therefore no single-test command to run in the current state. For validation, use the repo’s existing lint and production build commands before considering work complete.

## Architecture and workflow

- The app uses the Next.js App Router and should stay App Router-only. Do not introduce a legacy `pages/` directory unless explicitly required.
- Styling is handled through Tailwind CSS v4 and the CSS variable system in `src/app/globals.css`; prefer that system over introducing another styling pattern.
- The root layout is a server component by default. Add `"use client"` only when a component genuinely needs browser-only behavior such as events, `useState`, or browser APIs.
- This repo does not yet have a custom API layer or service abstraction. Most work should remain inside `src/app` until the project grows beyond the starter structure.
- Default branch is `main`, and the repo is currently hosted under the authenticated GitHub account at `https://github.com/zaidphotography84/imagetext`.

## Key conventions

- Prefer the `@/*` alias for imports under `src/` rather than long relative paths.
- Keep layout-level concerns in `src/app/layout.tsx` and page-level UI in `src/app/page.tsx` or feature-specific route files.
- Use the existing Tailwind + CSS variable pattern in `globals.css` instead of introducing a parallel styling system.
- Keep the app as a server-first Next.js app. Do not add backend, authentication, or state-library infrastructure without a clear requirement.
- Keep generated files and environment values out of source control (`.next`, `node_modules`, `.env*`).
- Treat the project as greenfield and avoid adding broad scaffolding or multiple frameworks unless a task specifically calls for it.

## Validation before finishing work

Before considering any change complete, run:

- `npm run lint`
- `npm run build`

These are the repo’s current validation checks and match the project's existing tooling setup.

## Related instructions

This file complements the root `CLAUDE.md` guidance. The Claude file explains the repository's starter status and current scope; this Copilot file adds the practical execution notes for future sessions.
