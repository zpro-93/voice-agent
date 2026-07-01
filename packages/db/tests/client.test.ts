import { describe, expect, it } from "vitest";
import { auditLogs, getDatabaseUrl, menuItems, restaurants, staffMembers } from "../src/index.js";

describe("database package scaffold", () => {
  it("reads DATABASE_URL from an injected env object", () => {
    expect(
      getDatabaseUrl({
        DATABASE_URL: "postgres://telugu_agent:telugu_agent_local@localhost:5432/telugu_agent_dev"
      })
    ).toContain("telugu_agent_dev");
  });

  it("throws a clear error when DATABASE_URL is missing", () => {
    expect(() => getDatabaseUrl({})).toThrow("DATABASE_URL is required");
  });

  it("exports Drizzle table placeholders", () => {
    expect(restaurants).toBeDefined();
    expect(staffMembers).toBeDefined();
    expect(menuItems).toBeDefined();
    expect(auditLogs).toBeDefined();
  });
});
