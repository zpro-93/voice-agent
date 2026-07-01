# Discovery Brief: Telugu Voice Order-Taking Agent

Status: Draft for CEO approval
Date: 2026-06-03
Phase: Discovery

## 1. Product Direction

We are building a Telugu voice order-taking agent for Indian restaurants.

The first version should focus on helping restaurants answer customer calls, explain menu items, answer common restaurant questions, capture order requests, and show those requests in an owner/staff dashboard.

The product is not a generic restaurant bot. The niche is:

- Telugu-first customer conversation
- Indian restaurant menus
- Menu detail questions about ingredients, preparation, spice level, and specials
- Owner-managed restaurant and menu knowledge
- Order request capture with human confirmation

## 2. Target Customer

The initial customer is an Indian restaurant that receives Telugu or Telugu-English customer phone calls.

Best-fit restaurants:

- Independent Indian restaurants
- Telugu-owned or Telugu-friendly restaurants
- Biryani, tiffin, curry, dosa, cafe, or casual dining restaurants
- Restaurants with staff who are frequently interrupted by phone calls
- Restaurants that want to capture more phone orders without hiring more front-desk staff

Large chains are not the first target because they usually require more complex approvals, POS integrations, security reviews, and procurement steps.

## 3. Customer Pain

Restaurants lose time and revenue because staff must answer repetitive calls while also handling in-person customers, kitchen coordination, and order preparation.

Primary pains:

- Missed calls during busy hours
- Staff interruptions
- Repetitive questions about hours, address, delivery, pickup, menu, prices, and specials
- Customers asking detailed questions about ingredients, spice levels, preparation, and dietary suitability
- Phone orders being written manually or inconsistently
- No clean call transcript or order history
- No easy dashboard showing incoming voice order requests

## 4. MVP Scope

The MVP should include:

- Telugu and Telugu-English voice conversation
- Owner admin app
- Restaurant profile setup
- Business phone number and handoff phone number fields
- Address, hours, pickup, and delivery settings
- Menu category management
- Menu item management
- Menu item prices
- Menu ingredients
- Preparation notes
- Spice level options
- Dietary/allergen notes
- Specials and availability controls
- Voice-based menu Q&A
- Order request capture
- Contextual upsell suggestions
- Human handoff/escalation
- Call logs and transcripts
- Order dashboard for restaurant staff
- Seeded demo restaurant data

## 5. Out Of Scope For MVP

The MVP should not include:

- Reservation booking
- Catering lead capture
- SMS confirmations
- Payment collection
- Refunds
- POS integration
- Delivery driver dispatch
- Automatic customer notifications
- Price negotiation
- Final order submission without staff review

These can be reconsidered in later phases after the core voice order flow works reliably.

## 6. Agent Responsibilities

The voice agent should be able to handle natural Telugu and Telugu-English customer calls. It should understand intent categories, not just exact scripted phrases.

Supported intent categories:

- Restaurant information
- Hours
- Address
- Pickup availability
- Delivery availability
- Menu discovery
- Dish details
- Ingredients
- Preparation style
- Spice level
- Vegetarian/non-vegetarian status
- Allergen or dietary notes when configured
- Specials and availability
- Item prices
- Approximate order total when prices are configured
- Order creation
- Order modification
- Order clarification
- Contextual upsell suggestions
- Human handoff

Representative customer phrases:

- "Meeru open unnara?"
- "Ippudu restaurant open unda?"
- "Mee timings enti?"
- "Chicken biryani lo emi untayi?"
- "Paneer butter masala spicy ga untunda?"
- "Today specials enti?"
- "One chicken biryani, two garlic naan kavali."
- "Spice level medium cheyyandi."
- "Pickup ki entha time padutundi?"
- "Address ekkada?"
- "Delivery unda?"

The agent must handle similar variations, incomplete sentences, corrections, and follow-up questions.

## 7. Order Request Flow

The MVP should create an order request, not a fully finalized order.

The agent should capture:

- Customer name
- Customer phone number when needed
- Pickup or delivery preference
- Ordered items
- Quantity
- Spice level
- Special instructions
- Estimated total when menu prices are configured
- Order summary
- Staff confirmation status

Expected behavior:

1. Customer asks questions or starts ordering.
2. Agent answers using approved restaurant/menu data.
3. Agent adds items to the order request.
4. Agent clarifies missing details.
5. Agent performs one contextual upsell attempt.
6. Agent summarizes the order.
7. Agent tells the customer that restaurant staff will confirm the order.
8. Order request appears in the owner/staff dashboard.

Suggested customer-facing phrasing:

"Mee order details restaurant staff ki pampistanu. Valllu confirm chestaru."

Meaning:

"I will send your order details to the restaurant staff. They will confirm."

## 8. Contextual Upsell Requirement

The agent should make one contextual upsell attempt before final order confirmation.

The upsell should be based on the categories already present in the order and the categories that are missing.

Example menu categories:

