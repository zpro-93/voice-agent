import { appHealthSchema } from "@telugu-agent/schema";
import { describe, expect, it } from "vitest";
import { getScaffoldMilestones, getWebHealthSnapshot } from "../src/dashboard";

describe("web dashboard scaffold", () => {
  it("uses the shared health schema", () => {
    const snapshot = getWebHealthSnapshot(new Date("2026-06-17T12:00:00.000Z"));

    expect(appHealthSchema.parse(snapshot).service).toBe("web");
    expect(snapshot.dependencies.schema).toBe("ok");
  });

  it("exposes product-relevant readiness milestones", () => {
    expect(getScaffoldMilestones().map((milestone) => milestone.label)).toContain("Local database");
  });
});
