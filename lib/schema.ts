/**
 * The Code Sidekick — data schema
 *
 * Single source of truth for API payloads, Stripe metadata, and app data shapes.
 * Use these types in API routes and components for consistency.
 */

// ─── Courses (see lib/courses.ts) ─────────────────────────────────────────

export type PriceTier = {
  lessons: number;
  price: number;
  originalPrice?: number;
  label?: string;
};

export type Course = {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  whoIsItFor: string[];
  ages: string;
  level: string;
  format: string;
  image: string | null;
  color: string;
  learning: string[];
  price: number;
  priceNote: string;
  priceTiers: PriceTier[];
};

// ─── Enroll / Checkout ─────────────────────────────────────────────────────

/** POST /api/create-checkout-session body */
export type CheckoutBody = {
  name: string;
  email: string;
  courseSlug: string;
  lessons: number;
  price: number;
  message?: string;
  preferredSlots?: string[];
};

/** Stripe Checkout Session metadata (after payment) */
export type StripeCheckoutMetadata = {
  courseSlug: string;
  courseTitle: string;
  lessons: string;
  customerName: string;
  message: string;
  preferredSlots: string; // comma-separated slot ids, e.g. "mon-9,wed-14"
};

// ─── Schedule ─────────────────────────────────────────────────────────────

/** POST /api/schedule-preferences body */
export type SchedulePreferencesBody = {
  name?: string;
  email?: string;
  slots: string[];
};

/**
 * Time slot id format: "{day}-{hour}".
 * Days: mon, tue, wed, thu, fri, sat, sun.
 * Hours: 9, 10, 11, 12, 13, 14, 15, 16 (9am–5pm, one-hour slots).
 * Example: "mon-9", "wed-14".
 */
export type SlotId = string;

// ─── API responses ────────────────────────────────────────────────────────

export type CheckoutSessionResponse = {
  url?: string;
  error?: string;
};

export type SchedulePreferencesResponse = {
  success?: boolean;
  error?: string;
};
