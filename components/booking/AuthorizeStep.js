'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getPlace } from '@/lib/places';
import { rateCard } from '@/lib/rate-card';
import { readDraft, writeDraft, clearDraft, isPriceable } from '@/lib/booking-state';
import { quoteFor, mailtoFor } from '@/lib/booking-request';
import { site } from '@/lib/site';
import TripSummary from '@/components/TripSummary';
import SignaturePad from '@/components/booking/SignaturePad';
import Icon from '@/components/Icon';

/* Step 4: the visitor checks the trip and authorizes the total.

   Everything on this page is real. The boxes record consent, the signature
   is drawn by the visitor and kept as an image in their own browser, and
   the figure they sign for is stored alongside it, so if the trip is edited
   afterwards the signed amount and the new amount can be compared rather
   than one silently replacing the other.

   No card details are asked for here, and none are asked for anywhere on
   the client. That is the next step's job, and it hands it to Stripe. */

const TERMS = [
  {
    key: 'authCardholder',
    text: 'I confirm I am the cardholder, or have the cardholder’s permission to use this card for this reservation.',
  },
  {
    key: 'authCharge',
    text: 'I authorize one charge for the total shown. Gratuity is already inside that total and is not added again at checkout. Any later charge — extra waiting time, added stops, incidentals — is confirmed with me separately before it is taken.',
  },
  {
    key: 'authTerms',
    text: 'I have read the terms and the cancellation policy, and accept that cancellation, no-show and waiting-time charges follow them.',
  },
];

