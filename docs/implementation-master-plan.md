# Implementation Master Plan: Telugu Voice Order-Taking Agent

Status: Draft for implementation kickoff  
Date: 2026-06-17  
Owner: CEO / Product Owner  
Primary implementation approach: TypeScript end-to-end MVP

## 1. Purpose

This document is the operating plan for moving the Telugu restaurant voice order-taking agent from approved product, architecture, data, API, and security planning into implementation.

It exists so future implementation chats and agents can continue from documented decisions instead of relying on chat memory.

## 2. MVP Goal

Build a SaaS MVP for Indian restaurants where:

- Telugu and Telugu-English customers can call a restaurant phone number.
- The voice agent can answer menu, hours, address, pickup, delivery, specials, ingredients, preparation, spice, and availability questions using owner-approved data.
- The voice agent can capture order requests and send them to restaurant staff for review.
- Restaurant owners and staff can manage restaurant knowledge, menu data, calls, and order requests through an English-language web app.

The MVP must demonstrate reliable owner-approved knowledge, semantic menu search, order request capture, staff review, real voice runtime integration, and a polished demo path.

## 3. Confirmed MVP Scope

In scope:

- Telugu and Telugu-English customer voice conversation.
- English-language owner, staff, and platform admin app.
- Owner-managed restaurant profile, phone numbers, address, hours, pickup/delivery settings, handoff rules, menu, ingredients, preparation method, spice options, dietary/allergen notes, specials, and availability.
- Owner assistant/chat input that can draft restaurant and menu data for owner review.
- Manual owner editing and approval before data becomes available to the voice agent.
- Postgres as source of truth.
- pgvector inside Postgres for semantic menu and restaurant knowledge retrieval.
- Backend voice tools for menu search, item detail lookup, restaurant profile lookup, specials lookup, order request creation, and staff handoff.
- Staff-reviewable order requests, not final paid or POS-confirmed orders.
- Call logs, summaries, transcripts, tool call logs, and handoff records.
- Seeded demo restaurant data.
- Security controls from the security plan, including no audio storage in MVP and 30-day transcript retention.

Out of scope for MVP:

- Reservation booking.
- Catering lead capture.
- Payments.
- POS integration.
- SMS or WhatsApp confirmations.
- Customer mobile app.
- Final AI-confirmed order without staff review.
- Call audio storage or playback.
- Telugu owner app UI.
- Multi-language expansion beyond Telugu/Telugu-English.
- Production-grade enterprise deployment topology, unless needed for a paid pilot.

## 4. Existing Documentation Links

- Discovery brief: `docs/discovery.md`
- OpenAPI contract: `docs/openapi.json`
- Architecture workflow: https://docs.google.com/document/d/106UICYFPVT1gHDqYX2aLvBQTbHEpasXMRKvEf9l_7dE/edit
- Data model spreadsheet: https://docs.google.com/spreadsheets/d/1bcADm0bIhbrO8-nVUvsqau7FH3vxcX0H6N1Vxc_bFgQ/edit
- API specs document: https://docs.google.com/document/d/1C2PSIYMsUKGBKhhMARYazLmLoySEEKb00_CgjVSZef4/edit
- API implementation matrix: https://docs.google.com/spreadsheets/d/1-dmA0C6lPEfCRhw_cBNPNnoGrJUtjAjHYoGj4e_N6fE/edit
- Security and compliance plan: https://docs.google.com/document/d/1tN1atH0siP65RqqbH69mep84B3lkRJZIv2Ix48fy3vI/edit

## 5. Stack Decisions

Recommended MVP stack:

- Language: TypeScript end-to-end.
- Frontend: Next.js + React.
- Backend API: Node.js + Fastify.
- API validation: Zod.
- API contract: existing OpenAPI 3.1 contract in `docs/openapi.json`.
- Database: Postgres with pgvector.
- ORM and migrations: Drizzle ORM.
- Semantic search: OpenAI embeddings stored in pgvector.
- Voice runtime: Twilio Media Streams, backend mediator, OpenAI Realtime.
- Auth: development auth first, with managed-auth-compatible interfaces from day one.
- Tests: unit tests for schemas/services, API integration tests, and voice-tool contract tests.

Reasoning:

- The MVP has many structured contracts across UI, API, database, and AI tools.
- TypeScript allows shared schemas and types across the owner app, backend, OpenAPI, and voice tool definitions.
- Postgres plus pgvector keeps source-of-truth data and semantic retrieval in one database for MVP.
- Twilio/OpenAI Realtime integration should be added only after the menu knowledge and backend tools work without phone calls.

