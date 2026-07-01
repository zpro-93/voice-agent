# Project Handoff

Last updated: 2026-06-24

## New Chat Startup Prompt

```text
We are continuing the Telugu Voice Order-Taking Agent MVP in C:\Users\zpro\OneDrive\Documents\PA_1.
Read these files first:
- README.md
- docs/project-handoff.md
- docs/implementation-master-plan.md
- docs/openapi.json

Continue from Jira KAN-2 / S1-01 scaffold. Preserve the TypeScript monorepo shape and run verification before handing off.
```

## Active Story

KAN-2 / S1-01 | Scaffold TypeScript monorepo and local database.

## Source Of Truth

- `docs/implementation-master-plan.md`
- `docs/discovery.md`
- `docs/openapi.json`

## Current Rules

- Keep the MVP TypeScript-first: Next.js web app, Fastify API, shared Zod schemas, Drizzle/Postgres.
- Treat owner-approved data as the future voice-agent source of truth.
- Avoid deep enum/business-rule reconciliation in scaffold work; use minimal schemas aligned to OpenAPI.
- Do not store call audio in MVP.
- Do not commit secrets. `.env.example` contains local-only placeholders.
- Do not revert unrelated user or agent changes.

## Scaffold Shape

- `apps/web` renders a first-screen operational shell and imports `@telugu-agent/schema`.
- `apps/api` exposes `GET /`, `GET /health/live`, and `GET /health/startup`.
- `packages/schema` exports minimal shared Zod schemas/types for health, roles, menu categories, approval, service modes, and scaffold menu items.
- `packages/db` exports Drizzle schema placeholders, connection helpers, a migration, a DB connectivity check, and a seed placeholder.
- `docker-compose.yml` starts local Postgres with pgvector.

## Verification Commands

```powershell
corepack prepare pnpm@9.15.9 --activate
corepack pnpm install
corepack pnpm typecheck
corepack pnpm test
corepack pnpm lint
corepack pnpm build
corepack pnpm docker:up
corepack pnpm db:migrate
corepack pnpm db:check
corepack pnpm seed
```

Verified in this workspace on 2026-06-24:

- `corepack pnpm typecheck` passed.
- `corepack pnpm test` passed: 15 tests.
- `corepack pnpm lint` passed.
- `corepack pnpm build` passed.
- `docker compose config` could not run because Docker was not installed or not on PATH in this environment.

Codex sandbox note: pnpm lifecycle scripts, Vitest, Next, and esbuild may need escalated execution in this desktop sandbox because sandboxed runs can fail with Windows `spawn EPERM` before the tool starts.

## Next Steps

- Add dev auth and seeded owner/restaurant data.
- Implement Slice 1 restaurant profile and menu CRUD APIs against the OpenAPI contract.
- Add owner UI screens for restaurant profile, menu categories, menu items, approval, and knowledge preview.
- Replace placeholder seed with repeatable demo restaurant writes.
- Add CI once dependency installation and test commands are stable.
