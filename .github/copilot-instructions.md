# Copilot instructions for this repository

This file gives concise, actionable guidance for AI coding agents working on this Next.js app.

## Big picture
- Framework: Next.js (app directory) using server components for pages and lightweight client components for interactivity.
- Data: the app started as a frontend-only demo backed by `lib/mock-data.ts`. This branch adds a Supabase integration and server-side helpers under `lib/supabase-server.ts` and client helper in `lib/supabase-client.ts`.
- API routes: server endpoints live under `app/api/*` (properties, reports, users, auth/callback) — prefer using these or the server helpers for real data.
- UI: Tailwind CSS + a small design system under [components/ui](components/ui). Radix primitives and utility libs (clsx, tailwind-merge) are used widely.

## Key files & conventions
- Project scripts: see [package.json](package.json). Common commands: `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`.
- Next config: [next.config.mjs](next.config.mjs) sets `typescript.ignoreBuildErrors = true` and `images.unoptimized = true` — be careful when changing image handling or TypeScript settings.
- Path alias: `@/*` is mapped to project root in [tsconfig.json](tsconfig.json).
- Theme provider: client theme wrapper is in [components/theme-provider.tsx](components/theme-provider.tsx).
- Layout and app structure: global layout in [app/layout.tsx](app/layout.tsx) — navigation and footer are server components; interactive forms live in `components/*` with `use client`.

## Coding patterns to follow
- Server vs Client: pages under `app/` are server components by default. When a component uses state, effects, or browser-only APIs, it declares `use client` at the top (example: [components/login-form.tsx](components/login-form.tsx)).
- Data access: server components should use helpers in `lib/supabase-server.ts` (e.g., `fetchPropertyById`, `fetchProperties`, `fetchReports`). Client components can call the internal API at `/api/*` or use `lib/supabase-client.ts` with `NEXT_PUBLIC_SUPABASE_*` env vars.
- Styling: use Tailwind utility classes and the `cn` helper from [lib/utils.ts](lib/utils.ts) to compose class names.
- UI primitives: prefer building on components in [components/ui] rather than adding new raw HTML/Tailwind everywhere.

## Developer workflows
- Install: the repo includes a `pnpm-lock.yaml` — prefer `pnpm install`. If pnpm is unavailable, `npm install` will generally work but may create a different lockfile.
- Run locally: `pnpm dev` (runs `next dev`).
- Build: `pnpm build` then `pnpm start` for production preview.
- Lint: `pnpm lint` runs `eslint .`.

## What to change carefully
- Do not assume a backend exists without env vars. This repo now includes API routes and Supabase helpers — ensure the following env vars are set for production on Vercel:
	- `NEXT_PUBLIC_SUPABASE_URL`
	- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
	- `SUPABASE_SERVICE_ROLE_KEY` (for server-side admin operations)

	If `SUPABASE_SERVICE_ROLE_KEY` is missing, some server operations will warn and may be limited.
- Changing `next.config.mjs` image optimization or TypeScript strictness will impact many pages — run a full build after edits.
- Avoid changing the `@/*` path alias without updating `tsconfig.json` and any import paths.

## Small TODO examples for new contributors
- Add a new mock property: update [lib/mock-data.ts](lib/mock-data.ts) and add images to `public/`.
- Add a client-only widget: create component with `use client` and consume it from a server page by importing it normally.

## Quick references
- Data helpers: [lib/mock-data.ts](lib/mock-data.ts)
- App shell: [app/layout.tsx](app/layout.tsx)
- UI primitives: [components/ui](components/ui)
- Theme: [components/theme-provider.tsx](components/theme-provider.tsx)
- Build scripts: [package.json](package.json)

If you'd like, I can expand this with examples of common edits (adding a new page, migrating a mock-data call to an API route), or adjust wording. Any unclear parts to iterate on?
