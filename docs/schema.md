# The Code Sidekick — Schema

## Overview

| Area | Source | Notes |
|------|--------|-------|
| **Courses** | `lib/courses.ts` | Static list; types in `lib/schema.ts` |
| **Checkout** | `POST /api/create-checkout-session` | Body: `CheckoutBody`; Stripe stores metadata |
| **Schedule** | `POST /api/schedule-preferences` | Body: `SchedulePreferencesBody` |
| **Time slots** | Enroll form + Schedule page | Slot ids: `{day}-{hour}` (e.g. `mon-9`, `wed-14`) |

## TypeScript types

All types are defined and exported from **`lib/schema.ts`**:

- `Course`, `PriceTier` — course and pricing
- `CheckoutBody` — enroll form → checkout API
- `StripeCheckoutMetadata` — Stripe session metadata after payment
- `SchedulePreferencesBody` — schedule form → schedule API
- `SlotId` — time slot id format
- `CheckoutSessionResponse`, `SchedulePreferencesResponse` — API responses

## Time slots

- **Days:** `mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`
- **Hours:** `9`–`16` (9am–5pm, one-hour slots)
- **Slot id:** `"{day}-{hour}"` (e.g. `tue-11`, `fri-16`)

## Optional: database schema (for future use)

If you add a DB (e.g. Prisma), you might model:

| Table | Purpose |
|-------|---------|
| `Course` | Copy or sync from `lib/courses.ts` if you want editable courses |
| `Enrollment` | Paid enrollments: stripe_session_id, email, course_slug, lessons, customer_name, message, preferred_slots, created_at |
| `SchedulePreference` | Standalone schedule submissions: name, email, slots (JSON array), created_at |

Stripe webhooks can write to `Enrollment` when `checkout.session.completed` fires.
