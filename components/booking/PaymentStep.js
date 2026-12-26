'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { rateCard } from '@/lib/rate-card';
import { readDraft, clearDraft, isAuthorized, isPriceable } from '@/lib/booking-state';
import { quoteFor, mailtoFor } from '@/lib/booking-request';
import { site } from '@/lib/site';
import TripSummary from '@/components/TripSummary';
import Icon from '@/components/Icon';

/* Step 5: payment.

   This page has exactly two states, and which one a visitor sees depends on
   whether a Stripe key is set on the server.

     NOT CONNECTED (today)  It says so, in those words, and offers the thing
                            that does work: send the booking and get the rate
                            confirmed in writing. There is no card field on
                            screen, because a card field that goes nowhere is
                            worse than none at all.

     CONNECTED              Stripe's own Payment Element is mounted in the
                            box below. The card number is typed into Stripe's
                            iframe and never touches this site or its server,
                            which is what keeps the PCI burden off the
                            business.

   Switching between them is two environment variables in Vercel. No code
   here changes. See app/api/payment-intent/route.js. */

const STRIPE_JS = 'https://js.stripe.com/v3/';

function loadStripeJs() {
  if (window.Stripe) return Promise.resolve(window.Stripe);
  const existing = document.querySelector(`script[src="${STRIPE_JS}"]`);
  if (existing) {
    return new Promise((res, rej) => {
      existing.addEventListener('load', () => res(window.Stripe));
      existing.addEventListener('error', rej);
    });
  }
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = STRIPE_JS;
    s.async = true;
    s.onload = () => res(window.Stripe);
    s.onerror = rej;
    document.head.appendChild(s);
  });
}

