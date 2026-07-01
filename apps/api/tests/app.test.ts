import { appHealthSchema } from "@telugu-agent/schema";
import { afterEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";

const openApps: Awaited<ReturnType<typeof buildApp>>[] = [];

async function makeApp() {
  const app = await buildApp({
    env: {
      DATABASE_URL: "postgres://telugu_agent:telugu_agent_local@localhost:5432/telugu_agent_dev"
    },
    startedAt: new Date("2026-06-17T12:00:00.000Z"),
    version: "test"
  });
  openApps.push(app);
  return app;
}

afterEach(async () => {
  await Promise.all(openApps.splice(0).map((app) => app.close()));
});

describe("api app", () => {
  it("serves a root startup descriptor", async () => {
    const app = await makeApp();
    const response = await app.inject({
      method: "GET",
      url: "/"
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      name: "Telugu Voice Order-Taking Agent API",
      version: "test"
    });
  });

  it("serves live health using the shared schema", async () => {
    const app = await makeApp();
    const response = await app.inject({
      method: "GET",
      url: "/health/live"
    });

    expect(response.statusCode).toBe(200);
    expect(appHealthSchema.parse(response.json()).service).toBe("api");
  });

  it("reports startup readiness when database configuration is present", async () => {
    const app = await makeApp();
    const response = await app.inject({
      method: "GET",
      url: "/health/startup"
    });
    const payload = appHealthSchema.parse(response.json());

    expect(response.statusCode).toBe(200);
    expect(payload.dependencies.database).toBe("configured");
  });

  it("reports degraded startup when database configuration is missing", async () => {
    const app = await buildApp({
      env: {},
      startedAt: new Date("2026-06-17T12:00:00.000Z"),
      version: "test"
    });
    openApps.push(app);
    const response = await app.inject({
      method: "GET",
      url: "/health/startup"
    });
    const payload = appHealthSchema.parse(response.json());

    expect(response.statusCode).toBe(503);
    expect(payload.status).toBe("degraded");
    expect(payload.dependencies.database).toBe("missing_configuration");
  });
});
