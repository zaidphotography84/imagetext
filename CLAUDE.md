# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
`imagetext` is a Next.js 16 (App Router) application that generates creative prompts from images using Cloudflare Workers AI (LLaVA 1.5 7B). 

**Core State:**
- Core generation flow is functional.
- Auth is implemented via Supabase (email/password).
- Dashboard, history, and gallery are currently mock UI.
- No database persistence for user data yet.

## Commands
From the repository root:

| Action | Command |
|---|---|
| Install | `npm install` |
| Dev Server | `npm run dev` (http://localhost:3000) |
| Production Build | `npm run build` |
| Run Built App | `npm start` |
| Lint | `npm run lint` |

**Validation:** There is no test runner. Work is considered complete only when both `npm run lint` and `npm run build` pass.

## Architecture
### High-Level Structure
- **Frontend:** Next.js 16 App Router. Server components are the default; `"use client"` is used only for interactive elements.
- **AI Integration:** `/api/analyze` handles image processing (via `sharp`) and communicates with Cloudflare Workers AI using a JSON payload (`{ image: number[] }`). **Do not use multipart or base64 for the AI call.**
- **Authentication:** Real Supabase auth.
  - **Clients:** Separate browser (`src/lib/supabase/client.ts`) and server (`src/lib/supabase/server.ts`) clients.
  - **Guards:** A proxy file at the root handles session updates and route protection (`PROTECTED_ROUTES`, `AUTH_ONLY_ROUTES`) before requests reach the App Router.
  - **State:** `AuthContext` provides session state to the client tree.
- **Styling:** Tailwind v4. The aesthetic is a deep black background (`bg-black`) with vibrant violet/magenta accents and "glass" cards.

### Layout & Organization
- **Components:** Shared UI components live in `/components` at the **repo root**, not inside `src/`.
  - **Import Convention:** Because they are outside `src/`, these must be imported using **relative paths** (e.g., `../../../components/Sidebar`).
- **Aliases:** `@/*` maps to `src/*`.

## Key Conventions
- **Styling:** Adhere to the established violet/magenta glow aesthetic. See `design.md` for strict constraints.
- **Env Vars:** `.env.local` is required for local dev. If changed, **restart `npm run dev`** to update the CSP in `next.config.ts`, otherwise Supabase fetches may be blocked.
- **Auth Naming:** Always use `NEXT_PUBLIC_SUPABASE_ANON_KEY` for the Supabase public key.

## Related Instructions
- **AGENTS.md:** Canonical detailed context for all agents.
- **.github/copilot-instructions.md:** Copilot-specific guidance.
- **design.md:** UI and design constraints.
