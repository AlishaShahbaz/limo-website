'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { places } from '@/lib/places';
import { rateCard } from '@/lib/rate-card';
import { writeDraft } from '@/lib/booking-state';
import Link from 'next/link';

/* The hero from the approved design: full-bleed photograph, centred copy,
   and the booking dock sitting on top of it.

   Two things from the design are deliberately not here. The trust row had
   "★★★★★ 5.0 — Google Reviews", and there are no reviews yet; publishing a
   rating you have not earned is a fake review claim. In its place are three
   things that are true today. */

/* The third tab narrows the pickup list to airports rather than just
   relabelling the same form, so it does something a visitor can see. */
const TABS = ['One way', 'By the hour', 'Airport'];


const inputCls =
  'w-full bg-transparent border-0 p-0 text-xs text-ivory placeholder:text-ivory-muted outline-none [&>option]:bg-obsidian-card [&>option]:text-ivory';

function Cell({ id, label, children }) {
  return (
    <div className="min-h-[62px] bg-[#171b23] px-3.5 py-3 focus-within:outline focus-within:outline-1 focus-within:outline-champagne/70">
      <label htmlFor={id} className="block mb-1.5 text-[8px] font-bold uppercase tracking-[0.14em] text-[#7f868f]">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function Hero() {
  const router = useRouter();
  const [tab, setTab] = useState('One way');
  const [error, setError] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const hourly = tab === 'By the hour';
  const fromList = tab === 'Airport' ? places.filter((pl) => pl.airport) : places;

  /* Hands the trip to the booking flow rather than answering here, so the
     visitor sees a real price on the next screen instead of a notice. */
  function submit(e) {
    e.preventDefault();
    if (!from) return setError('Choose where the trip starts.');
    if (!hourly && !to) return setError('Choose where the trip ends.');
    if (!hourly && from === to) return setError('Pickup and drop-off are the same place.');
    if (!date || !time) return setError('Add the date and pickup time.');
    setError('');
    writeDraft({ hourly, fromId: from, toId: hourly ? '' : to, date, time, vehicle: '' });
    router.push('/booking/vehicles');
  }

  return (
    <section id="book" className="relative isolate overflow-hidden bg-obsidian">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-night-city.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 53%', filter: 'saturate(.92)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg,rgba(6,9,15,.52),rgba(6,9,15,.24) 42%,rgba(6,9,15,.82)),linear-gradient(90deg,rgba(5,9,16,.38),transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-14 lg:pt-32 lg:pb-20 flex flex-col items-center text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-champagne mb-5">
          Premium chauffeur service &nbsp;&bull;&nbsp; Private travel
        </p>
        <h1 className="font-display font-medium text-ivory leading-[1.07] tracking-tight text-[2.6rem] sm:text-5xl lg:text-[3.6rem] max-w-4xl">
          Luxury Black Car &amp; Chauffeur Service
        </h1>
        <p className="mt-4 max-w-2xl text-sm lg:text-base text-ivory/90 leading-relaxed">
          Airport transfers, executive journeys and private rides in five US metros
          &mdash; with one flat rate agreed before you book.
        </p>

        {/* Claims that are true today, in place of the design's star rating */}
        <ul className="mt-7 mb-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[9px] font-bold uppercase tracking-[0.12em] text-ivory/80">
          {['Licensed &amp; insured operators', 'Flight-tracked airport pickups', 'Flat rate agreed first'].map(
            (t, i) => (
              <li
                key={t}
                className={i > 0 ? 'pl-5 border-l border-white/25' : undefined}
                dangerouslySetInnerHTML={{ __html: t }}
              />
            )
          )}
        </ul>

        {/* Booking dock */}
        <form
          onSubmit={submit}
          className="w-full max-w-4xl rounded-md border border-white/[0.13] bg-[rgba(10,13,19,.93)] p-4 sm:p-5 text-left shadow-2xl backdrop-blur"
        >
          <div className="flex gap-0.5 mb-4" role="tablist" aria-label="Journey type">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`h-7 px-4 text-[9px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  tab === t ? 'bg-champagne text-obsidian font-bold' : 'bg-[#171b23] text-ivory-muted hover:text-ivory'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid gap-0.5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_.85fr_.75fr_145px]">
            <Cell id="f-from" label={tab === 'Airport' ? 'Airport' : 'Pickup location'}>
              <select id="f-from" value={from} onChange={(e) => setFrom(e.target.value)} className={inputCls}>
                <option value="">Where from?</option>
                {fromList.map((pl) => <option key={pl.id} value={pl.id}>{pl.name}</option>)}
              </select>
            </Cell>

            {hourly ? (
              <Cell id="f-hours" label="Duration">
                <span className="block text-xs text-ivory">{rateCard.vehicles.sedan.minHours} hours minimum</span>
              </Cell>
            ) : (
              <Cell id="f-to" label="Drop-off location">
                <select id="f-to" value={to} onChange={(e) => setTo(e.target.value)} className={inputCls}>
                  <option value="">Where to?</option>
                  {places.map((pl) => <option key={pl.id} value={pl.id}>{pl.name}</option>)}
                </select>
              </Cell>
            )}

            <Cell id="f-date" label="Date">
              <input id="f-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
            </Cell>
            <Cell id="f-time" label="Time">
              <input id="f-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className={inputCls} />
            </Cell>

            <button
              type="submit"
              className="flex items-center justify-center gap-1.5 min-h-[52px] lg:min-h-0 bg-champagne hover:bg-champagne-hover text-obsidian text-[9px] font-bold uppercase tracking-[0.12em] transition-colors sm:col-span-2 lg:col-span-1"
            >
              See prices <span aria-hidden="true">&rarr;</span>
            </button>
          </div>

          {error && (
            <p role="alert" className="mt-3 text-xs leading-relaxed text-ivory">
              {error}
            </p>
          )}
        </form>

        <Link
          href="/cities"
          className="mt-7 text-[10px] font-bold uppercase tracking-[0.13em] text-ivory-muted hover:text-champagne transition-colors"
        >
          See the five cities we cover &rarr;
        </Link>
      </div>
    </section>
  );
}
