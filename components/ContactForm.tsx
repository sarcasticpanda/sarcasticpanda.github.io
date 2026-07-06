'use client';

import { useState } from 'react';
import { contact } from '@/lib/content';

const budgets = ['Just exploring', 'Internship / role', 'Freelance project', 'Collaboration', 'Schedule a meeting'];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const budget = String(data.get('budget') || '');
    const message = String(data.get('message') || '');
    const wantsMeeting = budget === 'Schedule a meeting';

    const subject = encodeURIComponent(`${wantsMeeting ? 'Meeting request' : 'Portfolio enquiry'} — ${name || 'Someone'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nContext: ${budget}\n\n${message}${wantsMeeting ? '\n\nMeeting request: please suggest a time from my calendar availability.' : ''}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Name">
          <input name="name" required autoComplete="name" placeholder="Your name" className={inputCls} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={inputCls} />
        </Field>
      </div>
      <Field label="What's this about?">
        <select name="budget" className={inputCls} defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          {budgets.map((b) => (
            <option key={b} value={b} className="bg-ink-800">
              {b}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Message">
        <textarea name="message" required rows={4} placeholder="Tell me what you're building…" className={`${inputCls} resize-none`} />
      </Field>

      <button
        type="submit"
        className="w-full rounded-xl bg-orange py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-orange-600"
      >
        {sent ? 'Opening your mail app…' : 'Send Message'}
      </button>
      <p className="text-center text-xs text-mute">
        Prefer direct?{' '}
        <a href={`mailto:${contact.email}`} className="text-orange hover:underline">
          {contact.email}
        </a>
      </p>
    </form>
  );
}

const inputCls =
  'w-full rounded-xl border border-hairline bg-ink-800 px-4 py-3 text-sm text-bone placeholder:text-mute-dark focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/40';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-mute">{label}</span>
      {children}
    </label>
  );
}
