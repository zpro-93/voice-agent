import { z } from "zod";
import { appUserRoleSchema, uuidSchema } from "./domain.js";

export const sessionRestaurantSchema = z
  .object({
    restaurant_id: uuidSchema,
    name: z.string().min(1),
    status: z.enum(["active", "inactive", "disabled", "demo"]),
    roles: z.array(appUserRoleSchema).min(1)
  })
  .strict();
export type SessionRestaurant = z.infer<typeof sessionRestaurantSchema>;

export const currentUserResponseSchema = z
  .object({
    user: z
      .object({
        staff_member_id: uuidSchema,
        name: z.string().min(1),
        email: z.string().email().optional(),
        roles: z.array(appUserRoleSchema).min(1)
      })
      .strict(),
    active_restaurant_id: uuidSchema.nullable(),
    restaurants: z.array(sessionRestaurantSchema)
  })
  .strict();
export type CurrentUserResponse = z.infer<typeof currentUserResponseSchema>;

export const switchRestaurantRequestSchema = z
  .object({
    restaurant_id: uuidSchema
  })
  .strict();
export type SwitchRestaurantRequest = z.infer<typeof switchRestaurantRequestSchema>;

export const switchRestaurantResponseSchema = z
  .object({
    active_restaurant_id: uuidSchema,
    restaurant: sessionRestaurantSchema
  })
  .strict();
export type SwitchRestaurantResponse = z.infer<typeof switchRestaurantResponseSchema>;

export const errorCodeSchema = z.enum([
  "BAD_REQUEST",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "NOT_FOUND",
  "VALIDATION_ERROR"
]);
export type ErrorCode = z.infer<typeof errorCodeSchema>;

export const errorEnvelopeSchema = z
  .object({
    error: z
      .object({
        code: errorCodeSchema,
        message: z.string().min(1),
        details: z.array(z.unknown()).default([]),
        request_id: z.string().min(1)
      })
      .strict()
  })
  .strict();
export type ErrorEnvelope = z.infer<typeof errorEnvelopeSchema>;
