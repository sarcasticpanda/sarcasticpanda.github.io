'use client';

import { useState, useEffect } from 'react';
import { contact } from '@/lib/content';
import { ContactForm } from './ContactForm';
import { ArrowUpRight, CalendarIcon, ClockIcon } from './icons';

type Tab = 'message' | 'call';

export function ContactPanel() {
  const [tab, setTab] = useState<Tab>('message');

  return (
    <div className="rounded-2xl border border-hairline bg-ink-700/40 p-6 sm:p-8">
      {/* Segmented toggle */}
      <div className="mb-7 grid grid-cols-2 gap-1 rounded-full border border-hairline bg-ink-900/60 p-1">
        <TabButton active={tab === 'message'} onClick={() => setTab('message')}>
          Message
        </TabButton>
        <TabButton active={tab === 'call'} onClick={() => setTab('call')}>
          Schedule
        </TabButton>
      </div>

      {tab === 'message' ? <ContactForm /> : <ScheduleCard />}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full py-2 text-sm font-medium transition-colors ${
        active ? 'bg-orange text-ink' : 'text-mute hover:text-bone'
      }`}
    >
      {children}
    </button>
  );
}

const whenOptions = ['This week', 'Next week', "I'm flexible"];

function buildGoogleCalendarHref(meetingLabel: string, when: string) {
  const start = new Date();
  start.setDate(start.getDate() + 2);
  start.setHours(12, 0, 0, 0);
  const end = new Date(start);
  end.setMinutes(end.getMinutes() + 30);

  const pad = (value: number) => String(value).padStart(2, '0');
  const toDateTime = (date: Date) =>
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;

  const text = encodeURIComponent(meetingLabel);
  const details = encodeURIComponent(
    `Tentative meeting request from lunarpanda.me. Preferred timing: ${when}. Contact: ${contact.email}.`
  );
  const location = encodeURIComponent('Google Meet / Zoom');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${toDateTime(start)}/${toDateTime(end)}&details=${details}&location=${location}`;
}

function getCalLink(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'cal.com' || parsed.hostname.endsWith('.cal.com')) {
      return parsed.pathname.substring(1);
    }
  } catch (e) {
    if (url.includes('/') && !url.startsWith('http')) {
      return url;
    }
  }
  return null;
}

function ScheduleCard() {
  const [when, setWhen] = useState<string>(whenOptions[0]);
  const addToCalendarHref = buildGoogleCalendarHref('Meeting with Saubhagya Kashyap', when);

  const calLink = getCalLink(contact.scheduleUrl);

  useEffect(() => {
    if (!calLink) return;

    // Load Cal.com embed script
    (function (C: any, A: string, L: string) {
      let p = function (a: any, ar: any) { a.q.push(ar); };
      let d = C.document;
      C.Cal = C.Cal || function () {
        let cal = C.Cal;
        let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api: any = function () { p(api, arguments); };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window as any, "https://app.cal.com/embed/embed.js", "init");

    const win = window as any;
    win.Cal?.("init", "booking", { origin: "https://cal.com" });
    win.Cal?.("ui", {
      styles: { branding: { brandColor: "#F0642B" } },
      hideEventTypeDetails: false,
    });
  }, [calLink]);

  const mailtoHref = (() => {
    const subject = encodeURIComponent('30-min Zoom meeting');
    const body = encodeURIComponent(
      `Hi Saubhagya,\n\nI'd like to book a 30-minute Zoom meeting.\n\nPreferred timing: ${when}\nMy timezone: \nWhat I'd like to discuss: \n\nThanks!`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  })();

  return (
    <div>
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange">
          <CalendarIcon className="h-6 w-6" />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold text-bone">30-min Zoom meeting</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mute">
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5" /> 30 minutes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="h-3.5 w-3.5" /> Zoom
            </span>
            <span>· {contact.timezone}</span>
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-2.5 text-sm text-mute-light">
        {['Walk through a role, project or collaboration', 'No pitch — just a straight conversation', "I'll confirm a slot within a day"].map(
          (line) => (
            <li key={line} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange/70" />
              {line}
            </li>
          )
        )}
      </ul>

      <div className="mt-7">
        <span className="mb-2 block text-xs uppercase tracking-wider text-mute">When works for you?</span>
        <div className="flex flex-wrap gap-2">
          {whenOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setWhen(opt)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                when === opt
                  ? 'border-orange bg-orange/10 text-bone'
                  : 'border-hairline text-mute hover:border-orange/50 hover:text-bone'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {calLink ? (
          <button
            type="button"
            data-cal-link={calLink}
            data-cal-namespace="booking"
            data-cal-config='{"layout":"month_view"}'
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-orange-600"
          >
            Pick a slot
            <ArrowUpRight className="h-4 w-4" />
          </button>
        ) : contact.scheduleUrl ? (
          <a
            href={contact.scheduleUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-orange-600"
          >
            Pick a slot
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : (
          <a
            href={mailtoHref}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-orange-600"
          >
            Request Zoom
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
        <a
          href={addToCalendarHref}
          target="_blank"
          rel="noreferrer noopener"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-ink-900/40 py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-bone transition-colors hover:border-orange/60 hover:bg-ink-900/75"
        >
          Add to Calendar
          <CalendarIcon className="h-4 w-4" />
        </a>
      </div>
      <p className="mt-3 text-center text-xs text-mute">
        Calendar link opens a tentative hold; I&apos;ll confirm the exact slot by email.
      </p>
    </div>
  );
}
