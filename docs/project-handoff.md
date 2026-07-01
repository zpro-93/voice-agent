# Project Handoff

Last updated: 2026-07-01

## New Chat Startup Prompt

```text
We are continuing the Telugu Voice Order-Taking Agent MVP in C:\Users\zpro\OneDrive\Documents\PA_1.
Read these files first:
- README.md
- docs/project-handoff.md
- docs/implementation-master-plan.md
- docs/openapi.json

Continue from Jira KAN-3 / S1-02 dev auth and tenant-scoped sessions. Preserve the TypeScript monorepo shape and run verification before handing off.
```

## Active Story

KAN-3 / S1-02 | Configure dev owner login and tenant-scoped sessions.

## Source Of Truth

- `docs/implementation-master-plan.md`
- `docs/discovery.md`
- `docs/openapi.json`

## Current Rules

- Keep the MVP TypeScript-first: Next.js web app, Fastify API, shared Zod schemas, Drizzle/Postgres.
- Treat owner-approved data as the future voice-agent source of truth.
- Derive `restaurant_id` from trusted session context, never from owner/staff request bodies.
- Use `x-dev-session: dev-owner` for the seeded owner dev session in local API tests.
- Use owner/manager role guards for approval-style actions; staff must be rejected for approval checks.
- Avoid deep enum/business-rule reconciliation in scaffold work; use minimal schemas aligned to OpenAPI.
- Do not store call audio in MVP.
- Do not commit secrets. `.env.example` contains local-only placeholders.
- Do not revert unrelated user or agent changes.

## Scaffold Shape

- `apps/web` renders a first-screen operational shell and imports `@telugu-agent/schema`.
- `apps/api` exposes `GET /`, `GET /health/live`, `GET /health/startup`, `GET /api/v1/me`, `POST /api/v1/session/current-restaurant`, and a temporary `POST /api/v1/dev/approval-check` route for RBAC verification.
- `packages/schema` exports shared Zod schemas/types for health, roles, session context, menu categories, approval, service modes, and scaffold menu items.
- `packages/db` exports Drizzle schema placeholders, connection helpers, migrations, StaffMember/AuditLog tables, a DB connectivity check, and a seed placeholder.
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

Verified in this workspace on 2026-07-01:

- `corepack pnpm typecheck` passed.
- `corepack pnpm test` passed: 20 tests.
- `corepack pnpm lint` passed.
- `corepack pnpm build` passed.
- Docker runtime was not re-verified for KAN-3.

Codex sandbox note: pnpm lifecycle scripts, Vitest, Next, and esbuild may need escalated execution in this desktop sandbox because sandboxed runs can fail with Windows `spawn EPERM` before the tool starts.

## Next Steps

- Implement Slice 1 restaurant profile and menu CRUD APIs against the OpenAPI contract.
- Add owner UI screens for restaurant profile, menu categories, menu items, approval, and knowledge preview.
- Replace placeholder seed with repeatable demo restaurant writes.
- Add CI once dependency installation and test commands are stable.