- Appetizers
- Main course
- Biryani
- Breads
- Rice
- Desserts
- Drinks
- Sides

Rules:

- If the customer orders only main course, suggest appetizers, desserts, or drinks.
- If the customer orders appetizers and main course, suggest desserts and drinks.
- If the customer orders only appetizers, suggest main course options.
- If the customer already has a complete order, do not force an upsell.
- Suggest only available items.
- Prefer popular items when available.
- Suggest no more than two items per category.
- Ask only once.
- If the customer declines, proceed to order confirmation.

Example:

Customer:
"Naaku two chicken biryani kavali."

Agent:
"Sare. Two chicken biryani add chesanu. Appetizers lo chicken 65, samosa unnayi. Drinks lo mango lassi, soda unnayi. Emaina add cheyyala?"

## 9. Owner Admin App Requirements

The owner app is the source of truth for the voice agent.

Restaurant profile fields:

- Restaurant name
- Business phone number
- Handoff phone number
- Address
- Hours
- Holiday hours
- Pickup enabled
- Delivery enabled
- Delivery area notes
- Estimated prep time
- Restaurant policies

Menu fields:

- Category
- Item name
- Description
- Price
- Ingredients
- Preparation notes
- Spice options
- Allergen notes
- Vegetarian/non-vegetarian/vegan labels
- Availability status
- Popular item flag
- Upsell eligible flag
- Special item flag

Operational dashboard:

- Incoming order requests
- Order request status
- Call logs
- Transcripts
- Call summaries
- Escalation logs
- Common questions

## 10. Escalation Rules

The agent should escalate or hand off to a human when:

- Customer asks to speak to staff
- Customer has a complaint
- Customer asks for a refund
- Customer wants to cancel a previously placed order
- Customer wants to negotiate price
- Payment is required
- Allergy information is missing or uncertain
- Item availability is unclear
- Delivery location is outside configured rules
- Customer asks for custom preparation beyond configured options
- Customer becomes frustrated
- Agent confidence is low
- The order total cannot be calculated safely

Enterprise rule:

The agent can quote only approved prices and promotions. It cannot invent discounts, negotiate prices, or promise unavailable items.

## 11. Knowledge And Safety Rules

The agent must answer from owner-approved data.

If the owner has not configured an answer, the agent should not guess.

Example:

If a customer asks whether a dish contains peanuts and the menu does not include allergen information, the agent should say that exact allergen information is not available and escalate to staff.

Core safety rules:

- Do not invent menu items.
- Do not invent prices.
- Do not invent ingredients.
- Do not guarantee allergen safety unless configured.
- Do not negotiate discounts.
- Do not collect payment in MVP.
- Do not finalize orders without staff confirmation.

## 12. Success Criteria

The MVP is successful if it can demonstrate:

- Telugu/Telugu-English natural voice ordering
- Menu Q&A based on owner-provided data
- Accurate order request capture
- Contextual upsell suggestions
- Safe handling of missing information
- Escalation for risky or unsupported requests
- Owner dashboard showing order requests, call summaries, and transcripts
- Demo restaurant data configured through the admin app

Suggested measurable targets:

- 80% or more routine menu and restaurant-info calls resolved without human help
- 90% or more order details captured correctly in test scenarios
- 100% of order requests logged in the dashboard
- 100% of payment/refund/complaint/unknown-allergy scenarios escalated
- No unauthorized discounts, invented menu items, or invented prices

## 13. Parked For Later

Future candidate features:

- Reservation booking
- Catering lead capture
- SMS or WhatsApp confirmations
- POS integration
- Payment collection
- Loyalty program integration
- Customer profile memory
- Multi-location restaurant support
- Telugu owner app UI
- Additional Indian languages
- Advanced analytics
- Automated staff notification

## 14. Current Discovery Decision

We are building a Telugu voice order-taking agent for Indian restaurants.

Restaurant owners use an admin app to configure business details, phone numbers, address, hours, menu items, prices, ingredients, preparation notes, specials, availability, pickup/delivery settings, and handoff rules.

The voice agent answers Telugu and Telugu-English customer calls using this approved data, captures order requests, makes one contextual upsell suggestion based on missing order categories, shows the order request in the owner dashboard, and escalates uncertain, risky, payment, refund, complaint, or unsupported requests to human staff.

Reservation booking, catering lead capture, SMS confirmations, payments, and POS integrations are out of scope for MVP.

## 15. Open Questions For Next Phase

These questions should be answered during the Product/PRD phase:

- Should the first demo run with simulated voice or real phone calling?
- Should the owner app be web-only for MVP?
- Should the agent support Telugu script, romanized Telugu, or both in transcripts?
- What order statuses should staff use?
- Should delivery be included in MVP, or pickup-only first?
- Should staff manually confirm every order request?
- Should the demo restaurant be fictional or based on a real sample Indian restaurant?
- What should the first restaurant menu contain?
- What voice provider and speech-to-text stack should we evaluate?
- What languages should be supported after Telugu?
