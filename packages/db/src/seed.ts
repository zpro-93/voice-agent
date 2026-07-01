import "dotenv/config";
import { scaffoldMenuItemSchema } from "@telugu-agent/schema";

const demoItem = scaffoldMenuItemSchema.parse({
  menu_item_id: "11111111-1111-4111-8111-111111111111",
  name: "Chicken 65",
  description: "Demo approved starter for future Slice 1 seed data.",
  price: 9.99,
  ingredients: ["chicken", "spices"],
  preparation_method: "Deep fried and tossed with curry leaves.",
  spice_level: "spicy",
  protein_type: "chicken",
  aliases: ["deep fried chicken starter"],
  availability: {
    is_available: true,
    updated_at: new Date().toISOString()
  },
  is_active: true,
  is_approved_for_voice_agent: true,
  approval_status: "approved"
});

console.log(
  JSON.stringify(
    {
      status: "ok",
      message: "Seed placeholder validated demo menu data. Database writes are deferred to Slice 1 CRUD.",
      demo_item: demoItem.name
    },
    null,
    2
  )
);
