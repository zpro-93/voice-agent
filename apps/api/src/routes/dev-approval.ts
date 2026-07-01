import type { FastifyInstance } from "fastify";
import type { AuditRecorder } from "../auth/audit.js";
import { requireAnyRole } from "../auth/context.js";

export interface DevApprovalRouteOptions {
  auditRecorder: AuditRecorder;
}

export async function registerDevApprovalRoutes(
  app: FastifyInstance,
  options: DevApprovalRouteOptions
) {
  app.post("/api/v1/dev/approval-check", async (request) => {
    const { activeRestaurant } = await requireAnyRole(request, options.auditRecorder, [
      "restaurant_owner",
      "restaurant_manager"
    ]);

    return {
      allowed: true,
      restaurant_id: activeRestaurant.restaurantId
    };
  });
}
