import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

/**
 * GET /api/test-supabase
 * Verifies Supabase connectivity (anon key) and optional table check (service role).
 */
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !anonKey) {
    return NextResponse.json(
      { ok: false, message: 'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY' },
      { status: 500 }
    );
  }

  try {
    // Test 1: raw connectivity to Supabase REST API
    const restUrl = `${url.replace(/\/$/, '')}/rest/v1/`;
    const healthRes = await fetch(restUrl, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    });
    if (healthRes.status === 401 || healthRes.status === 403) {
      return NextResponse.json({
        ok: false,
        message: 'Supabase rejected the anon key (invalid or wrong project).',
        status: healthRes.status,
        url_used: url,
        hint: 'Use the anon key from the same project as the URL (Supabase → Project Settings → API).',
      });
    }

    // Test 2: query with anon key (table may not exist yet)
    const anon = createClient(url, anonKey);
    const { data: scheduleData, error: tableError } = await anon
      .from('schedule_preferences')
      .select('id, created_at')
      .limit(1);

    const tableMissing = tableError?.message?.includes('relation') || tableError?.code === '42P01';
    if (tableError && !tableMissing) {
      return NextResponse.json({
        ok: false,
        message: 'Supabase reachable but query failed.',
        error: tableError?.message ?? 'Unknown error',
      });
    }

    // Test 3: with service role (for tables that RLS blocks from anon)
    let scheduleSample: unknown[] = tableError ? [] : (scheduleData ?? []);
    let enrollmentsCount: number | null = null;
    let serviceRoleNote: string | null = null;

    if (serviceKey && serviceKey.startsWith('eyJ')) {
      const admin = createClient(url, serviceKey);
      const { data: adminSchedule, error: scheduleError } = await admin
        .from('schedule_preferences')
        .select('id, created_at')
        .limit(1);
      if (!scheduleError) scheduleSample = adminSchedule ?? [];
      else serviceRoleNote = scheduleError.message;

      const { count, error: enrollError } = await admin
        .from('enrollments')
        .select('*', { count: 'exact', head: true });
      if (!enrollError) enrollmentsCount = count ?? 0;
    } else {
      serviceRoleNote = 'SUPABASE_SERVICE_ROLE_KEY missing or not a JWT. Use service_role key from Supabase → Project Settings → API.';
    }

    return NextResponse.json({
      ok: true,
      message: tableMissing
        ? 'Supabase connection OK. Run supabase/schema.sql in SQL Editor to create tables.'
        : 'Supabase connection OK.',
      schedule_preferences_sample: scheduleSample,
      enrollments_count: enrollmentsCount,
      ...(serviceRoleNote && { service_role_note: serviceRoleNote }),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    const cause = err instanceof Error && err.cause instanceof Error ? err.cause.message : null;
    return NextResponse.json({
      ok: false,
      message: 'Supabase test failed',
      error: message,
      ...(cause && { cause }),
      url_used: process.env.NEXT_PUBLIC_SUPABASE_URL ?? null,
      hint: 'Restart dev server after changing .env.local. Ensure URL matches Project URL in Supabase → Project Settings → API.',
    });
  }
}