## 6. Implementation Readiness Status

Ready to begin implementation:

- Discovery direction and MVP scope.
- User personas and core user stories.
- Owner app information architecture and low-fidelity screen flows.
- Voice call flows and demo scenarios.
- Data model entity list, relationships, fields, enums, constraints, and RAG rules.
- API specs, API matrix, and OpenAPI contract.
- Security and compliance plan.
- Initial architecture workflow.

Still to define during implementation, not blocking Slice 1:

- Exact database migration files.
- Exact service/module layout.
- Exact frontend component structure.
- CI/CD pipeline.
- Cloud infrastructure topology.
- Production monitoring stack.
- Paid pilot legal templates.

## 7. Vertical Slice Strategy

We will build the MVP in six vertical slices. Each slice should produce a working, demonstrable capability across the relevant layers rather than building isolated technical components.

Slice order:

1. Owner-Approved Menu Knowledge.
2. Semantic Menu Q&A Tooling.
3. Order Request Capture.
4. Staff Review Workflow.
5. Voice Runtime Integration.
6. Demo/Admin Hardening.

## 8. Slice 1: Owner-Approved Menu Knowledge

Goal:

Create the foundation where restaurant owners can enter, edit, and approve restaurant/menu knowledge that becomes the source of truth for the voice agent.

User outcome:

An owner can configure restaurant profile and menu information in the web app, review it, and make approved data available for voice-agent use.

In scope:

- Restaurant profile setup.
- Menu categories.
- Menu items.
- Ingredients.
- Allergen notes.
- Preparation method.
- Spice level and spice options.
- Dietary type.
- Protein type.
- Cooking method.
- Item aliases.
- Availability flags.
- Specials data if needed for the initial demo.
- Owner approval flag for voice-agent usage.
- Seed demo restaurant and menu data.

Out of scope:

- Real phone calls.
- OpenAI Realtime integration.
- Order capture.
- Staff order workflow.
- Payments, POS, SMS, reservations, catering.

Screens involved:

- Owner dashboard.
- Setup assistant.
- Review changes.
- Restaurant profile.
- Menu.
- Specials and availability.
- Knowledge preview.

API endpoints involved:

- Auth/session context endpoints.
- Restaurant profile endpoints.
- Menu category endpoints.
- Menu item endpoints.
- Menu item availability endpoints.
- Specials endpoints.
- Owner assistant draft/review endpoints if included in the slice.

Database entities involved:

- Restaurant.
- RestaurantProfile.
- StaffMember/User.
- MenuCategory.
- MenuItem.
- MenuItemAvailability.
- Special.
- AssistantDraftChange.
- ReviewChange.
- SearchDocument, if indexing is included in this slice.

AI/tooling involved:

- Owner assistant may create draft changes from owner chat/voice input.
- The voice agent must not use draft data.
- Only owner-approved data can become searchable voice-agent knowledge.

Security/compliance notes:

- Tenant scoping is required on every owner/staff API.
- Only authorized restaurant owner/manager roles can approve knowledge.
- Draft changes must be reviewable before being applied.
- Audit approval and material profile/menu changes.

Acceptance criteria:

- A seeded owner can log in through dev auth and access one restaurant.
- Owner can view and edit restaurant profile fields.
- Owner can create, update, deactivate, and view menu categories.
- Owner can create, update, deactivate, and view menu items with approved data fields.
- Owner can mark data as approved for voice-agent usage.
- Unapproved or inactive menu items are not exposed to voice-agent knowledge.
- Demo restaurant data can be seeded repeatably.
- APIs validate enum values according to the approved data model.

Demo scenario:

Owner opens the app, updates a Chicken 65 menu item with ingredients and preparation method, approves it for the voice agent, and sees it appear in the knowledge preview.

Open decisions:

- Whether owner assistant draft creation is included in Slice 1 or starts as manual forms only.
- Whether specials are fully editable in Slice 1 or seeded only.

## 9. Slice 2: Semantic Menu Q&A Tooling

Goal:

Build backend menu retrieval and answer-support tooling so customer-style Telugu/Telugu-English questions can resolve to approved restaurant data.

User outcome:

The system can answer questions such as "deep fried chicken starter unda?", "biryani enta?", and "paneer butter masala spicy ga untunda?" using approved owner data.

In scope:

