'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getPlace } from '@/lib/places';
import { readDraft, writeDraft } from '@/lib/booking-state';
import TripSummary from '@/components/TripSummary';
import Icon from '@/components/Icon';

/* Step 3: who the car is for.

   Only what is needed to run the trip is asked for: a name, one way to
   reach them, and anything the chauffeur should know. No account, no
   password, no address beyond the two already chosen. */

export default function DetailsStep() {
  const router = useRouter();
  const [draft, setDraft] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const d = readDraft();
    if (!d.vehicle) { router.replace('/booking/vehicles'); return; }
    setDraft(d);
  }, [router]);

  if (!draft) return <div className="h-96" aria-hidden="true" />;

  const set = (patch) => setDraft(writeDraft(patch));
  const airport = getPlace(draft.fromId)?.airport || getPlace(draft.toId)?.airport;

  function next(e) {
    e.preventDefault();
    if (!draft.name.trim()) return setErr('Please give the passenger’s name.');
    if (!draft.contact.trim()) return setErr('Please give a phone number or email so we can send the rate.');
    setErr('');
    router.push('/booking/authorize');
  }

  const field = 'w-full bg-obsidian-card border border-obsidian-border focus:border-champagne focus:outline-none rounded-lg px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 transition-colors';
  const label = 'block text-[11px] uppercase tracking-[0.14em] text-ivory-muted mb-2';

  return (
    <form onSubmit={next} className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8 space-y-5">
          <h2 className="font-display text-xl text-ivory">Passenger</h2>
          <div>
            <label className={label} htmlFor="d-name">Name</label>
            <input id="d-name" type="text" autoComplete="name" className={field} placeholder="Who the chauffeur is meeting" value={draft.name} onChange={(e) => set({ name: e.target.value })} />
          </div>
          <div>
            <label className={label} htmlFor="d-contact">Phone or email</label>
            <input id="d-contact" type="text" autoComplete="tel" className={field} placeholder="Where we send the confirmed rate" value={draft.contact} onChange={(e) => set({ contact: e.target.value })} />
          </div>
          {airport && (
            <div>
              <label className={label} htmlFor="d-flight">
                Flight number <span className="normal-case tracking-normal text-ivory-muted">(optional)</span>
              </label>
              <input id="d-flight" type="text" className={field} placeholder="The pickup then moves with the aircraft" value={draft.flight} onChange={(e) => set({ flight: e.target.value })} />
            </div>
          )}
          <div>
            <label className={label} htmlFor="d-notes">
              Anything we should know <span className="normal-case tracking-normal text-ivory-muted">(optional)</span>
            </label>
            <textarea id="d-notes" rows={3} className={field} placeholder="Extra stops, accessibility, a name for the greeting sign" value={draft.notes} onChange={(e) => set({ notes: e.target.value })} />
          </div>
        </div>

        {err && <p role="alert" className="text-sm text-ivory bg-obsidian-elevated border border-champagne/40 rounded-xl px-4 py-3">{err}</p>}

        <p className="text-xs text-ivory-muted">No card details are taken on this site.</p>

        <button type="submit" className="w-full sm:w-auto bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors">
          Review the booking
          <Icon name="arrow_forward" />
        </button>
      </div>

      <div className="lg:col-span-5">
        <TripSummary draft={draft} />
      </div>
    </form>
  );
}
