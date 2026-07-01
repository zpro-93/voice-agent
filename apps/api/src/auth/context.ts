import type { AppUserRole } from "@telugu-agent/schema";
import type { FastifyRequest } from "fastify";
import type { AuditRecorder } from "./audit.js";
import { getDevSession, type DevRestaurantMembership, type DevSession } from "./dev-session.js";

export interface AuthContext {
  activeRestaurant: DevRestaurantMembership;
  session: DevSession;
}

export type AuthFailureReason = "missing_session" | "wrong_tenant" | "insufficient_role";

export class AuthError extends Error {
  readonly reason: AuthFailureReason;
  readonly statusCode: number;

  constructor(reason: AuthFailureReason, message: string, statusCode: number) {
    super(message);
    this.name = "AuthError";
    this.reason = reason;
    this.statusCode = statusCode;
  }
}

export function getSessionFromRequest(request: FastifyRequest): DevSession | undefined {
  const header = request.headers["x-dev-session"];
  return getDevSession(Array.isArray(header) ? header[0] : header);
}

export async function recordAuthFailure(
  auditRecorder: AuditRecorder,
  reason: AuthFailureReason,
  metadata: Record<string, unknown> = {}
) {
  await auditRecorder.record({
    action: `authorization.${reason}`,
    actorRoles: [],
    entityType: "session",
    metadata
  });
}

export function resolveActiveRestaurant(session: DevSession): DevRestaurantMembership {
  const activeRestaurant = session.memberships.find(
    (membership) => membership.restaurantId === session.activeRestaurantId
  );

  if (!activeRestaurant) {
    throw new AuthError("wrong_tenant", "Active restaurant is not assigned to this session.", 403);
  }

  return activeRestaurant;
}

export async function requireAuthContext(
  request: FastifyRequest,
  auditRecorder: AuditRecorder
): Promise<AuthContext> {
  const session = getSessionFromRequest(request);

  if (!session) {
    await recordAuthFailure(auditRecorder, "missing_session", {
      path: request.url
    });
    throw new AuthError("missing_session", "A valid dev session is required.", 401);
  }

  return {
    activeRestaurant: resolveActiveRestaurant(session),
    session
  };
}

export async function requireRestaurantMembership(
  request: FastifyRequest,
  auditRecorder: AuditRecorder,
  restaurantId: string
): Promise<AuthContext & { requestedRestaurant: DevRestaurantMembership }> {
  const authContext = await requireAuthContext(request, auditRecorder);
  const requestedRestaurant = authContext.session.memberships.find(
    (membership) => membership.restaurantId === restaurantId
  );

  if (!requestedRestaurant) {
    await auditRecorder.record({
      action: "authorization.wrong_tenant",
      actorStaffMemberId: authContext.session.staffMemberId,
      actorRoles: authContext.activeRestaurant.roles,
      entityId: restaurantId,
      entityType: "restaurant",
      metadata: {
        active_restaurant_id: authContext.session.activeRestaurantId,
        path: request.url
      }
    });
    throw new AuthError("wrong_tenant", "Requested restaurant is not assigned to this session.", 403);
  }

  return {
    ...authContext,
    requestedRestaurant
  };
}

export async function requireAnyRole(
  request: FastifyRequest,
  auditRecorder: AuditRecorder,
  allowedRoles: AppUserRole[]
): Promise<AuthContext> {
  const authContext = await requireAuthContext(request, auditRecorder);
  const hasRole = authContext.activeRestaurant.roles.some((role) => allowedRoles.includes(role));

  if (!hasRole) {
    await auditRecorder.record({
      action: "authorization.insufficient_role",
      actorStaffMemberId: authContext.session.staffMemberId,
      actorRoles: authContext.activeRestaurant.roles,
      entityId: authContext.activeRestaurant.restaurantId,
      entityType: "restaurant",
      metadata: {
        allowed_roles: allowedRoles,
        path: request.url
      },
      restaurantId: authContext.activeRestaurant.restaurantId
    });
    throw new AuthError("insufficient_role", "This session does not have the required role.", 403);
  }

  return authContext;
}

export function canApproveKnowledge(roles: AppUserRole[]): boolean {
  return roles.some((role) => role === "restaurant_owner" || role === "restaurant_manager");
}