- SearchDocument generation from approved restaurant/menu data.
- Embedding creation for searchable knowledge.
- pgvector search.
- Hybrid retrieval using structured filters plus semantic similarity.
- Tool endpoint implementation for `search_menu_items`.
- Tool endpoint implementation for `get_menu_item_details`.
- Tool endpoint implementation for `get_restaurant_profile`.
- Tool endpoint implementation for `get_today_specials`.
- Local test console or API harness for tool testing without phone calls.

Out of scope:

- Twilio calls.
- OpenAI Realtime session handling.
- Customer-facing spoken responses.
- Order request creation, unless needed as a stub for tool contract testing.

Screens involved:

- Knowledge preview.
- Menu.
- Specials and availability.

API endpoints involved:

- Voice tool endpoints.
- Internal search/indexing endpoints if defined.
- Restaurant/menu read endpoints used by retrieval.

Database entities involved:

- Restaurant.
- RestaurantProfile.
- MenuCategory.
- MenuItem.
- MenuItemAvailability.
- Special.
- SearchDocument.
- ToolCallLog, if logging is implemented in this slice.

AI/tooling involved:

- OpenAI embedding model for approved knowledge.
- pgvector similarity search.
- Retrieval mode values: structured, vector, hybrid.
- Backend tool schema validation.

Security/compliance notes:

- Voice tool calls must be scoped to one restaurant.
- Tools must not retrieve cross-tenant data.
- Tools must not answer from unapproved, inactive, or unavailable data unless the response clearly says the item is unavailable.
- Tool calls should be logged for debugging and audit.

Acceptance criteria:

- Approved menu items create or update search documents.
- Search returns Chicken 65 for a semantic query like "deep fried chicken starter".
- Ambiguous queries like "biryani price" return multiple candidates or require clarification.
- Item details return exact price, ingredients, preparation, spice, and availability when configured.
- Missing allergen or preparation data returns an explicit unknown/not configured result rather than a guess.
- Tool responses are deterministic enough for automated tests.

Demo scenario:

Run a local test query: "deep fried chicken starter unda?" The system retrieves Chicken 65 from approved knowledge and returns item details with price, ingredients, and preparation method.

Open decisions:

- Final embedding model choice and vector dimensions.
- Whether to implement automatic re-indexing synchronously on approval or through a background job.

## 10. Slice 3: Order Request Capture

Goal:

Create staff-reviewable order requests from customer intent while keeping final confirmation with restaurant staff.

User outcome:

A customer can ask for menu items, choose quantity, spice level, pickup/delivery preference, and notes. The system creates an order request for staff review.

In scope:

- `create_order_request` tool.
- Order request APIs.
- Order item capture.
- Quantity, spice level, special instructions, and customer contact capture.
- Pickup/delivery type capture where configured.
- Contextual upsell prompt logic.
- Staff-review status starts as `new` or `needs_follow_up`.
- Clear customer-facing language that staff will confirm the order.

Out of scope:

- Payment.
- POS submission.
- Final confirmation by AI.
- SMS/WhatsApp confirmation.
- Delivery dispatch.

Screens involved:

- Orders.
- Calls.
- Knowledge preview or tool test harness.

API endpoints involved:

- Order request create/read/update endpoints.
- Voice tool `create_order_request`.
- Relevant menu read endpoints for validation.

Database entities involved:

- OrderRequest.
- OrderItem.
- MenuItem.
- Call.
- CallSummary.
- ToolCallLog.
- Handoff, if follow-up is required.

AI/tooling involved:

- Tool schema for creating order requests.
- Structured validation for item IDs, quantities, spice levels, notes, and order type.
- Upsell logic based on missing groups: starter, dessert, drink, side.

Security/compliance notes:

- Order request must belong to the restaurant tied to the call/session.
- Customer phone/contact data is personal data and must be handled according to the security plan.
- Transcript retention remains 30 days.
- No payment or card data should be collected.

Acceptance criteria:

- System can create an order request from valid menu items.
- System rejects or flags unavailable/unapproved items.
- System asks clarification for ambiguous items.
- System asks one contextual upsell question based on missing item groups.
- System records customer notes and spice preferences.
- System clearly marks order as staff-reviewable, not final.

Demo scenario:

Customer asks for one Chicken Biryani with medium spice. The system asks whether they want a starter or drink, captures the answer, and creates a new order request for staff review.

Open decisions:

- Pickup-only first or pickup plus delivery in the first working demo.
- Required minimum customer contact fields for an order request.

