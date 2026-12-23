'use client';

import { useState } from 'react';
import { rateCard } from '@/lib/rate-card';
import Rate from '@/components/Rate';
import Icon from '@/components/Icon';
import { site } from '@/lib/site';

/* The booking page's working enquiry form.

   What this replaces: the page was a checkout mockup. Every field carried a
   React `value` with no handler, which makes an input read-only, so a visitor
   could not type their own name, number or flight. It was pre-filled with a
   fictional passenger, and step 03 asked for a card number, expiry and CVV
   behind a padlock. There is no payment processor behind this site, so that
   form would have collected real card details and done nothing with them -
   the one thing a page must never do. It also held a hidden confirmation
   reading "Reservation Confirmed #AUR-4821" with a tracking link.

   What it does now: collects the trip honestly, and says plainly that the
   rate comes back by phone or email. When booking and payment are switched
   on, this is the component to replace. */

const VEHICLES = Object.entries(rateCard.vehicles);

export default function BookingForm() {
  const [veh, setVeh] = useState('sedan');
  const [meet, setMeet] = useState(false);
  const [seat, setSeat] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');

  const v = rateCard.vehicles[veh];

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const need = ['name', 'contact', 'pickup', 'dropoff'];
    if (need.some((k) => !String(f.get(k) || '').trim())) {
      setErr('Please fill in your name, how to reach you, and where the trip starts and ends.');
      return;
    }
    setErr('');
    setSent(true);
  }

  const field =
    'w-full bg-obsidian-card border border-obsidian-border focus:border-champagne focus:outline-none rounded-lg px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 transition-colors';
  const label = 'block text-[11px] uppercase tracking-[0.14em] text-ivory-muted mb-2';

  return (
    <form onSubmit={submit} className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
          <h2 className="font-display text-xl text-ivory mb-6">01 &middot; Who the car is for</h2>
          <div className="space-y-5">
            <div>
              <label className={label} htmlFor="b-name">Passenger name</label>
              <input id="b-name" name="name" type="text" autoComplete="name" className={field} placeholder="Full name" />
            </div>
            <div>
              <label className={label} htmlFor="b-contact">Phone or email</label>
              <input id="b-contact" name="contact" type="text" autoComplete="tel" className={field} placeholder="Where we send the rate" />
            </div>
          </div>
        </section>

        <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
          <h2 className="font-display text-xl text-ivory mb-6">02 &middot; The trip</h2>
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={label} htmlFor="b-pickup">Pickup</label>
                <input id="b-pickup" name="pickup" type="text" className={field} placeholder="Airport, hotel or address" />
              </div>
              <div>
                <label className={label} htmlFor="b-dropoff">Drop-off</label>
                <input id="b-dropoff" name="dropoff" type="text" className={field} placeholder="Where the trip ends" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={label} htmlFor="b-date">Date</label>
                <input id="b-date" name="date" type="date" className={field} />
              </div>
              <div>
                <label className={label} htmlFor="b-time">Pickup time</label>
                <input id="b-time" name="time" type="time" className={field} />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={label} htmlFor="b-flight">Flight or tail number <span className="normal-case tracking-normal text-ivory-muted">(optional)</span></label>
                <input id="b-flight" name="flight" type="text" className={field} placeholder="So we can track the arrival" />
              </div>
              <div>
                <label className={label} htmlFor="b-pax">Passengers</label>
                <input id="b-pax" name="pax" type="number" min="1" max="16" defaultValue="" className={field} placeholder="How many travelling" />
              </div>
            </div>
            <div>
              <label className={label} htmlFor="b-notes">Anything we should know <span className="normal-case tracking-normal text-ivory-muted">(optional)</span></label>
              <textarea id="b-notes" name="notes" rows={3} className={field} placeholder="Extra stops, luggage, accessibility, a name for the greeting sign" />
            </div>
          </div>
        </section>
      </div>

      <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-7">
          <span className="text-[11px] uppercase tracking-[0.14em] text-champagne">Vehicle</span>
          <div className="grid grid-cols-2 gap-2 mt-3 mb-5">
            {VEHICLES.map(([key, x]) => (
              <button
                key={key}
                type="button"
                onClick={() => setVeh(key)}
                aria-pressed={veh === key}
                className={`text-left rounded-lg border px-3 py-2.5 text-xs transition-colors ${
                  veh === key
                    ? 'border-champagne bg-champagne/10 text-ivory'
                    : 'border-obsidian-border text-ivory-muted hover:border-champagne/50'
                }`}
              >
                <span className="block font-semibold text-ivory">{x.name}</span>
                <span className="block mt-0.5">Up to {x.pax} &middot; {x.bags} bags</span>
              </button>
            ))}
          </div>
          <input type="hidden" name="vehicle" value={v.name} />

          <div className="space-y-2.5 border-t border-obsidian-border pt-5">
            <label className="flex items-center justify-between gap-3 text-sm text-ivory cursor-pointer">
              <span className="flex items-center gap-2.5">
                <input type="checkbox" name="meet" checked={meet} onChange={(e) => setMeet(e.target.checked)} className="accent-champagne w-4 h-4" />
                <span>Inside terminal meet &amp; greet</span>
              </span>
              <span className="text-xs text-ivory-muted"><Rate extra="meetAndGreet" fallback="On quote" /></span>
            </label>
            <label className="flex items-center justify-between gap-3 text-sm text-ivory cursor-pointer">
              <span className="flex items-center gap-2.5">
                <input type="checkbox" name="childSeat" checked={seat} onChange={(e) => setSeat(e.target.checked)} className="accent-champagne w-4 h-4" />
                <span>Child safety seat</span>
              </span>
              <span className="text-xs text-ivory-muted"><Rate extra="childSeat" fallback="On quote" /></span>
            </label>
          </div>

          <div className="border-t border-obsidian-border mt-5 pt-5 flex items-baseline justify-between">
            <span className="text-sm text-ivory-muted">Your rate</span>
            <span className="font-display text-lg text-champagne">
              <Rate total={[veh, ...(meet ? ['meetAndGreet'] : []), ...(seat ? ['childSeat'] : [])]} fallback="Quoted before you book" />
            </span>
          </div>
          <p className="text-xs text-ivory-muted leading-relaxed mt-2">
            One figure, with tolls, airport fees and gratuity in it. Nothing is added afterwards.
          </p>
        </div>

        {err ? (
          <p role="alert" className="text-sm text-ivory bg-obsidian-elevated border border-champagne/40 rounded-xl px-4 py-3">{err}</p>
        ) : null}

        {sent ? (
          <div role="status" className="bg-obsidian-elevated border border-champagne/40 rounded-2xl p-6">
            <p className="font-display text-lg text-ivory mb-2">Thanks &mdash; now send it to us</p>
            <p className="text-sm text-ivory-muted leading-relaxed">
              Online booking isn&rsquo;t switched on yet, so this form can&rsquo;t submit your trip
              on its own. Call{' '}
              <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="text-champagne font-semibold">{site.phone}</a>{' '}
              or email{' '}
              <a href={`mailto:${site.email}`} className="text-champagne font-semibold">{site.email}</a>{' '}
              with these details and we&rsquo;ll send the rate in writing.
            </p>
          </div>
        ) : (
          <button
            type="submit"
            className="w-full bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-6 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
          >
            Request this rate
            <Icon name="arrow_forward" />
          </button>
        )}

        <p className="text-xs text-ivory-muted text-center leading-relaxed">
          No card details are taken on this site.
        </p>
      </aside>
    </form>
  );
}