export default function AuthorizeStep() {
  const router = useRouter();
  const [draft, setDraft] = useState(null);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const d = readDraft();
    if (!d.name || !d.contact) { router.replace('/booking/details'); return; }
    /* No vehicle, or one that cannot be priced point to point: send them
       back to choose rather than rendering a total that does not exist.
       readDraft already blanks a vehicle the rate card has dropped, so
       this mostly catches a coach, which has no figure by design. */
    if (!d.vehicle || (!isPriceable(d) && !rateCard.vehicles[d.vehicle]?.quoteOnly)) {
      router.replace('/booking/vehicles');
      return;
    }
    setDraft(d);
  }, [router]);

  if (!draft) return <div className="h-96" aria-hidden="true" />;

  /* Clearing the error on any change matters: an alert that still reads
     "tick all three boxes" after all three are ticked tells the visitor the
     form is broken. */
  const set = (patch) => { setErr(''); setDraft(writeDraft(patch)); };
  const from = getPlace(draft.fromId);
  const to = draft.hourly ? null : getPlace(draft.toId);
  const q = quoteFor(draft);
  const onRequest = Boolean(q?.quoteOnly);

  function handleContinue(e) {
    e.preventDefault();
    for (const t of TERMS) {
      if (!draft[t.key]) return setErr('Tick all three boxes to authorize the total.');
    }
    if (!draft.authSignature) return setErr('Add your signature in the box.');
    if (draft.authLegalName.trim().length < 2) return setErr('Type your full legal name.');
    setErr('');
    set({ authAt: new Date().toISOString(), authTotal: q?.total ?? null });
    router.push('/booking/payment');
  }

  function handleQuoteRequest() {
    setSent(true);
    window.location.href = mailtoFor(draft, q, site.email);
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

        {/* 1. Check your trip */}
        <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="w-6 h-6 rounded-full border border-champagne text-champagne grid place-items-center text-[11px] shrink-0">1</span>
            <h2 className="font-display text-xl text-ivory">Check your trip</h2>
          </div>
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
          <a href="/booking/details" className="inline-block mt-4 text-sm text-ivory-muted hover:text-champagne underline underline-offset-4">
            Something wrong? Go back and change it
          </a>
        </section>

        {onRequest ? (
          /* A coach has no rate card figure, so there is nothing to authorize
             yet. Asking for a signature against a blank amount would be
             theatre, so this path sends the trip over for a hand-made quote. */
          sent ? (
            <section role="status" className="bg-obsidian-elevated border border-champagne/40 rounded-2xl p-6 lg:p-8">
              <p className="font-display text-lg text-ivory mb-2">Your mail app should be opening</p>
              <p className="text-sm text-ivory-muted leading-relaxed">
                If it did not, {site.phone ? 'call ' : 'email '}
                {site.phone && (
                  <>
                    <a href={site.phoneHref} className="text-champagne font-semibold tabular-nums">{site.phone}</a>
                    {' or email '}
                  </>
                )}
                <a href={`mailto:${site.email}`} className="text-champagne font-semibold">{site.email}</a>.
              </p>
              <button type="button" onClick={() => { clearDraft(); router.push('/'); }} className="mt-4 text-sm text-ivory-muted hover:text-champagne underline underline-offset-4">
                Start a new booking
              </button>
            </section>
          ) : (
            <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
              <h2 className="font-display text-xl text-ivory mb-3">Coach hire is quoted by hand</h2>
              <p className="text-sm text-ivory-muted leading-relaxed">
                A {q.name} is not priced from a rate card. The day of the week, the hours, the distance
                back to the depot and whether the schedule needs a second driver move the number more
                than the mileage does. Send the trip over and we come back with a firm price, usually
                the same day. Nothing is charged and no card is taken until you have that price and
                have said yes to it.
              </p>
              <button type="button" onClick={handleQuoteRequest} className="mt-5 w-full sm:w-auto bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors">
                Send this for a quote
                <Icon name="arrow_forward" />
              </button>
            </section>
          )
        ) : (
          <form onSubmit={handleContinue} className="space-y-6">

            {/* 2. Authorization */}
            <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-2">
                <span aria-hidden="true" className="w-6 h-6 rounded-full border border-champagne text-champagne grid place-items-center text-[11px] shrink-0">2</span>
                <h2 className="font-display text-xl text-ivory">Authorization</h2>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3 border-y border-obsidian-border py-4 my-5">
                <span className="text-sm text-ivory-muted">Total to authorize</span>
                <span className="font-display text-3xl text-champagne tabular-nums">
                  {rateCard.currency}{q.total.toFixed(2)}
                  <span className="text-xs uppercase tracking-widest text-ivory-muted ml-2">USD</span>
                </span>
              </div>

              <ul className="space-y-4">
                {TERMS.map((t) => (
                  <li key={t.key}>
                    <label className="flex gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        className="accent-champagne w-4 h-4 mt-0.5 shrink-0"
                        checked={draft[t.key]}
                        onChange={(e) => set({ [t.key]: e.target.checked })}
                      />
                      <span className="text-sm text-ivory-muted leading-relaxed">{t.text}</span>
                    </label>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-ivory-muted mt-5">
                <a href="/terms" className="text-champagne underline underline-offset-4">Terms and conditions</a>
                <span className="mx-2" aria-hidden="true">·</span>
                <a href="/terms#cancellation" className="text-champagne underline underline-offset-4">Cancellation and refund policy</a>
              </p>
            </section>

            {/* 3. Signature */}
            <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span aria-hidden="true" className="w-6 h-6 rounded-full border border-champagne text-champagne grid place-items-center text-[11px] shrink-0">3</span>
                <h2 className="font-display text-xl text-ivory">Sign for the total</h2>
              </div>

              <SignaturePad
                onChange={(sig) => set({ authSignature: sig })}
              />

              <label className="block mt-6">
                <span className="block text-sm font-semibold text-ivory mb-2">Full legal name</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={draft.authLegalName}
                  onChange={(e) => set({ authLegalName: e.target.value })}
                  placeholder="As it appears on the card"
                  className="w-full bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-champagne focus:outline-none"
                />
              </label>
            </section>

            {err && (
              <p role="alert" className="text-sm text-ivory bg-obsidian-elevated border border-champagne/40 rounded-xl px-4 py-3">
                {err}
              </p>
            )}

            <button type="submit" className="w-full sm:w-auto bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors">
              Continue to payment
              <Icon name="arrow_forward" />
            </button>
            <p className="text-xs text-ivory-muted leading-relaxed">
              Nothing is charged by this page. It records what you have agreed to, and the next step is
              where payment is taken.
            </p>
          </form>
        )}
      </div>

      <div className="lg:col-span-5">
        <TripSummary draft={draft} />
      </div>
    </div>
  );
}
