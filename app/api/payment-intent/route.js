import { NextResponse } from 'next/server';
import { quote } from '@/lib/pricing';
import { distanceBetween, isAirportTrip, getPlace } from '@/lib/places';

/* Creates the Stripe PaymentIntent the payment step pays against.

   TWO THINGS MATTER HERE.

   First, the amount is worked out on this server from the trip, and the
   total the browser believes is ignored. A price posted from a page can be
   edited in the browser before it is sent; a price recomputed here cannot.

   Second, while STRIPE_SECRET_KEY is unset this route answers
   { configured: false } and creates nothing. The payment page then says
   plainly that card payment is not switched on and offers the booking as a
   request instead. Nothing anywhere pretends to take a card.

   TO GO LIVE, set two environment variables in Vercel and redeploy. No code
   changes:
     STRIPE_SECRET_KEY                    sk_live_... (server only, never public)
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY   pk_live_... (safe in the browser)   */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  let trip;
  try {
    trip = await request.json();
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  const { fromId, toId, hourly, hours, vehicle, meetAndGreet, childSeats } = trip ?? {};
  if (!fromId || !vehicle || (!hourly && !toId)) {
    return NextResponse.json({ error: 'Incomplete trip' }, { status: 400 });
  }

  const d = hourly ? null : distanceBetween(fromId, toId);
  const q = quote({
    vehicle,
    miles: d?.miles ?? null,
    hours: Number(hours) || 0,
    hourly: Boolean(hourly),
    airport: hourly ? Boolean(getPlace(fromId)?.airport) : isAirportTrip(fromId, toId),
    meetAndGreet: Boolean(meetAndGreet),
    childSeats: Math.max(0, Math.min(4, Number(childSeats) || 0)),
  });

  if (!q || q.quoteOnly || q.unavailable || q.needsDistance) {
    return NextResponse.json(
      { error: 'This trip is quoted by hand', quoteOnly: true },
      { status: 409 },
    );
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

  if (!secret || !publishableKey) {
    return NextResponse.json({ configured: false, total: q.total, currency: 'usd' });
  }

  const body = new URLSearchParams({
    amount: String(Math.round(q.total * 100)),   // Stripe counts in cents
    currency: 'usd',
    'automatic_payment_methods[enabled]': 'true',
    description: `${q.name} — ${getPlace(fromId)?.name ?? ''}`,
  });

  try {
    const res = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });
    const data = await res.json();
    if (!res.ok) {
      // Never pass Stripe's raw error to the browser: it can name the account.
      console.error('Stripe payment_intents failed', data?.error?.message);
      return NextResponse.json({ error: 'Payment could not be set up' }, { status: 502 });
    }
    return NextResponse.json({
      configured: true,
      clientSecret: data.client_secret,
      publishableKey,
      total: q.total,
      currency: 'usd',
    });
  } catch (e) {
    console.error('Stripe request threw', e);
    return NextResponse.json({ error: 'Payment could not be set up' }, { status: 502 });
  }
}
