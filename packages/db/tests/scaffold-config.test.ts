import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const repoRootUrl = new URL("../../../", import.meta.url);

interface PackageJson {
  scripts?: Record<string, string>;
}

function readRootFile(relativePath: string): string {
  return readFileSync(new URL(relativePath, repoRootUrl), "utf8");
}

function readPackageJson(relativePath: string): PackageJson {
  return JSON.parse(readRootFile(relativePath)) as PackageJson;
}

describe("local database scaffold configuration", () => {
  it("keeps root and package scripts wired to the DB placeholders", () => {
    const rootPackage = readPackageJson("package.json");
    const dbPackage = readPackageJson("packages/db/package.json");

    expect(rootPackage.scripts).toMatchObject({
      "db:check": "corepack pnpm --filter @telugu-agent/db db:check",
      "db:generate": "corepack pnpm --filter @telugu-agent/db db:generate",
      "db:migrate": "corepack pnpm --filter @telugu-agent/db db:migrate",
      "docker:up": "docker compose up -d postgres",
      seed: "corepack pnpm --filter @telugu-agent/db seed"
    });
    expect(dbPackage.scripts).toMatchObject({
      "db:check": "tsx src/check.ts",
      "db:generate": "drizzle-kit generate --config drizzle.config.ts",
      "db:migrate": "drizzle-kit migrate --config drizzle.config.ts",
      seed: "tsx src/seed.ts"
    });
  });

  it("documents a pgvector-enabled Postgres service and matching local env", () => {
    const compose = readRootFile("docker-compose.yml");
    const envExample = readRootFile(".env.example");

    expect(compose).toContain("image: pgvector/pgvector:pg16");
    expect(compose).toContain("POSTGRES_DB: ${POSTGRES_DB:-telugu_agent_dev}");
    expect(compose).toContain("${POSTGRES_PORT:-5432}:5432");
    expect(compose).toContain("pg_isready -U ${POSTGRES_USER:-telugu_agent}");
    expect(envExample).toContain(
      "DATABASE_URL=postgres://telugu_agent:telugu_agent_local@localhost:5432/telugu_agent_dev"
    );
  });

  it("keeps Drizzle config and migration pointed at the scaffold schema", () => {
    const drizzleConfig = readRootFile("packages/db/drizzle.config.ts");
    const migration = readRootFile("packages/db/migrations/0000_scaffold.sql");

    expect(drizzleConfig).toContain('schema: "./src/schema.ts"');
    expect(drizzleConfig).toContain('out: "./migrations"');
    expect(drizzleConfig).toContain('dialect: "postgresql"');
    expect(migration).toContain("CREATE EXTENSION IF NOT EXISTS vector");
    expect(migration).toContain("embedding vector(1536)");
  });
});
