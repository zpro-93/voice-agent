# Telugu Voice Order-Taking Agent

TypeScript monorepo scaffold for the Telugu/Telugu-English restaurant voice order-taking MVP.

## Workspace

- `apps/web` - Next.js owner/staff web shell.
- `apps/api` - Fastify API shell with health/startup routes.
- `packages/schema` - shared Zod schemas and TypeScript types.
- `packages/db` - Drizzle/Postgres schema, migration setup, seed placeholder, and DB check script.
- `docs` - source-of-truth product/API docs and agent handoff notes.

## Local Setup

```powershell
corepack enable
corepack prepare pnpm@9.15.9 --activate
corepack pnpm install
Copy-Item .env.example .env
corepack pnpm docker:up
corepack pnpm db:migrate
corepack pnpm db:check
corepack pnpm seed
corepack pnpm dev
```

Default local services:

- Web: `http://localhost:3000`
- API: `http://localhost:4000`
- Postgres: `localhost:5432`

## Verification

```powershell
corepack pnpm typecheck
corepack pnpm test
corepack pnpm lint
corepack pnpm build
```

The seed command is intentionally lightweight for this story. It validates the shared demo menu shape and leaves real database writes for the Slice 1 CRUD/data story.

Docker Desktop or a compatible Docker CLI is required for `corepack pnpm docker:up`.
