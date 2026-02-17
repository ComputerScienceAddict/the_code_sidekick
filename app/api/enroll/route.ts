import { NextRequest, NextResponse } from 'next/server';

export type EnrollBody = {
  name: string;
  email: string;
  courseSlug: string;
  courseTitle: string;
  lessons: number;
  price: number;
  message?: string;
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as EnrollBody;
    const { name, email, courseSlug, courseTitle, lessons, price } = body;

    if (!name?.trim() || !email?.trim() || !courseSlug || !lessons || price == null) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, courseSlug, lessons, price' },
        { status: 400 }
      );
    }

    // Basic email check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // Here you could: save to DB, send to CRM, send yourself an email, etc.
    // For now we just validate and return success.
    console.log('[Enroll]', {
      name: name.trim(),
      email: email.trim(),
      courseSlug,
      courseTitle: courseTitle ?? courseSlug,
      lessons,
      price,
      message: body.message?.trim() ?? null,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
