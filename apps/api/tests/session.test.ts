import { currentUserResponseSchema, switchRestaurantResponseSchema } from "@telugu-agent/schema";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryAuditRecorder } from "../src/auth/audit.js";
import {
  DEMO_RESTAURANT_ID,
  DEV_OWNER_SESSION_ID,
  DEV_STAFF_SESSION_ID,
  SECOND_RESTAURANT_ID
} from "../src/auth/dev-session.js";
import { buildApp } from "../src/app.js";

const openApps: Awaited<ReturnType<typeof buildApp>>[] = [];

async function makeApp(auditRecorder = new MemoryAuditRecorder()) {
  const app = await buildApp({
    auditRecorder,
    env: {
      DATABASE_URL: "postgres://telugu_agent:telugu_agent_local@localhost:5432/telugu_agent_dev"
    },
    startedAt: new Date("2026-06-17T12:00:00.000Z"),
    version: "test"
  });
  openApps.push(app);
  return {
    app,
    auditRecorder
  };
}

afterEach(async () => {
  await Promise.all(openApps.splice(0).map((app) => app.close()));
});

describe("dev session routes", () => {
  it("returns the seeded owner session and exactly one restaurant", async () => {
    const { app } = await makeApp();
    const response = await app.inject({
      headers: {
        "x-dev-session": DEV_OWNER_SESSION_ID
      },
      method: "GET",
      url: "/api/v1/me"
    });
    const payload = currentUserResponseSchema.parse(response.json());

    expect(response.statusCode).toBe(200);
    expect(payload.user.roles).toContain("restaurant_owner");
    expect(payload.active_restaurant_id).toBe(DEMO_RESTAURANT_ID);
    expect(payload.restaurants).toHaveLength(1);
  });

  it("rejects requests without a valid session", async () => {
    const { app, auditRecorder } = await makeApp();
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/me"
    });

    expect(response.statusCode).toBe(401);
    expect(response.json()).toMatchObject({
      error: {
        code: "UNAUTHORIZED"
      }
    });
    expect(auditRecorder.events).toContainEqual(
      expect.objectContaining({
        action: "authorization.missing_session"
      })
    );
  });

  it("allows the seeded owner to select their assigned restaurant", async () => {
    const { app, auditRecorder } = await makeApp();
    const response = await app.inject({
      headers: {
        "x-dev-session": DEV_OWNER_SESSION_ID
      },
      method: "POST",
      payload: {
        restaurant_id: DEMO_RESTAURANT_ID
      },
      url: "/api/v1/session/current-restaurant"
    });
    const payload = switchRestaurantResponseSchema.parse(response.json());

    expect(response.statusCode).toBe(200);
    expect(payload.active_restaurant_id).toBe(DEMO_RESTAURANT_ID);
    expect(auditRecorder.events).toContainEqual(
      expect.objectContaining({
        action: "session.current_restaurant_selected",
        restaurantId: DEMO_RESTAURANT_ID
      })
    );
  });

  it("blocks cross-tenant restaurant selection", async () => {
    const { app, auditRecorder } = await makeApp();
    const response = await app.inject({
      headers: {
        "x-dev-session": DEV_OWNER_SESSION_ID
      },
      method: "POST",
      payload: {
        restaurant_id: SECOND_RESTAURANT_ID
      },
      url: "/api/v1/session/current-restaurant"
    });

    expect(response.statusCode).toBe(403);
    expect(response.json()).toMatchObject({
      error: {
        code: "FORBIDDEN"
      }
    });
    expect(auditRecorder.events).toContainEqual(
      expect.objectContaining({
        action: "authorization.wrong_tenant",
        entityId: SECOND_RESTAURANT_ID
      })
    );
  });

  it("restricts approval actions to owner or manager roles", async () => {
    const { app, auditRecorder } = await makeApp();
    const response = await app.inject({
      headers: {
        "x-dev-session": DEV_STAFF_SESSION_ID
      },
      method: "POST",
      url: "/api/v1/dev/approval-check"
    });

    expect(response.statusCode).toBe(403);
    expect(response.json()).toMatchObject({
      error: {
        code: "FORBIDDEN"
      }
    });
    expect(auditRecorder.events).toContainEqual(
      expect.objectContaining({
        action: "authorization.insufficient_role",
        restaurantId: DEMO_RESTAURANT_ID
      })
    );
  });
});
