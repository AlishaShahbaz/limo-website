'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { quoteAll } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { distanceBetween, isAirportTrip, getPlace } from '@/lib/places';
import { readDraft, writeDraft } from '@/lib/booking-state';
import TripSummary from '@/components/TripSummary';
import Img from '@/components/Img';
import Icon from '@/components/Icon';

const PHOTO = {
  sedan:      '/images/fleet-premium-sedan.webp',
  suv:        '/images/fleet-premium-suv.webp',
  sprinter:   '/images/fleet-executive-sprinter.webp',
  stretch9:   '/images/fleet-stretch-limo-9.webp',
  stretch16:  '/images/fleet-stretch-limo-16.webp',
  minicoach:  '/images/fleet-mini-coach.webp',
  motorcoach: '/images/fleet-motor-coach.webp',
};

/* Step 2: the vehicle, and what the trip costs in each one.

   A class that cannot take the trip is shown and explained rather than
   hidden - a stretch limousine is an hourly booking, and a visitor who
   wanted one should be told why it is not selectable instead of wondering
   where it went. */

export default function VehicleStep() {
  const router = useRouter();
  const [draft, setDraft] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const d = readDraft();
    if (!d.fromId || (!d.hourly && !d.toId)) { router.replace('/booking'); return; }
    setDraft(d);
  }, [router]);

  if (!draft) return <div className="h-96" aria-hidden="true" />;

  const set = (patch) => setDraft(writeDraft(patch));
  const d = draft.hourly ? null : distanceBetween(draft.fromId, draft.toId);
  const quotes = quoteAll({
    miles: d?.miles ?? null,
    hours: draft.hours,
    hourly: draft.hourly,
    airport: draft.hourly ? Boolean(getPlace(draft.fromId)?.airport) : isAirportTrip(draft.fromId, draft.toId),
    meetAndGreet: draft.meetAndGreet,
    childSeats: draft.childSeats,
  });

  function next(e) {
    e.preventDefault();
    if (!draft.vehicle) return setErr('Choose a vehicle to continue.');
    setErr('');
    router.push('/booking/details');
  }

  return (
    <form onSubmit={next} className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-4">
        {quotes.map((q) => {
          const chosen = draft.vehicle === q.vehicle;
          const off = Boolean(q.unavailable);
          const onRequest = Boolean(q.quoteOnly);
          return (
            <button
              key={q.vehicle}
              type="button"
              disabled={off}
              aria-pressed={chosen}
              onClick={() => !off && set({ vehicle: q.vehicle })}
              className={`w-full text-left bg-obsidian-elevated border rounded-2xl overflow-hidden transition-colors ${
                off
                  ? 'border-obsidian-border opacity-60 cursor-not-allowed'
                  : chosen
                    ? 'border-champagne'
                    : 'border-obsidian-border hover:border-champagne/50'
              }`}
            >
              <div className="flex flex-col sm:flex-row">
                {/* The box is 16:7 at every width, which is exactly the
                    shape of the photographs, so nothing is ever cropped.
                    It used to go aspect-auto and 14rem wide from sm up,
                    which let the flex row stretch it to the card's height
                    and object-cover then sliced the sides off - a coach or
                    a stretch limousine lost most of its length. */}
                <Img
                  src={PHOTO[q.vehicle]}
                  alt={`${q.name}, exterior`}
                  ratio="aspect-[16/7]"
                  className="sm:w-[19rem] sm:shrink-0 sm:self-center"
                />
                <div className="p-5 flex-1 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl text-ivory">{q.name ?? rateCard.vehicles[q.vehicle].name}</h2>
                    <p className="text-xs text-ivory-muted mt-1">
                      Up to {rateCard.vehicles[q.vehicle].pax} passengers · {rateCard.vehicles[q.vehicle].bags} bags
                    </p>
                    {off && (
                      <p className="text-xs text-champagne mt-2">
                        Hourly booking only, {q.minHours} hours minimum. Switch to “By the hour” on the trip step.
                      </p>
                    )}
                    {onRequest && (
                      <p className="text-xs text-champagne mt-2">
                        Coach hire is quoted by hand. Choose it and send your trip over; we come back with a
                        firm price, usually the same day.
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    {off ? (
                      <span className="text-sm text-ivory-muted">—</span>
                    ) : onRequest ? (
                      <>
                        <span className="font-display text-xl text-champagne block">On request</span>
                        <span className="text-[11px] uppercase tracking-widest text-ivory-muted">
                          {chosen ? 'Selected' : 'No card taken'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-display text-2xl text-champagne tabular-nums block">
                          {rateCard.currency}{q.total.toFixed(2)}
                        </span>
                        <span className="text-[11px] uppercase tracking-widest text-ivory-muted">
                          {chosen ? 'Selected' : 'Total'}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6">
          <h2 className="font-display text-lg text-ivory mb-4">Add to the trip</h2>
          <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
            <span className="flex items-center gap-3 text-sm text-ivory">
              <input type="checkbox" className="accent-champagne w-4 h-4" checked={draft.meetAndGreet} onChange={(e) => set({ meetAndGreet: e.target.checked })} />
              <span>Meet and greet inside the terminal</span>
            </span>
            <span className="text-sm text-ivory-muted tabular-nums shrink-0">+{rateCard.currency}{rateCard.extras.meetAndGreet}</span>
          </label>
          <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
            <span className="flex items-center gap-3 text-sm text-ivory">
              <span>Child seats</span>
            </span>
            <span className="flex items-center gap-3">
              <span className="text-sm text-ivory-muted tabular-nums">+{rateCard.currency}{rateCard.extras.childSeat} each</span>
              <input type="number" min="0" max="4" aria-label="Number of child seats" className="w-16 bg-obsidian-card border border-obsidian-border rounded-lg px-2 py-1.5 text-sm text-ivory text-center" value={draft.childSeats} onChange={(e) => set({ childSeats: Math.max(0, Number(e.target.value)) })} />
            </span>
          </label>
        </div>

        {err && <p role="alert" className="text-sm text-ivory bg-obsidian-elevated border border-champagne/40 rounded-xl px-4 py-3">{err}</p>}

        <button type="submit" className="w-full sm:w-auto bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors">
          Continue to your details
          <Icon name="arrow_forward" />
        </button>
      </div>

      <div className="lg:col-span-5">
        <TripSummary draft={draft} />
      </div>
    </form>
  );
}