## 11. Slice 4: Staff Review Workflow

Goal:

Allow restaurant staff to review, manage, and update order requests and call summaries.

User outcome:

Staff can see incoming order requests, inspect details, contact the customer if needed, and update status.

In scope:

- Staff orders list.
- Order request detail view.
- Call summary and transcript access according to role.
- Order status updates.
- Handoff queue for customer requests that need staff help.
- Basic filtering by status and date.

Out of scope:

- Kitchen display system.
- POS sync.
- Automated customer messaging.
- Advanced analytics.

Screens involved:

- Orders.
- Calls.
- Handoff queue, if separate from Orders/Calls.
- Staff dashboard.

API endpoints involved:

- Orders endpoints.
- Calls endpoints.
- Handoff endpoints.
- Staff session/user context endpoints.

Database entities involved:

- OrderRequest.
- OrderItem.
- Call.
- CallTranscript.
- CallSummary.
- Handoff.
- StaffMember/User.
- AuditLog.

AI/tooling involved:

- Call summary generation may be implemented as backend AI processing.
- Transcript redaction may be implemented before full transcript visibility.

Security/compliance notes:

- Staff sees summaries by default.
- Full transcript visibility is restricted and audited.
- Platform/support access requires reason and audit.
- Transcript retention is 30 days.

Acceptance criteria:

- Staff can view new order requests.
- Staff can update statuses: new, needs_follow_up, confirmed, rejected, in_preparation, ready, completed, cancelled.
- Staff can see call summary tied to an order.
- Staff transcript visibility follows role restrictions.
- Status changes are audit logged.

Demo scenario:

Staff opens the Orders screen, reviews a new Chicken Biryani order request, marks it confirmed, then marks it in preparation and ready.

Open decisions:

- Exact role permissions for manager vs staff.
- Whether staff can edit order item details or only status/notes in MVP.

## 12. Slice 5: Voice Runtime Integration

Goal:

Connect real customer phone calls to the backend voice runtime and OpenAI Realtime so the agent can use the implemented tools during a call.

User outcome:

A customer calls the Twilio number, speaks Telugu/Telugu-English, gets menu answers, and places a staff-reviewable order request.

In scope:

- Twilio incoming call webhook.
- Twilio signature validation.
- TwiML response with `<Connect><Stream>`.
- Bidirectional WebSocket endpoint for Twilio Media Streams.
- One OpenAI Realtime session per valid call.
- Backend mediator between Twilio and OpenAI Realtime.
- Audio forwarding from Twilio to OpenAI.
- Audio response forwarding from OpenAI to Twilio.
- Tool call handling for menu, restaurant profile, specials, order request, and handoff tools.
- Interruption handling.
- Call status updates.
- Transcript and summary persistence.

Out of scope:

- Audio recording storage.
- Advanced call routing.
- Multi-restaurant production telephony provisioning automation.
- SMS confirmations.

Screens involved:

- Calls.
- Orders.
- Platform admin call visibility.

API endpoints involved:

- `/twilio/incoming-call`.
- `/voice/stream`.
- `/twilio/call-status`.
- Voice tool endpoints.
- Calls and transcript endpoints.

Database entities involved:

- Restaurant.
- PhoneNumber or equivalent restaurant phone mapping.
- Call.
- CallTranscript.
- CallSummary.
- ToolCallLog.
- OrderRequest.
- Handoff.

AI/tooling involved:

- OpenAI Realtime.
- Voice activity detection/turn detection.
- Tool definitions passed to the realtime model.
- Backend tool execution and validation.
- Telugu/Telugu-English instruction prompt.

Security/compliance notes:

- Validate Twilio signatures on webhooks.
- Map called phone number to exactly one restaurant.
- Reject unknown or disabled restaurant phone numbers.
- Do not store call audio.
- Persist transcripts/summaries according to 30-day retention.
- Redact sensitive data where possible.

Acceptance criteria:

- Twilio call reaches backend webhook and receives TwiML.
- Twilio opens WebSocket media stream to backend.
- Backend creates OpenAI Realtime session per call.
- Customer audio is forwarded to OpenAI.
- OpenAI audio is forwarded back to Twilio.
- Agent can call menu/search/order tools during a live call.
- Agent can handle interruption while speaking.
- Call logs and summaries are visible after call completion.

Demo scenario:

Call the Twilio number, ask in Telugu-English whether deep fried chicken starters are available, ask the price of Chicken Biryani, place an order request, and verify the order appears in staff review.

