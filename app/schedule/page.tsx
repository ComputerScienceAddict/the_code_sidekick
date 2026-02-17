'use client';

import * as React from 'react';
import Link from 'next/link';

const DAYS = [
  { id: 'mon', label: 'Mon' },
  { id: 'tue', label: 'Tue' },
  { id: 'wed', label: 'Wed' },
  { id: 'thu', label: 'Thu' },
  { id: 'fri', label: 'Fri' },
  { id: 'sat', label: 'Sat' },
  { id: 'sun', label: 'Sun' },
] as const;

const TIMES = [
  { id: '9', label: '9–10am' },
  { id: '10', label: '10–11am' },
  { id: '11', label: '11am–12pm' },
  { id: '12', label: '12–1pm' },
  { id: '13', label: '1–2pm' },
  { id: '14', label: '2–3pm' },
  { id: '15', label: '3–4pm' },
  { id: '16', label: '4–5pm' },
] as const;

function slotId(day: string, time: string) {
  return `${day}-${time}`;
}

export default function SchedulePage() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = React.useState('');

  const toggle = (day: string, time: string) => {
    const id = slotId(day, time);
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selected.size === 0) {
      setErrorText('Select at least one time slot.');
      return;
    }
    setStatus('submitting');
    setErrorText('');
    try {
      const res = await fetch('/api/schedule-preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || undefined,
          email: email.trim() || undefined,
          slots: Array.from(selected),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setErrorText(data.error || 'Something went wrong.');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorText('Network error. Please try again.');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-black/[0.06]">
        <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="brand-logo antialiased hover:opacity-90 transition-opacity">
            The Code Sidekick
          </Link>
          <Link
            href="/#classes-offerings"
            className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] rounded-lg hover:bg-black/[0.04]"
          >
            Courses
          </Link>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 pb-20">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[15px] text-[#6e6e73] hover:text-[#1d1d1f] mb-8">
          ← Back
        </Link>

        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-2">
          Preferred lesson times
        </h1>
        <p className="text-[15px] text-[#6e6e73] mb-10">
          Click the slots that work for you. We’ll match you with an instructor and schedule your first lesson accordingly. All times are in your local timezone when we confirm.
        </p>

        {status === 'success' ? (
          <div className="rounded-2xl border border-[#e5e5e7] bg-[#f5f5f7] p-8 text-center">
            <h2 className="text-xl font-semibold text-[#1d1d1f] mb-2">Saved</h2>
            <p className="text-[15px] text-[#6e6e73] mb-6">
              We’ll use your preferred times when you enroll. You can also share more details in the enrollment form.
            </p>
            <Link
              href="/#classes-offerings"
              className="inline-flex items-center justify-center rounded-lg bg-[#171717] text-white px-5 py-2.5 text-[15px] font-medium hover:bg-[#2d2d2d]"
            >
              Browse courses
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold text-[#1d1d1f] mb-3">Select times</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[400px]">
                  <thead>
                    <tr>
                      <th className="text-left text-[12px] font-medium text-[#6e6e73] uppercase tracking-wider pb-2 pr-2" />
                      {TIMES.map((t) => (
                        <th key={t.id} className="text-center text-[12px] font-medium text-[#6e6e73] uppercase tracking-wider pb-2 px-1">
                          {t.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DAYS.map((day) => (
                      <tr key={day.id}>
                        <td className="text-[13px] font-medium text-[#1d1d1f] py-1.5 pr-3">
                          {day.label}
                        </td>
                        {TIMES.map((time) => {
                          const id = slotId(day.id, time.id);
                          const isSelected = selected.has(id);
                          return (
                            <td key={time.id} className="py-1 px-1">
                              <button
                                type="button"
                                onClick={() => toggle(day.id, time.id)}
                                className={`w-full min-w-[3rem] py-2.5 rounded-lg text-[12px] font-medium transition-colors ${
                                  isSelected
                                    ? 'bg-[#171717] text-white'
                                    : 'bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e8e8ed] hover:text-[#1d1d1f]'
                                }`}
                              >
                                {time.label}{isSelected ? ' ✓' : ''}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[13px] text-[#86868b]">
                {selected.size} slot{selected.size !== 1 ? 's' : ''} selected
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="schedule-name" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                  Name (optional)
                </label>
                <input
                  id="schedule-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#d2d2d7] bg-white text-[15px] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:border-transparent"
                  placeholder="Your name"
                  disabled={status === 'submitting'}
                />
              </div>
              <div>
                <label htmlFor="schedule-email" className="block text-[13px] font-medium text-[#1d1d1f] mb-1.5">
                  Email (optional)
                </label>
                <input
                  id="schedule-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#d2d2d7] bg-white text-[15px] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:border-transparent"
                  placeholder="you@example.com"
                  disabled={status === 'submitting'}
                />
              </div>
            </div>

            {errorText && <p className="text-[14px] text-red-600">{errorText}</p>}

            <button
              type="submit"
              disabled={status === 'submitting' || selected.size === 0}
              className="rounded-lg bg-[#171717] text-white px-5 py-2.5 text-[15px] font-medium hover:bg-[#2d2d2d] disabled:opacity-50 disabled:pointer-events-none transition-colors"
            >
              {status === 'submitting' ? 'Saving…' : 'Save preferences'}
            </button>
          </form>
        )}
      </main>
    </>
  );
}
