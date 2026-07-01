import type { AppUserRole } from "@telugu-agent/schema";

export interface DevRestaurantMembership {
  restaurantId: string;
  name: string;
  status: "active" | "inactive" | "disabled" | "demo";
  roles: AppUserRole[];
}

export interface DevSession {
  staffMemberId: string;
  name: string;
  email?: string;
  activeRestaurantId: string;
  memberships: DevRestaurantMembership[];
}

export const DEV_OWNER_SESSION_ID = "dev-owner";
export const DEV_STAFF_SESSION_ID = "dev-staff";

export const DEMO_RESTAURANT_ID = "11111111-1111-4111-8111-111111111111";
export const SECOND_RESTAURANT_ID = "22222222-2222-4222-8222-222222222222";

const devSessions: Record<string, DevSession> = {
  [DEV_OWNER_SESSION_ID]: {
    staffMemberId: "33333333-3333-4333-8333-333333333333",
    name: "Demo Owner",
    email: "owner@example.com",
    activeRestaurantId: DEMO_RESTAURANT_ID,
    memberships: [
      {
        restaurantId: DEMO_RESTAURANT_ID,
        name: "Sri Ruchulu Demo Kitchen",
        status: "demo",
        roles: ["restaurant_owner"]
      }
    ]
  },
  [DEV_STAFF_SESSION_ID]: {
    staffMemberId: "44444444-4444-4444-8444-444444444444",
    name: "Demo Staff",
    email: "staff@example.com",
    activeRestaurantId: DEMO_RESTAURANT_ID,
    memberships: [
      {
        restaurantId: DEMO_RESTAURANT_ID,
        name: "Sri Ruchulu Demo Kitchen",
        status: "demo",
        roles: ["restaurant_staff"]
      }
    ]
  }
};

export function getDevSession(sessionId: string | undefined): DevSession | undefined {
  if (!sessionId) {
    return undefined;
  }

  return devSessions[sessionId];
}

export function getDevSessions(): DevSession[] {
  return Object.values(devSessions);
}
