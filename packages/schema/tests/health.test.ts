import { describe, expect, it } from "vitest";
import { appHealthSchema, createHealthPayload } from "../src/index.js";

describe("health schemas", () => {
  it("creates a parseable health payload", () => {
    const payload = createHealthPayload({
      service: "api",
      version: "test",
      startedAt: new Date("2026-06-17T12:00:00.000Z"),
      now: new Date("2026-06-17T12:00:05.000Z"),
      dependencies: {
        database: "configured"
      }
    });

    expect(appHealthSchema.parse(payload).uptime_seconds).toBe(5);
    expect(payload.dependencies.database).toBe("configured");
  });
});
