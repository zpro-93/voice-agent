import Fastify from "fastify";
import { noopAuditRecorder, type AuditRecorder } from "./auth/audit.js";
import { AuthError } from "./auth/context.js";
import { registerDevApprovalRoutes } from "./routes/dev-approval.js";
import { registerHealthRoutes, type HealthRouteOptions } from "./routes/health.js";
import { registerSessionRoutes } from "./routes/session.js";

export interface BuildAppOptions extends HealthRouteOptions {
  auditRecorder?: AuditRecorder;
  logger?: boolean;
}

export async function buildApp(options: BuildAppOptions = {}) {
  const auditRecorder = options.auditRecorder ?? noopAuditRecorder;
  const app = Fastify({
    logger: options.logger ?? false
  });

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof AuthError) {
      const statusCode = error.statusCode;
      const code =
        statusCode === 401 ? "UNAUTHORIZED" : statusCode === 400 ? "BAD_REQUEST" : "FORBIDDEN";
      return reply.code(statusCode).send({
        error: {
          code,
          details: [],
          message: error.message,
          request_id: "dev-request"
        }
      });
    }

    throw error;
  });

  app.get("/", async () => ({
    name: "Telugu Voice Order-Taking Agent API",
    version: options.version ?? process.env.APP_VERSION ?? "0.1.0",
    health: {
      live: "/health/live",
      startup: "/health/startup"
    }
  }));

  await registerHealthRoutes(app, options);
  await registerSessionRoutes(app, { auditRecorder });
  await registerDevApprovalRoutes(app, { auditRecorder });

  return app;
}
