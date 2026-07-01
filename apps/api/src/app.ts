import Fastify from "fastify";
import { registerHealthRoutes, type HealthRouteOptions } from "./routes/health.js";

export interface BuildAppOptions extends HealthRouteOptions {
  logger?: boolean;
}

export async function buildApp(options: BuildAppOptions = {}) {
  const app = Fastify({
    logger: options.logger ?? false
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

  return app;
}
