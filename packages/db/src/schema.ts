import {
  approvalStatuses,
  menuCategoryTypes,
  restaurantStatuses,
  staffRoles,
  tenantActionTypes,
  serviceModes,
  type AppUserRole,
  type MenuItemAvailability,
  type ServiceMode
} from "@telugu-agent/schema";
import { relations, sql } from "drizzle-orm";
import {
  boolean,
  char,
  customType,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid
} from "drizzle-orm/pg-core";

const vector = customType<{
  data: number[];
  driverData: string;
  config: {
    dimensions: number;
  };
}>({
  dataType(config) {
    return `vector(${config?.dimensions ?? 1536})`;
  },
  toDriver(value) {
    return `[${value.join(",")}]`;
  }
});

export const approvalStatusEnum = pgEnum("approval_status", approvalStatuses);
export const restaurantStatusEnum = pgEnum("restaurant_status", restaurantStatuses);
export const menuCategoryTypeEnum = pgEnum("menu_category_type", menuCategoryTypes);
export const serviceModeEnum = pgEnum("service_mode", serviceModes);
export const staffRoleEnum = pgEnum("staff_role", staffRoles);
export const tenantActionTypeEnum = pgEnum("tenant_action_type", tenantActionTypes);

export const restaurants = pgTable("restaurants", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  status: restaurantStatusEnum("status").notNull().default("demo"),
  serviceModes: jsonb("service_modes")
    .$type<ServiceMode[]>()
    .notNull()
    .default(sql`'["pickup"]'::jsonb`),
  voiceAgentEnabled: boolean("voice_agent_enabled").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});

export const staffMembers = pgTable("staff_members", {
  id: uuid("id").primaryKey().defaultRandom(),
  restaurantId: uuid("restaurant_id")
    .notNull()
    .references(() => restaurants.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  email: text("email"),
  phoneNumber: text("phone_number"),
  role: staffRoleEnum("role").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});

export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  restaurantId: uuid("restaurant_id").references(() => restaurants.id, { onDelete: "set null" }),
  actorStaffMemberId: uuid("actor_staff_member_id").references(() => staffMembers.id, {
    onDelete: "set null"
  }),
  actorRoles: jsonb("actor_roles").$type<AppUserRole[]>().notNull().default(sql`'[]'::jsonb`),
  action: tenantActionTypeEnum("action").notNull(),
  entityType: text("entity_type").notNull(),
  entityId: uuid("entity_id"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});

export const menuCategories = pgTable("menu_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  restaurantId: uuid("restaurant_id")
    .notNull()
    .references(() => restaurants.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  categoryType: menuCategoryTypeEnum("category_type").notNull().default("unknown"),
  isActive: boolean("is_active").notNull().default(true),
  approvalStatus: approvalStatusEnum("approval_status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});

export const menuItems = pgTable("menu_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  restaurantId: uuid("restaurant_id")
    .notNull()
    .references(() => restaurants.id, { onDelete: "cascade" }),
  categoryId: uuid("category_id").references(() => menuCategories.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  description: text("description"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  currency: char("currency", { length: 3 }).notNull().default("INR"),
  ingredients: jsonb("ingredients").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  availability: jsonb("availability")
    .$type<MenuItemAvailability>()
    .notNull()
    .default(sql`'{"is_available": true}'::jsonb`),
  isActive: boolean("is_active").notNull().default(true),
  isApprovedForVoiceAgent: boolean("is_approved_for_voice_agent").notNull().default(false),
  approvalStatus: approvalStatusEnum("approval_status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});

export const searchDocuments = pgTable("search_documents", {
  id: uuid("id").primaryKey().defaultRandom(),
  restaurantId: uuid("restaurant_id")
    .notNull()
    .references(() => restaurants.id, { onDelete: "cascade" }),
  sourceEntityType: text("source_entity_type").notNull(),
  sourceEntityId: uuid("source_entity_id").notNull(),
  content: text("content").notNull(),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
  embedding: vector("embedding", { dimensions: 1536 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});

export const restaurantRelations = relations(restaurants, ({ many }) => ({
  auditLogs: many(auditLogs),
  categories: many(menuCategories),
  items: many(menuItems),
  searchDocuments: many(searchDocuments),
  staffMembers: many(staffMembers)
}));

export const staffMemberRelations = relations(staffMembers, ({ one, many }) => ({
  auditLogs: many(auditLogs),
  restaurant: one(restaurants, {
    fields: [staffMembers.restaurantId],
    references: [restaurants.id]
  })
}));

export const auditLogRelations = relations(auditLogs, ({ one }) => ({
  actor: one(staffMembers, {
    fields: [auditLogs.actorStaffMemberId],
    references: [staffMembers.id]
  }),
  restaurant: one(restaurants, {
    fields: [auditLogs.restaurantId],
    references: [restaurants.id]
  })
}));

export const menuCategoryRelations = relations(menuCategories, ({ one, many }) => ({
  restaurant: one(restaurants, {
    fields: [menuCategories.restaurantId],
    references: [restaurants.id]
  }),
  items: many(menuItems)
}));

export const menuItemRelations = relations(menuItems, ({ one }) => ({
  restaurant: one(restaurants, {
    fields: [menuItems.restaurantId],
    references: [restaurants.id]
  }),
  category: one(menuCategories, {
    fields: [menuItems.categoryId],
    references: [menuCategories.id]
  })
}));
