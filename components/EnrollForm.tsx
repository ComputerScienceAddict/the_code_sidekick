'use client';

import * as React from 'react';
import type { Course, PriceTier } from '@/lib/courses';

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
  { id: '9', label: '9–10' },
  { id: '10', label: '10–11' },
  { id: '11', label: '11–12' },
  { id: '12', label: '12–1' },
  { id: '13', label: '1–2' },
  { id: '14', label: '2–3' },
  { id: '15', label: '3–4' },
  { id: '16', label: '4–5' },
] as const;

function slotId(day: string, time: string) {
  return `${day}-${time}`;
}

type Props = {
  course: Course;
};

export default function EnrollForm({ course }: Props) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [selectedTier, setSelectedTier] = React.useState<PriceTier>(course.priceTiers[0]);
  const [selectedSlots, setSelectedSlots] = React.useState<Set<string>>(new Set());
  const [message, setMessage] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = React.useState('');

  const toggleSlot = (day: string, time: string) => {
    const id = slotId(day, time);
    setSelectedSlots((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setErrorText('');

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          courseSlug: course.slug,
          lessons: selectedTier.lessons,
          price: selectedTier.price,
          message: message.trim() || undefined,
          preferredSlots: selectedSlots.size > 0 ? Array.from(selectedSlots) : undefined,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus('error');
        setErrorText(data.error || 'Something went wrong. Please try again.');
        return;
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setStatus('error');
      setErrorText('Payment could not be started. Please try again.');
    } catch {
      setStatus('error');
      setErrorText('Network error. Please check your connection and try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="enroll-name" className="block text-[14px] font-medium text-[#1d1d1f] mb-1.5">
          Name
        </label>
        <input
          id="enroll-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-[15px] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-0 focus:border-transparent"
          placeholder="Your name"
          disabled={status === 'submitting'}
        />
      </div>

      <div>
        <label htmlFor="enroll-email" className="block text-[14px] font-medium text-[#1d1d1f] mb-1.5">
          Email
        </label>
        <input
          id="enroll-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-[15px] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-0 focus:border-transparent"
          placeholder="you@example.com"
          disabled={status === 'submitting'}
        />
      </div>

      <div>
        <span className="block text-[14px] font-medium text-[#1d1d1f] mb-3">Lesson pack</span>
        <div className="space-y-2">
          {course.priceTiers.map((tier) => (
            <label
              key={tier.lessons}
              className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${
                selectedTier.lessons === tier.lessons
                  ? 'border-[#171717] bg-[#f5f5f7] ring-2 ring-[#171717] ring-offset-0'
                  : 'border-[#e5e5e7] bg-white hover:border-[#d2d2d7]'
              }`}
            >
              <input
                type="radio"
                name="pack"
                value={tier.lessons}
                checked={selectedTier.lessons === tier.lessons}
                onChange={() => setSelectedTier(tier)}
                className="sr-only"
                disabled={status === 'submitting'}
              />
              <div className="flex items-center gap-2">
                <span className="font-medium text-[#1d1d1f]">{tier.lessons} lessons</span>
                {tier.label && (
                  <span className="text-[11px] uppercase tracking-wide text-[#6e6e73]">{tier.label}</span>
                )}
              </div>
              <div className="flex items-baseline gap-2">
                {tier.originalPrice != null && (
                  <span className="text-[14px] text-[#86868b] line-through">${tier.originalPrice}</span>
                )}
                <span className="font-semibold text-[#1d1d1f]">${tier.price}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-[14px] font-medium text-[#1d1d1f] mb-2">Preferred lesson times</span>
        <p className="text-[13px] text-[#6e6e73] mb-3">
          One-hour slots, 9am–5pm. Click slots that work for you.
        </p>
        <div className="overflow-x-auto rounded-xl border border-[#e5e5e7] bg-[#fafafa] p-3">
          <table className="w-full border-collapse min-w-[320px]">
            <thead>
              <tr>
                <th className="text-left text-[11px] font-medium text-[#6e6e73] uppercase tracking-wider pb-2 pr-2" />
                {TIMES.map((t) => (
                  <th key={t.id} className="text-center text-[11px] font-medium text-[#6e6e73] uppercase tracking-wider pb-2 px-0.5">
                    {t.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day) => (
                <tr key={day.id}>
                  <td className="text-[12px] font-medium text-[#1d1d1f] py-1 pr-2">
                    {day.label}
                  </td>
                  {TIMES.map((time) => {
                    const id = slotId(day.id, time.id);
                    const isSelected = selectedSlots.has(id);
                    return (
                      <td key={time.id} className="py-1 px-0.5">
                        <button
                          type="button"
                          onClick={() => toggleSlot(day.id, time.id)}
                          disabled={status === 'submitting'}
                          className={`w-full min-w-[2.5rem] py-2 rounded-md text-[11px] font-medium transition-colors disabled:opacity-50 ${
                            isSelected
                              ? 'bg-[#171717] text-white'
                              : 'bg-white border border-[#e5e5e7] text-[#6e6e73] hover:bg-[#f5f5f7] hover:text-[#1d1d1f]'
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
          {selectedSlots.size > 0 && (
            <p className="mt-2 text-[12px] text-[#6e6e73]">
              {selectedSlots.size} slot{selectedSlots.size !== 1 ? 's' : ''} selected
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enroll-message" className="block text-[14px] font-medium text-[#1d1d1f] mb-1.5">
          Anything we should know? <span className="text-[#6e6e73] font-normal">(optional)</span>
        </label>
        <textarea
          id="enroll-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="w-full px-4 py-2.5 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-[15px] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-0 focus:border-transparent resize-y min-h-[80px]"
          placeholder="e.g. goals, experience level, anything we should know..."
          disabled={status === 'submitting'}
        />
      </div>

      {errorText && (
        <p className="text-[14px] text-red-600">{errorText}</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-lg bg-[#171717] text-white px-5 py-3 text-[15px] font-medium hover:bg-[#2d2d2d] disabled:opacity-60 disabled:pointer-events-none transition-colors"
      >
        {status === 'submitting' ? 'Redirecting to payment…' : 'Pay & enroll'}
      </button>
    </form>
  );
}
