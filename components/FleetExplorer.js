'use client';

import { useState } from 'react';
import { rateCard } from '@/lib/rate-card';
import Img from '@/components/Img';

/* The homepage fleet switcher.

   It said "Select a vehicle class to inspect specs" above four buttons that
   carried a data-car attribute and no handler, so clicking did nothing. It
   also named a Mercedes-Benz S-Class and a BMW 7 Series in two places. Those
   are specific cars, and naming them commits an operator to supplying one.

   Classes, seats and bags come from lib/rate-card.js, so this panel and the
   prices elsewhere can never drift apart.

   Every class has its own photograph, each showing that vehicle whole with
   room around it, because the panel is a wide 16:7 band. A class without one
   falls back to a designed panel rather than borrowing another vehicle's
   picture: add the file as public/images/fleet-<key>.webp and list the key in
   HAS_PHOTO. */

const HAS_PHOTO = new Set([
  'sedan', 'suv', 'sprinter', 'stretch9', 'stretch16', 'minicoach', 'motorcoach',
]);

const BLURB = {
  sedan: 'Rear seating for three with luggage room to match, and the quietest ride in the fleet. The default for airport runs and evening travel.',
  suv: 'Higher seating and a larger boot. Suits families, winter weather and anyone travelling with more than cabin bags.',
  sprinter: 'A cabin you can hold a conversation in, with standing room and space for a group and its luggage in one vehicle rather than three.',
  stretch9: 'The classic stretch, for occasions where the arrival is part of the event. Hourly booking, five hours minimum.',
  stretch16: 'The same idea with room for a whole wedding party or a full table of guests. Hourly booking, five hours minimum.',
  minicoach: 'Coach seating with a luggage bay, for a conference shuttle or a wedding bringing guests in from one hotel.',
  motorcoach: 'Long-distance seating with a luggage hold and an onboard washroom, for a group moving between cities in one go.',
};

const PHOTO = {
  sedan:      '/images/fleet-premium-sedan.webp',
  suv:        '/images/fleet-premium-suv.webp',
  sprinter:   '/images/fleet-executive-sprinter.webp',
  stretch9:   '/images/fleet-stretch-limo-9.webp',
  stretch16:  '/images/fleet-stretch-limo-16.webp',
  minicoach:  '/images/fleet-mini-coach.webp',
  motorcoach: '/images/fleet-motor-coach.webp',
};

export default function FleetExplorer() {
  const [key, setKey] = useState('sedan');
  const v = rateCard.vehicles[key];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 flex flex-col gap-2" role="tablist" aria-label="Vehicle class">
        {Object.entries(rateCard.vehicles).map(([k, x]) => {
          const on = k === key;
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setKey(k)}
              className={`w-full text-left flex items-center justify-between gap-4 rounded-xl border px-5 py-4 transition-colors ${
                on
                  ? 'border-champagne bg-champagne/15'
                  : 'border-pearl-border hover:border-champagne/50'
              }`}
            >
              <span>
                <span className={`block font-display text-lg ${on ? 'text-charcoal' : 'text-charcoal-muted'}`}>
                  {x.name}
                </span>
                <span className="block text-xs text-charcoal-muted mt-0.5">
                  Up to {x.pax} passengers &middot; {x.bags} bags
                </span>
              </span>
              <span
                className={`text-[10px] uppercase tracking-widest shrink-0 ${
                  on ? 'text-charcoal' : 'text-champagne-ink'
                }`}
              >
                {on ? 'Showing' : 'View'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <Img
          src={HAS_PHOTO.has(key) ? PHOTO[key] : undefined}
          alt={`${v.name}, exterior`}
          ratio="aspect-[16/7]"
          className="rounded-2xl"
        />
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 lg:p-7 mt-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-champagne-ink">
                Vehicle class
              </span>
              <h3 className="font-display text-2xl text-charcoal mt-1">{v.name}</h3>
            </div>
            <a
              href="#book"
              className="bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-5 py-2.5 rounded-lg transition-colors"
            >
              Get a rate
            </a>
          </div>
          <p className="text-sm text-charcoal-muted leading-relaxed mt-4">{BLURB[key]}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 pt-5 border-t border-pearl-border text-xs text-charcoal-muted">
            <span>Up to {v.pax} passengers</span>
            <span>{v.bags} bags</span>
            <span>
              {v.quoteOnly
                ? 'Quoted by hand, usually the same day'
                : v.minHours && !v.minimum
                  ? `Hourly booking, ${v.minHours} hours minimum`
                  : 'One flat rate, agreed first'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
