# Copilot instructions for imagetext

## Project overview

This repository is a Next.js application using the App Router pattern and TypeScript. The app entry points are under `src/app/`:

- `src/app/layout.tsx` defines the root HTML shell, metadata, and global font setup using `next/font/google`.
- `src/app/page.tsx` is the current home page and the main place to start for UI work.
- `src/app/globals.css` contains the global Tailwind setup and shared CSS variables.
- `next.config.ts` is the project-level Next.js config, and `tsconfig.json` includes the `@/*` alias for `src/*`.

This is a small frontend app scaffolded from `create-next-app`; there is no custom backend, database, or service layer yet. The repository is primarily UI-focused and uses the default Next.js conventions that come with the template.

## Build, test, and lint commands

Use the following commands from the repository root:

- Install dependencies: `npm install`
- Start the dev server: `npm run dev`
- Run the production build: `npm run build`
- Start the built app: `npm start`
- Lint the codebase: `npm run lint`

There are currently no automated tests configured in the repo (no Jest, Vitest, Playwright, or Cypress setup in the package manifests or source tree). There is no single-test command to run in the current state; validation is done via the project lint/build commands above.

## Architecture and workflow

- The app is organized around the Next.js App Router, not a legacy `pages/` structure.
- Styling is handled by Tailwind CSS v4 via `@import "tailwindcss"` in `src/app/globals.css` plus CSS variables and theme configuration.
- The root layout is a server component by default, and browser-only interactivity should only be added with `"use client"` when necessary.
- This repo does not yet have a custom API layer or state management library; most changes should stay within `src/app` unless a new feature clearly requires additional modules.
- The README is the main project documentation and is still based on the default Next.js starter app instructions.

## Key conventions

- Prefer App Router conventions: colocate feature UI and route files under `src/app/` unless the project grows beyond the starter structure.
- Keep a clean separation between layout-level concerns (`layout.tsx`) and page-level UI (`page.tsx`).
- Use the configured `@/*` import alias rather than long relative paths when adding new files in `src/`.
- Follow the default Next.js + TypeScript conventions already in the repo: type-safe props, inline component definitions, and standard React component patterns.
- When editing the global styling layer, stay consistent with the Tailwind/CSS variables already defined in `src/app/globals.css` instead of introducing a separate styling system.

## Validation before finishing work

Before considering changes complete, run:

- `npm run lint`
- `npm run build`

These are the repo’s current validation checks and match the project’s existing tooling setup.
