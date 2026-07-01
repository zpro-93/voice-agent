import { describe, expect, it } from "vitest";
import {
  approvalStatusSchema,
  menuCategoryTypeSchema,
  scaffoldMenuItemSchema,
  serviceModeSchema
} from "../src/index.js";

describe("domain schemas", () => {
  it("keeps scaffold enums aligned with the MVP API contract", () => {
    expect(approvalStatusSchema.parse("approved")).toBe("approved");
    expect(menuCategoryTypeSchema.parse("biryani")).toBe("biryani");
    expect(serviceModeSchema.parse("pickup")).toBe("pickup");
  });

  it("validates a minimal approved menu item shape", () => {
    const item = scaffoldMenuItemSchema.parse({
      menu_item_id: "11111111-1111-4111-8111-111111111111",
      name: "Chicken 65",
      price: 9.99,
      ingredients: ["chicken", "spices"],
      availability: {
        is_available: true,
        updated_at: "2026-06-17T12:00:00.000Z"
      },
      is_approved_for_voice_agent: true,
      approval_status: "approved"
    });

    expect(item.currency).toBe("INR");
    expect(item.name).toBe("Chicken 65");
  });
});