export default function PaymentStep() {
  const router = useRouter();
  const [draft, setDraft] = useState(null);
  const [state, setState] = useState('loading');  // loading | notConnected | ready | failed
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const mountRef = useRef(null);
  const stripeRef = useRef(null);
  const elementsRef = useRef(null);

  // Guard the step, then ask the server whether payment is switched on.
  useEffect(() => {
    const d = readDraft();
    if (!d.name || !d.contact) { router.replace('/booking/details'); return; }
    // Nothing payable here: a coach, or a vehicle that cannot run this trip.
    if (!isPriceable(d)) { router.replace('/booking/vehicles'); return; }
    if (!isAuthorized(d)) { router.replace('/booking/authorize'); return; }
    setDraft(d);

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fromId: d.fromId, toId: d.toId, hourly: d.hourly, hours: d.hours,
            vehicle: d.vehicle, meetAndGreet: d.meetAndGreet, childSeats: d.childSeats,
          }),
        });
        const data = await res.json();
        if (cancelled) return;

        if (!res.ok || !data.configured) { setState('notConnected'); return; }

        const Stripe = await loadStripeJs();
        if (cancelled) return;
        const stripe = Stripe(data.publishableKey);
        const elements = stripe.elements({
          clientSecret: data.clientSecret,
          appearance: {
            theme: 'night',
            variables: {
              colorPrimary: '#C9A657',
              colorBackground: '#12161d',
              colorText: '#F6F3EC',
              fontFamily: 'inherit',
              borderRadius: '12px',
            },
          },
        });
        elements.create('payment', { layout: 'tabs' }).mount(mountRef.current);
        stripeRef.current = stripe;
        elementsRef.current = elements;
        setState('ready');
      } catch {
        if (!cancelled) setState('notConnected');
      }
    })();

    return () => { cancelled = true; };
  }, [router]);

  if (!draft) return <div className="h-96" aria-hidden="true" />;

  const q = quoteFor(draft);
  const total = q?.total ?? 0;
  const drifted = draft.authTotal != null && Math.abs(draft.authTotal - total) > 0.005;

  async function pay(e) {
    e.preventDefault();
    if (!stripeRef.current || !elementsRef.current) return;
    setBusy(true);
    setErr('');
    const { error } = await stripeRef.current.confirmPayment({
      elements: elementsRef.current,
      confirmParams: { return_url: `${window.location.origin}/booking/confirmed` },
    });
    // confirmPayment only returns when it failed; success navigates away.
    setErr(error?.message || 'The payment could not be completed. Nothing has been charged.');
    setBusy(false);
  }

  function sendRequest() {
    setSent(true);
    window.location.href = mailtoFor(draft, q, site.email);
  }

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">

        <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-xl text-ivory">Amount due</h2>
            <span className="font-display text-3xl text-champagne tabular-nums">
              {rateCard.currency}{total.toFixed(2)}
              <span className="text-xs uppercase tracking-widest text-ivory-muted ml-2">USD</span>
            </span>
          </div>
          <p className="text-sm text-ivory-muted leading-relaxed mt-3">
            Gratuity at 20% is already inside this figure and is not added again. Authorized by{' '}
            <span className="text-ivory">{draft.authLegalName}</span>.
          </p>
          {drifted && (
            <p role="alert" className="text-sm text-ivory bg-obsidian-card border border-champagne/40 rounded-xl px-4 py-3 mt-4">
              The trip changed since you signed. You authorized{' '}
              {rateCard.currency}{Number(draft.authTotal).toFixed(2)} and this is now{' '}
              {rateCard.currency}{total.toFixed(2)}.{' '}
              <a href="/booking/authorize" className="text-champagne underline underline-offset-4">
                Go back and authorize the new total
              </a>{' '}
              before paying.
            </p>
          )}
        </section>

        {state === 'loading' && (
          <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
            <p className="text-sm text-ivory-muted">Setting up secure payment…</p>
          </section>
        )}

        {state === 'notConnected' && (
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
                We confirm the rate in writing before anything is charged.
              </p>
              <button type="button" onClick={() => { clearDraft(); router.push('/'); }} className="mt-4 text-sm text-ivory-muted hover:text-champagne underline underline-offset-4">
                Start a new booking
              </button>
            </section>
          ) : (
            <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
              <h2 className="font-display text-xl text-ivory mb-3">Card payment is not switched on yet</h2>
              <p className="text-sm text-ivory-muted leading-relaxed">
                We are not taking card details on this site until the payment account is connected, and
                we would rather say so than show you a card box that goes nowhere. Send the booking and
                we confirm the rate in writing, then send a secure payment link.
              </p>
              <button type="button" onClick={sendRequest} className="mt-5 w-full sm:w-auto bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors">
                Send this booking
                <Icon name="arrow_forward" />
              </button>
              <p className="text-xs text-ivory-muted mt-4">
                {site.phone ? 'Prefer to talk? Call ' : 'Questions first? Email '}
                <a
                  href={site.phone ? site.phoneHref : `mailto:${site.email}`}
                  className="text-champagne tabular-nums"
                >
                  {site.phone ?? site.email}
                </a>.
              </p>
            </section>
          )
        )}

        {/* The Stripe Payment Element mounts here once a key is set. It stays
            in the tree in every state so the ref exists when mounting runs. */}
        <section className={state === 'ready' ? 'bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8' : 'hidden'}>
          <h2 className="font-display text-xl text-ivory mb-5">Card details</h2>
          <form onSubmit={pay}>
            <div ref={mountRef} />
            {err && (
              <p role="alert" className="text-sm text-ivory bg-obsidian-card border border-champagne/40 rounded-xl px-4 py-3 mt-4">
                {err}
              </p>
            )}
            <button
              type="submit"
              disabled={busy || drifted}
              className="mt-6 w-full sm:w-auto bg-champagne hover:bg-champagne-hover disabled:opacity-50 disabled:cursor-not-allowed text-obsidian font-bold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
            >
              {busy ? 'Taking payment…' : `Pay ${rateCard.currency}${total.toFixed(2)}`}
              {!busy && <Icon name="arrow_forward" />}
            </button>
          </form>
          <p className="text-xs text-ivory-muted leading-relaxed mt-4">
            Your card details go straight to Stripe and are never seen by this site or its server.
          </p>
        </section>
      </div>

      <div className="lg:col-span-5">
        <TripSummary draft={draft} />
      </div>
    </div>
  );
}
