'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { placesByCity, getPlace } from '@/lib/places';
import { readDraft, writeDraft } from '@/lib/booking-state';
import TripSummary from '@/components/TripSummary';
import Icon from '@/components/Icon';

const CITY_LABEL = {
  philadelphia: 'Philadelphia', nashville: 'Nashville', tampa: 'Tampa',
  charlotte: 'Charlotte', austin: 'Austin',
};

/* Step 1: where the trip starts and ends.

   Pickup and drop-off are chosen from the places this site actually covers
   rather than typed freely. Free text needs an address lookup service to
   become a distance, and without one every typed address would come back as
   "we will confirm" - worse than a list that always produces a real figure.
   The list comes from lib/places.js; adding address lookup later only
   widens it. */

export default function TripStep() {
  const router = useRouter();
  const [draft, setDraft] = useState(null);
  const [err, setErr] = useState('');
  const grouped = placesByCity();

  useEffect(() => { setDraft(readDraft()); }, []);
  if (!draft) return <div className="h-96" aria-hidden="true" />;

  const set = (patch) => setDraft(writeDraft(patch));

  function next(e) {
    e.preventDefault();
    if (!draft.fromId) return setErr('Choose where the trip starts.');
    if (!draft.hourly && !draft.toId) return setErr('Choose where the trip ends.');
    if (!draft.hourly && draft.fromId === draft.toId) return setErr('Pickup and drop-off are the same place.');
    if (!draft.date) return setErr('Choose the date.');
    if (!draft.time) return setErr('Choose the pickup time.');
    setErr('');
    router.push('/booking/vehicles');
  }

  const field = 'w-full bg-obsidian-card border border-obsidian-border focus:border-champagne focus:outline-none rounded-lg px-4 py-3 text-sm text-ivory transition-colors';
  const label = 'block text-[11px] uppercase tracking-[0.14em] text-ivory-muted mb-2';

  const options = Object.entries(grouped).map(([city, list]) => (
    <optgroup key={city} label={CITY_LABEL[city] || city}>
      {list.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
    </optgroup>
  ));

  return (
    <form onSubmit={next} className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
          <div className="inline-flex rounded-lg border border-obsidian-border overflow-hidden mb-6">
            {[['One way', false], ['By the hour', true]].map(([t, v]) => (
              <button
                key={t}
                type="button"
                aria-pressed={draft.hourly === v}
                onClick={() => set({ hourly: v })}
                className={`px-5 py-2.5 text-sm font-semibold transition-colors ${
                  draft.hourly === v ? 'bg-champagne text-obsidian' : 'text-ivory-muted hover:text-ivory'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            <div>
              <label className={label} htmlFor="t-from">Pickup</label>
              <select id="t-from" className={field} value={draft.fromId} onChange={(e) => set({ fromId: e.target.value })}>
                <option value="">Choose a pickup point</option>
                {options}
              </select>
            </div>

            {draft.hourly ? (
              <div>
                <label className={label} htmlFor="t-hours">How many hours</label>
                <select id="t-hours" className={field} value={draft.hours} onChange={(e) => set({ hours: Number(e.target.value) })}>
                  {[4, 5, 6, 7, 8, 9, 10, 12].map((h) => <option key={h} value={h}>{h} hours</option>)}
                </select>
                <p className="text-xs text-ivory-muted mt-2">Four hours is the shortest booking, five for a stretch limousine.</p>
              </div>
            ) : (
              <div>
                <label className={label} htmlFor="t-to">Drop-off</label>
                <select id="t-to" className={field} value={draft.toId} onChange={(e) => set({ toId: e.target.value })}>
                  <option value="">Choose a destination</option>
                  {options}
                </select>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={label} htmlFor="t-date">Date</label>
                <input id="t-date" type="date" className={field} value={draft.date} onChange={(e) => set({ date: e.target.value })} />
              </div>
              <div>
                <label className={label} htmlFor="t-time">Pickup time</label>
                <input id="t-time" type="time" className={field} value={draft.time} onChange={(e) => set({ time: e.target.value })} />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={label} htmlFor="t-pax">Passengers</label>
                <input id="t-pax" type="number" min="1" max="16" className={field} value={draft.passengers} onChange={(e) => set({ passengers: Number(e.target.value) })} />
              </div>
              <div>
                <label className={label} htmlFor="t-bags">Bags</label>
                <input id="t-bags" type="number" min="0" max="20" className={field} value={draft.bags} onChange={(e) => set({ bags: Number(e.target.value) })} />
              </div>
            </div>

            {(getPlace(draft.fromId)?.airport || getPlace(draft.toId)?.airport) && (
              <div>
                <label className={label} htmlFor="t-flight">
                  Flight number <span className="normal-case tracking-normal text-ivory-muted">(optional)</span>
                </label>
                <input id="t-flight" type="text" className={field} placeholder="So the pickup moves with the aircraft" value={draft.flight} onChange={(e) => set({ flight: e.target.value })} />
              </div>
            )}
          </div>
        </div>

        {err && <p role="alert" className="text-sm text-ivory bg-obsidian-elevated border border-champagne/40 rounded-xl px-4 py-3">{err}</p>}

        <button type="submit" className="w-full sm:w-auto bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors">
          See vehicles and prices
          <Icon name="arrow_forward" />
        </button>
      </div>

      <div className="lg:col-span-5">
        <TripSummary draft={draft} />
      </div>
    </form>
  );
}
