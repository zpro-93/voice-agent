import { createHealthPayload, type AppHealth } from "@telugu-agent/schema";

export type MilestoneTone = "ready" | "pending" | "blocked";

export interface ScaffoldMilestone {
  label: string;
  state: string;
  tone: MilestoneTone;
}

export function getWebHealthSnapshot(now = new Date()): AppHealth {
  return createHealthPayload({
    service: "web",
    version: process.env.NEXT_PUBLIC_APP_VERSION ?? "0.1.0",
    now,
    dependencies: {
      schema: "ok"
    }
  });
}

export function getScaffoldMilestones(): ScaffoldMilestone[] {
  return [
    {
      label: "Shared schema",
      state: "ready",
      tone: "ready"
    },
    {
      label: "API health",
      state: "wired",
      tone: "ready"
    },
    {
      label: "Local database",
      state: "configured",
      tone: "pending"
    },
    {
      label: "Voice runtime",
      state: "future slice",
      tone: "pending"
    }
  ];
}
