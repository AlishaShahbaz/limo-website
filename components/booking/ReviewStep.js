'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getPlace, distanceBetween, isAirportTrip } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { readDraft, clearDraft } from '@/lib/booking-state';
import { site } from '@/lib/site';
import TripSummary from '@/components/TripSummary';
import Icon from '@/components/Icon';

/* Step 4: check it over and send it.

   There is no payment processor behind this site, so this step takes no card
   and shows no confirmation number. What it does instead is real: it builds
   the whole request as text and hands it to the visitor's own mail app, with
   the phone number beside it. That works today, with no backend, and nothing
   on screen claims a booking is confirmed when it is not.

   WHEN A BACKEND EXISTS: post `payload` from handleSend and replace the
   notice below with the real confirmation. */

export default function ReviewStep() {
  const router = useRouter();
  const [draft, setDraft] = useState(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const d = readDraft();
    if (!d.name || !d.contact) { router.replace('/booking/details'); return; }
    setDraft(d);
  }, [router]);

  if (!draft) return <div className="h-96" aria-hidden="true" />;

  const from = getPlace(draft.fromId);
  const to = draft.hourly ? null : getPlace(draft.toId);
  const d = draft.hourly ? null : distanceBetween(draft.fromId, draft.toId);
  const q = quote({
    vehicle: draft.vehicle,
    miles: d?.miles ?? null,
    hours: draft.hours,
    hourly: draft.hourly,
    airport: draft.hourly ? Boolean(from?.airport) : isAirportTrip(draft.fromId, draft.toId),
    meetAndGreet: draft.meetAndGreet,
    childSeats: draft.childSeats,
  });

  const payload = [
    `Booking request`,
    ``,
    `Passenger: ${draft.name}`,
    `Contact: ${draft.contact}`,
    ``,
    `Pickup: ${from?.name ?? ''}`,
    draft.hourly ? `Duration: ${draft.hours} hours, as directed` : `Drop-off: ${to?.name ?? ''}`,
    `When: ${draft.date} at ${draft.time}`,
    d ? `Distance: ${d.miles} miles${d.estimated ? ' (estimated)' : ''}` : null,
    `Vehicle: ${q?.name ?? draft.vehicle}`,
    `Passengers: ${draft.passengers}, bags: ${draft.bags}`,
    draft.flight ? `Flight: ${draft.flight}` : null,
    draft.meetAndGreet ? `Meet and greet: yes` : null,
    draft.childSeats > 0 ? `Child seats: ${draft.childSeats}` : null,
    draft.notes ? `Notes: ${draft.notes}` : null,
    ``,
    `Quoted total: ${rateCard.currency}${q?.total.toFixed(2)}`,
    ...(q?.lines ?? []).filter((l) => !l.note).map((l) => `  ${l.label}: ${rateCard.currency}${l.amount.toFixed(2)}`),
  ].filter(Boolean).join('\n');

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Booking request — ${from?.name ?? ''} ${draft.date}`)}&body=${encodeURIComponent(payload)}`;

  function handleSend() {
    setSent(true);
    window.location.href = mailto;
  }

  const Row = ({ k, v }) => (
    <div className="flex justify-between gap-6 py-2.5 border-b border-obsidian-border last:border-0">
      <dt className="text-sm text-ivory-muted shrink-0">{k}</dt>
      <dd className="text-sm text-ivory text-right">{v}</dd>
    </div>
  );

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
          <h2 className="font-display text-xl text-ivory mb-4">Everything we have</h2>
          <dl>
            <Row k="Passenger" v={draft.name} />
            <Row k="Contact" v={draft.contact} />
            <Row k="Pickup" v={from?.name} />
            {draft.hourly
              ? <Row k="Duration" v={`${draft.hours} hours, as directed`} />
              : <Row k="Drop-off" v={to?.name} />}
            <Row k="When" v={`${draft.date} at ${draft.time}`} />
            <Row k="Vehicle" v={q?.name} />
            <Row k="Party" v={`${draft.passengers} passengers, ${draft.bags} bags`} />
            {draft.flight && <Row k="Flight" v={draft.flight} />}
            {draft.meetAndGreet && <Row k="Meet and greet" v="Yes" />}
            {draft.childSeats > 0 && <Row k="Child seats" v={draft.childSeats} />}
            {draft.notes && <Row k="Notes" v={draft.notes} />}
          </dl>
        </div>

        {sent ? (
          <div role="status" className="bg-obsidian-elevated border border-champagne/40 rounded-2xl p-6">
            <p className="font-display text-lg text-ivory mb-2">Your mail app should be opening</p>
            <p className="text-sm text-ivory-muted leading-relaxed">
              If it did not, call{' '}
              <a href={site.phoneHref} className="text-champagne font-semibold tabular-nums">{site.phone}</a>{' '}
              or email{' '}
              <a href={`mailto:${site.email}`} className="text-champagne font-semibold">{site.email}</a>.
              We confirm the rate in writing before anything is booked.
            </p>
            <button
              type="button"
              onClick={() => { clearDraft(); router.push('/'); }}
              className="mt-4 text-sm text-ivory-muted hover:text-champagne underline underline-offset-4"
            >
              Start a new booking
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={handleSend}
              className="w-full sm:w-auto bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
            >
              Send this request
              <Icon name="arrow_forward" />
            </button>
            <p className="text-xs text-ivory-muted leading-relaxed">
              This opens your own mail app with the trip filled in. Online booking and payment are not switched on yet,
              so we reply with the rate in writing and take it from there. Prefer to talk? Call{' '}
              <a href={site.phoneHref} className="text-champagne tabular-nums">{site.phone}</a>.
            </p>
          </>
        )}
      </div>

      <div className="lg:col-span-5">
        <TripSummary draft={draft} />
      </div>
    </div>
  );
}
