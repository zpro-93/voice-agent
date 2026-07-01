import { getDatabaseUrl, type EnvLike } from "@telugu-agent/db";
import {
  appHealthSchema,
  createHealthPayload,
  type DependencyStatus
} from "@telugu-agent/schema";
import type { FastifyInstance } from "fastify";

export interface HealthRouteOptions {
  env?: EnvLike;
  startedAt?: Date;
  version?: string;
}

function getConfiguredDatabaseStatus(env: EnvLike): DependencyStatus {
  try {
    getDatabaseUrl(env);
    return "configured";
  } catch {
    return "missing_configuration";
  }
}

export async function registerHealthRoutes(app: FastifyInstance, options: HealthRouteOptions = {}) {
  const startedAt = options.startedAt ?? new Date();
  const version = options.version ?? process.env.APP_VERSION ?? "0.1.0";

  app.get("/health/live", async () =>
    createHealthPayload({
      service: "api",
      version,
      startedAt,
      dependencies: {
        schema: "ok"
      }
    })
  );

  app.get("/health/startup", async (_request, reply) => {
    const databaseStatus = getConfiguredDatabaseStatus(options.env ?? process.env);
    const status = databaseStatus === "configured" ? "ok" : "degraded";
    const payload = createHealthPayload({
      service: "api",
      status,
      version,
      startedAt,
      dependencies: {
        database: databaseStatus,
        schema: "ok"
      }
    });

    if (status === "degraded") {
      reply.code(503);
    }

    return appHealthSchema.parse(payload);
  });
}
