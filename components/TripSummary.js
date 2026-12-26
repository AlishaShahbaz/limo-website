'use client';

import { getPlace, distanceBetween, isAirportTrip } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';

/* The rail that sits beside every booking step.

   It shows the fare broken down line by line from the moment a vehicle is
   chosen, rather than holding the detail back until a final screen. The
   whole pitch of this site is one figure agreed before the trip, so hiding
   how that figure is built would work against it. */

export default function TripSummary({ draft }) {
  const from = getPlace(draft.fromId);
  const to = draft.hourly ? null : getPlace(draft.toId);
  const d = !draft.hourly && draft.fromId && draft.toId ? distanceBetween(draft.fromId, draft.toId) : null;
  const q = draft.vehicle
    ? quote({
        vehicle: draft.vehicle,
        miles: d?.miles ?? null,
        hours: draft.hours,
        hourly: draft.hourly,
        airport: draft.hourly ? Boolean(from?.airport) : isAirportTrip(draft.fromId, draft.toId),
        meetAndGreet: draft.meetAndGreet,
        childSeats: draft.childSeats,
      })
    : null;

  return (
    <aside className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:sticky lg:top-24">
      <h2 className="font-display text-lg text-ivory">Your trip</h2>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-champagne">Pickup</dt>
          <dd className="text-ivory mt-0.5">{from ? from.name : 'Not chosen yet'}</dd>
        </div>
        {draft.hourly ? (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-champagne">Duration</dt>
            <dd className="text-ivory mt-0.5">{draft.hours} hours, as directed</dd>
          </div>
        ) : (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-champagne">Drop-off</dt>
            <dd className="text-ivory mt-0.5">{to ? to.name : 'Not chosen yet'}</dd>
          </div>
        )}
        {(draft.date || draft.time) && (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-champagne">When</dt>
            <dd className="text-ivory mt-0.5 tabular-nums">{[draft.date, draft.time].filter(Boolean).join(' at ')}</dd>
          </div>
        )}
        {d && (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-champagne">Distance</dt>
            <dd className="text-ivory mt-0.5 tabular-nums">
              {d.miles} miles{' '}
              {d.estimated && <span className="text-ivory-muted">(estimated)</span>}
            </dd>
          </div>
        )}
      </dl>

      {/* A coach comes back as { quoteOnly: true } with no lines and no
          total, so the test is for the lines themselves rather than for
          the absence of the other two flags. */}
      {q?.quoteOnly && (
        <div className="mt-5 pt-5 border-t border-obsidian-border">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-ivory">Price</span>
            <span className="font-display text-xl text-champagne">On request</span>
          </div>
          <p className="text-xs text-ivory-muted leading-relaxed mt-3">
            Coach hire is quoted by hand. Send the trip over and we come back with a firm
            price, usually the same day. No card is taken before you have it.
          </p>
        </div>
      )}

      {q && !q.quoteOnly && !q.unavailable && !q.needsDistance && Array.isArray(q.lines) && (
        <div className="mt-5 pt-5 border-t border-obsidian-border">
          <ul className="space-y-2 text-sm">
            {q.lines.filter((l) => !l.note).map((l) => (
              <li key={l.key} className="flex justify-between gap-4">
                <span className="text-ivory-muted">{l.label}</span>
                <span className="text-ivory tabular-nums shrink-0">
                  {rateCard.currency}{l.amount.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-obsidian-border flex items-baseline justify-between gap-4">
            <span className="text-ivory">Total</span>
            <span className="font-display text-2xl text-champagne tabular-nums">
              {rateCard.currency}{q.total.toFixed(2)}
            </span>
          </div>
          <p className="text-xs text-ivory-muted leading-relaxed mt-3">
            {q.hourly
              ? 'Gratuity is inside the hourly rate. Tolls and parking are billed only if the day incurs them.'
              : 'Tolls, airport fees and gratuity are in this figure. Nothing is added afterwards.'}
            {d?.estimated && ' The distance is an estimate, so the final figure is confirmed when we come back to you.'}
          </p>
        </div>
      )}
    </aside>
  );
}
