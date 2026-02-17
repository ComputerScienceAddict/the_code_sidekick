import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getCourseBySlug } from '@/lib/courses';
import { getSupabaseAdmin } from '@/lib/supabase';

export type CheckoutBody = {
  name: string;
  email: string;
  courseSlug: string;
  lessons: number;
  price: number;
  message?: string;
  preferredSlots?: string[];
};

export async function POST(request: NextRequest) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: 'Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local' },
      { status: 500 }
    );
  }

  const stripe = new Stripe(secretKey);

  try {
    const body = (await request.json()) as CheckoutBody;
    const { name, email, courseSlug, lessons, price } = body;

    if (!name?.trim() || !email?.trim() || !courseSlug || lessons == null || price == null) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, courseSlug, lessons, price' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const course = getCourseBySlug(courseSlug);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 400 });
    }

    const tier = course.priceTiers.find((t) => t.lessons === lessons);
    if (!tier || tier.price !== price) {
      return NextResponse.json(
        { error: 'Invalid lesson pack or price. Please refresh and try again.' },
        { status: 400 }
      );
    }

    const origin = request.headers.get('origin') || request.nextUrl.origin;
    const successUrl = `${origin}/enroll/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${origin}/courses/${courseSlug}/enroll`;

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      customer_email: email.trim(),
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${course.title} — ${lessons} lessons`,
              description: `${lessons} live 45–60 min sessions. One-time payment.`,
            },
            unit_amount: price * 100,
          },
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        courseSlug,
        courseTitle: course.title,
        lessons: String(lessons),
        customerName: name.trim(),
        message: (body.message ?? '').trim().slice(0, 500),
        preferredSlots: (body.preferredSlots ?? []).slice(0, 30).join(','),
      },
    });

    const preferredSlotsStr = (body.preferredSlots ?? []).slice(0, 30).join(',');
    try {
      const supabase = getSupabaseAdmin();
      await supabase.from('enrollments').insert({
        stripe_session_id: session.id,
        customer_name: name.trim(),
        customer_email: email.trim(),
        course_slug: courseSlug,
        course_title: course.title,
        lessons,
        message: (body.message ?? '').trim().slice(0, 500) || null,
        preferred_slots: preferredSlotsStr || null,
        amount_paid_cents: null,
      });
    } catch (dbErr) {
      console.error('[Enrollment DB]', dbErr);
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('[Stripe Checkout]', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Payment setup failed' },
      { status: 500 }
    );
  }
}
