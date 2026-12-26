'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { clearDraft } from '@/lib/booking-state';
import { site } from '@/lib/site';

/* Where Stripe sends the visitor back to after a card payment.

   This page asks Stripe what actually happened and says that. It does not
   assume success because the visitor arrived here: a redirect to a return
   URL happens on failure too, and a page that reads "confirmed" over a
   declined card is the worst thing this funnel could do.

   Reached directly, with no payment behind it, it says so and sends them
   back to the start rather than inventing a reference number. */

const STATUS = {
  succeeded: {
    title: 'Payment received',
    body: 'Your booking is confirmed. A written confirmation with the chauffeur details is on its way to you.',
    tone: 'good',
  },
  processing: {
    title: 'Payment processing',
    body: 'Your bank is still working on it. We will email you as soon as it clears, usually within a few minutes.',
    tone: 'wait',
  },
  requires_payment_method: {
    title: 'That payment did not go through',
    body: 'Nothing has been charged. Try again with another card, or write to us and we will take it another way.',
    tone: 'bad',
  },
};

export default function ConfirmedStep() {
  const [view, setView] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const clientSecret = params.get('payment_intent_client_secret');
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

    if (!clientSecret || !key) {
      setView({ title: 'Nothing to confirm here', body: 'This page shows the result of a card payment. Start a booking and it will bring you back here.', tone: 'none' });
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        if (!window.Stripe) {
          await new Promise((res, rej) => {
            const s = document.createElement('script');
            s.src = 'https://js.stripe.com/v3/';
            s.async = true; s.onload = res; s.onerror = rej;
            document.head.appendChild(s);
          });
        }
        const { paymentIntent } = await window.Stripe(key).retrievePaymentIntent(clientSecret);
        if (cancelled) return;
        const s = STATUS[paymentIntent?.status];
        if (paymentIntent?.status === 'succeeded') clearDraft();
        setView(s
          ? { ...s, ref: paymentIntent.id }
          : { title: 'We could not read that payment', body: 'Send us the time you tried and we will find it.', tone: 'bad' });
      } catch {
        if (!cancelled) setView({ title: 'We could not reach the payment provider', body: 'Your payment may still have gone through. Contact us before trying again, so you are not charged twice.', tone: 'bad' });
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (!view) return <div className="h-64" aria-hidden="true" />;

  return (
    <div
      role="status"
      className={`max-w-2xl bg-obsidian-elevated border rounded-2xl p-8 lg:p-10 ${
        view.tone === 'good' ? 'border-champagne' : 'border-obsidian-border'
      }`}
    >
      <h1 className="font-display text-3xl text-ivory">{view.title}</h1>
      <p className="text-ivory-muted leading-relaxed mt-4">{view.body}</p>
      {view.ref && (
        <p className="text-sm text-ivory-muted mt-5">
          Reference <span className="text-champagne font-mono">{view.ref}</span>
        </p>
      )}
      <div className="flex flex-wrap gap-4 items-center mt-7">
        <Link href="/" className="bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-6 py-3 rounded-xl transition-colors">
          Back to the homepage
        </Link>
        <a
          href={site.phone ? site.phoneHref : `mailto:${site.email}`}
          className="text-sm text-ivory-muted hover:text-champagne"
        >
          {site.phone ? `Call ${site.phone}` : `Email ${site.email}`}
        </a>
      </div>
    </div>
  );
}
