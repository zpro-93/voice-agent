import { z } from "zod";
import { isoDateTimeSchema } from "./domain.js";

export const serviceNameSchema = z.enum(["web", "api", "db", "schema"]);
export type ServiceName = z.infer<typeof serviceNameSchema>;

export const healthStatusSchema = z.enum(["ok", "degraded"]);
export type HealthStatus = z.infer<typeof healthStatusSchema>;

export const dependencyStatusSchema = z.enum([
  "ok",
  "configured",
  "missing_configuration",
  "unavailable",
  "skipped"
]);
export type DependencyStatus = z.infer<typeof dependencyStatusSchema>;

export const appHealthSchema = z
  .object({
    service: serviceNameSchema,
    status: healthStatusSchema,
    version: z.string().min(1),
    timestamp: isoDateTimeSchema,
    uptime_seconds: z.number().nonnegative(),
    dependencies: z.record(dependencyStatusSchema).default({})
  })
  .strict();
export type AppHealth = z.infer<typeof appHealthSchema>;

export interface CreateHealthPayloadInput {
  service: ServiceName;
  status?: HealthStatus;
  version?: string;
  startedAt?: Date;
  now?: Date;
  dependencies?: Record<string, DependencyStatus>;
}

export function createHealthPayload(input: CreateHealthPayloadInput): AppHealth {
  const now = input.now ?? new Date();
  const startedAt = input.startedAt ?? now;

  return appHealthSchema.parse({
    service: input.service,
    status: input.status ?? "ok",
    version: input.version ?? "0.1.0",
    timestamp: now.toISOString(),
    uptime_seconds: Math.max(0, (now.getTime() - startedAt.getTime()) / 1000),
    dependencies: input.dependencies ?? {}
  });
}
