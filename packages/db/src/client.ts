import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema.js";

export type EnvLike = Record<string, string | undefined>;

export interface DatabaseClientConfig {
  databaseUrl?: string;
  env?: EnvLike;
  max?: number;
  ssl?: boolean;
}

export function getDatabaseUrl(env: EnvLike = process.env): string {
  const databaseUrl = env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for database access.");
  }

  return databaseUrl;
}

export function createSqlClient(config: DatabaseClientConfig = {}) {
  return postgres(config.databaseUrl ?? getDatabaseUrl(config.env), {
    max: config.max ?? 5,
    ssl: config.ssl,
    prepare: false
  });
}

export function createDrizzleClient(config: DatabaseClientConfig = {}) {
  const sql = createSqlClient(config);
  const db = drizzle(sql, {
    schema
  });

  return {
    db,
    sql
  };
}

export interface DatabaseConnectivityResult {
  ok: boolean;
  checkedAt: string;
}

export async function checkDatabaseConnectivity(
  config: DatabaseClientConfig = {}
): Promise<DatabaseConnectivityResult> {
  const sql = createSqlClient({
    ...config,
    max: 1
  });

  try {
    const rows = await sql<{ ok: number }[]>`select 1 as ok`;

    return {
      ok: rows[0]?.ok === 1,
      checkedAt: new Date().toISOString()
    };
  } finally {
    await sql.end({
      timeout: 1
    });
  }
}
