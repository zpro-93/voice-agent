import type { AppUserRole, TenantActionType } from "@telugu-agent/schema";
import { auditLogs } from "@telugu-agent/db";
import type { createDrizzleClient } from "@telugu-agent/db";

export interface AuditEvent {
  action: TenantActionType;
  actorStaffMemberId?: string;
  actorRoles: AppUserRole[];
  entityId?: string;
  entityType: string;
  metadata?: Record<string, unknown>;
  restaurantId?: string;
}

export interface AuditRecorder {
  record(event: AuditEvent): Promise<void>;
}

type DrizzleDatabase = ReturnType<typeof createDrizzleClient>["db"];

export class DrizzleAuditRecorder implements AuditRecorder {
  constructor(private readonly db: DrizzleDatabase) {}

  async record(event: AuditEvent): Promise<void> {
    await this.db.insert(auditLogs).values({
      action: event.action,
      actorRoles: event.actorRoles,
      actorStaffMemberId: event.actorStaffMemberId,
      entityId: event.entityId,
      entityType: event.entityType,
      metadata: event.metadata ?? {},
      restaurantId: event.restaurantId
    });
  }
}

export class MemoryAuditRecorder implements AuditRecorder {
  readonly events: AuditEvent[] = [];

  async record(event: AuditEvent): Promise<void> {
    this.events.push({
      ...event,
      actorRoles: [...event.actorRoles],
      metadata: event.metadata ? { ...event.metadata } : undefined
    });
  }
}

export const noopAuditRecorder: AuditRecorder = {
  async record() {
    return undefined;
  }
};