Open decisions:

- Final Realtime model and voice.
- Exact production hosting target for WebSocket runtime.
- Whether demo uses a real Twilio number immediately or a local tunnel first.

## 13. Slice 6: Demo/Admin Hardening

Goal:

Make the MVP demo reliable, repeatable, and presentable for early restaurant conversations and pilots.

User outcome:

The company can demonstrate the full product story from owner setup to real customer call to staff review with seeded demo data and basic platform visibility.

In scope:

- Demo seed reset.
- Demo restaurant profile/menu/specials.
- Platform admin restaurant list.
- Platform admin call/order visibility with audited access.
- Basic error states and operational logs.
- Transcript retention cleanup job.
- Security backlog review for pilot readiness.
- Demo script and test checklist.

Out of scope:

- Full enterprise multi-region deployment.
- Advanced analytics.
- Billing.
- Subscription management.
- Automated onboarding at scale.

Screens involved:

- Platform admin.
- Owner dashboard.
- Orders.
- Calls.
- Knowledge preview.

API endpoints involved:

- Platform admin endpoints.
- Demo seed/reset endpoint if created.
- Calls/orders/profile/menu endpoints.
- Security/audit read endpoints where included.

Database entities involved:

- Restaurant.
- StaffMember/User.
- AuditLog.
- Call.
- CallSummary.
- OrderRequest.
- SearchDocument.
- Security retention metadata.

AI/tooling involved:

- Repeatable demo prompts.
- Tool-call logs for debugging.
- Optional evaluation questions for menu Q&A quality.

Security/compliance notes:

- Platform admin access is audited.
- Demo data must not contain real customer personal data unless explicitly approved for pilot.
- Transcript retention cleanup must enforce 30-day policy.
- Paid pilot requires terms/privacy notice and data-rights handling.

Acceptance criteria:

- Demo environment can be seeded/reset.
- Demo restaurant has enough realistic menu data for Telugu/Telugu-English calls.
- Platform admin can inspect high-level restaurant/call/order status.
- Security decisions are reflected in app behavior.
- End-to-end demo script passes repeatedly.

Demo scenario:

Reset demo data, show owner-approved menu knowledge, run a real or simulated call, create an order request, show staff review, and show platform admin call/order visibility.

Open decisions:

- Whether the first external demo uses local deployment, staging deployment, or cloud-hosted MVP.
- What exact fictional restaurant and menu should become the canonical demo dataset.

## 14. Cross-Slice Dependencies

- Slice 2 depends on approved menu/profile data from Slice 1.
- Slice 3 depends on menu retrieval and item validation from Slice 2.
- Slice 4 depends on order request and call records from Slice 3.
- Slice 5 depends on backend voice tools from Slices 2 and 3.
- Slice 6 depends on the end-to-end flow from Slices 1 through 5.

## 15. Remaining Decisions To Track

Before Slice 1 implementation:

- Confirm whether owner assistant draft input is included in Slice 1 or deferred until after manual forms.
- Confirm whether specials are editable in Slice 1 or seeded only.
- Confirm the initial demo restaurant name and sample menu.

Before Slice 2 implementation:

- Confirm embedding model and vector dimensions.
- Confirm synchronous indexing vs background indexing.

Before Slice 3 implementation:

- Confirm pickup-only vs pickup plus delivery for first demo.
- Confirm minimum customer contact fields for order request creation.

Before Slice 5 implementation:

- Confirm Realtime model and voice.
- Confirm local tunnel vs hosted environment for first Twilio demo.
- Confirm Twilio phone number strategy.

Before paid pilot:

- Finalize privacy notice and restaurant terms.
- Implement data-rights request handling.
- Review production hosting, monitoring, backup, and incident response.

## 16. First Implementation Kickoff

Start with Slice 1: Owner-Approved Menu Knowledge.

Recommended first coding milestone:

Build a minimal TypeScript repo scaffold with:

- Next.js web app.
- Fastify API app.
- Shared schema package.
- Drizzle/Postgres package.
- Local Postgres + pgvector Docker setup.
- Dev auth with seeded owner user and seeded restaurant.
- Menu/profile CRUD APIs aligned with the OpenAPI contract.
- Owner UI screens for restaurant profile and menu management.
- Seed data command.

Slice 1 is complete when an owner can create/edit/approve restaurant and menu knowledge and the system can identify which data is approved for future voice-agent retrieval.

