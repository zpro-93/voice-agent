import { z } from "zod";

export const uuidSchema = z.string().uuid();
export const isoDateTimeSchema = z.string().datetime();

export const approvalStatuses = ["draft", "pending_review", "approved", "rejected"] as const;
export const approvalStatusSchema = z.enum(approvalStatuses);
export type ApprovalStatus = z.infer<typeof approvalStatusSchema>;

export const restaurantStatuses = ["active", "inactive", "disabled", "demo"] as const;
export const restaurantStatusSchema = z.enum(restaurantStatuses);
export type RestaurantStatus = z.infer<typeof restaurantStatusSchema>;

export const userRoles = [
  "platform_admin",
  "support_readonly",
  "restaurant_owner",
  "restaurant_manager",
  "restaurant_staff"
] as const;
export const userRoleSchema = z.enum(userRoles);
export type UserRole = z.infer<typeof userRoleSchema>;

export const staffRoles = ["owner", "manager", "staff", "platform_support"] as const;
export const staffRoleSchema = z.enum(staffRoles);
export type StaffRole = z.infer<typeof staffRoleSchema>;

export const appUserRoles = [
  "platform_admin",
  "support_readonly",
  "restaurant_owner",
  "restaurant_manager",
  "restaurant_staff"
] as const;
export const appUserRoleSchema = z.enum(appUserRoles);
export type AppUserRole = z.infer<typeof appUserRoleSchema>;

export const tenantActionTypes = [
  "session.current_restaurant_selected",
  "authorization.missing_session",
  "authorization.wrong_tenant",
  "authorization.insufficient_role"
] as const;
export const tenantActionTypeSchema = z.enum(tenantActionTypes);
export type TenantActionType = z.infer<typeof tenantActionTypeSchema>;

export const serviceModes = ["pickup", "delivery", "dine_in"] as const;
export const serviceModeSchema = z.enum(serviceModes);
export type ServiceMode = z.infer<typeof serviceModeSchema>;

export const conversationLanguages = ["te", "te-en", "en"] as const;
export const conversationLanguageSchema = z.enum(conversationLanguages);
export type ConversationLanguage = z.infer<typeof conversationLanguageSchema>;

export const menuCategoryTypes = [
  "starter",
  "main_course",
  "biryani",
  "curry",
  "bread",
  "dessert",
  "drink",
  "side",
  "other",
  "unknown"
] as const;
export const menuCategoryTypeSchema = z.enum(menuCategoryTypes);
export type MenuCategoryType = z.infer<typeof menuCategoryTypeSchema>;

export const spiceLevels = ["mild", "medium", "spicy", "customizable", "unknown"] as const;
export const spiceLevelSchema = z.enum(spiceLevels);
export type SpiceLevel = z.infer<typeof spiceLevelSchema>;

export const proteinTypes = [
  "chicken",
  "mutton",
  "fish",
  "egg",
  "paneer",
  "veg",
  "none",
  "unknown"
] as const;
export const proteinTypeSchema = z.enum(proteinTypes);
export type ProteinType = z.infer<typeof proteinTypeSchema>;

export const menuItemAvailabilitySchema = z
  .object({
    is_available: z.boolean(),
    reason: z.string().optional(),
    available_from: isoDateTimeSchema.nullable().optional(),
    available_until: isoDateTimeSchema.nullable().optional(),
    updated_at: isoDateTimeSchema.default(() => new Date().toISOString())
  })
  .strict();
export type MenuItemAvailability = z.infer<typeof menuItemAvailabilitySchema>;

export const scaffoldMenuItemSchema = z
  .object({
    menu_item_id: uuidSchema,
    category_id: uuidSchema.optional(),
    name: z.string().min(1).max(160),
    description: z.string().max(2000).optional(),
    price: z.number().nonnegative(),
    currency: z.string().length(3).default("INR"),
    ingredients: z.array(z.string().min(1)).default([]),
    preparation_method: z.string().max(2000).optional(),
    spice_level: spiceLevelSchema.optional(),
    protein_type: proteinTypeSchema.optional(),
    aliases: z.array(z.string().min(1)).default([]),
    availability: menuItemAvailabilitySchema,
    is_active: z.boolean().default(true),
    is_approved_for_voice_agent: z.boolean().default(false),
    approval_status: approvalStatusSchema.default("draft")
  })
  .strict();
export type ScaffoldMenuItem = z.infer<typeof scaffoldMenuItemSchema>;
