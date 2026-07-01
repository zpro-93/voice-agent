import {
  currentUserResponseSchema,
  switchRestaurantRequestSchema,
  switchRestaurantResponseSchema
} from "@telugu-agent/schema";
import type { FastifyInstance } from "fastify";
import type { AuditRecorder } from "../auth/audit.js";
import { AuthError, requireAuthContext, requireRestaurantMembership } from "../auth/context.js";

export interface SessionRouteOptions {
  auditRecorder: AuditRecorder;
}

function toSessionRestaurant(membership: {
  name: string;
  restaurantId: string;
  roles: string[];
  status: string;
}) {
  return {
    name: membership.name,
    restaurant_id: membership.restaurantId,
    roles: membership.roles,
    status: membership.status
  };
}

export async function registerSessionRoutes(app: FastifyInstance, options: SessionRouteOptions) {
  app.get("/api/v1/me", async (request) => {
    const { session } = await requireAuthContext(request, options.auditRecorder);
    return currentUserResponseSchema.parse({
      active_restaurant_id: session.activeRestaurantId,
      restaurants: session.memberships.map(toSessionRestaurant),
      user: {
        email: session.email,
        name: session.name,
        roles: Array.from(new Set(session.memberships.flatMap((membership) => membership.roles))),
        staff_member_id: session.staffMemberId
      }
    });
  });

  app.post("/api/v1/session/current-restaurant", async (request) => {
    const parsed = switchRestaurantRequestSchema.safeParse(request.body);

    if (!parsed.success) {
      throw new AuthError("wrong_tenant", "Request body must include a valid restaurant_id.", 400);
    }

    const { requestedRestaurant, session } = await requireRestaurantMembership(
      request,
      options.auditRecorder,
      parsed.data.restaurant_id
    );

    await options.auditRecorder.record({
      action: "session.current_restaurant_selected",
      actorStaffMemberId: session.staffMemberId,
      actorRoles: requestedRestaurant.roles,
      entityId: requestedRestaurant.restaurantId,
      entityType: "restaurant",
      metadata: {
        previous_restaurant_id: session.activeRestaurantId
      },
      restaurantId: requestedRestaurant.restaurantId
    });

    return switchRestaurantResponseSchema.parse({
      active_restaurant_id: requestedRestaurant.restaurantId,
      restaurant: toSessionRestaurant(requestedRestaurant)
    });
  });
}
