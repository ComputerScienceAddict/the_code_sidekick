import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export type SchedulePreferencesBody = {
  name?: string;
  email?: string;
  slots: string[];
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SchedulePreferencesBody;
    const { name, email, slots } = body;

    if (!slots || !Array.isArray(slots)) {
      return NextResponse.json(
        { error: 'Missing or invalid slots array' },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('schedule_preferences').insert({
      name: name?.trim() || null,
      email: email?.trim() || null,
      slots: slots.filter(Boolean),
    });

    if (error) {
      console.error('[Schedule preferences]', error);
      return NextResponse.json(
        { error: 'Failed to save preferences. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[Schedule preferences]', err);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
