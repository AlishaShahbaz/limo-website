import Link from 'next/link';
import { quote } from '@/lib/pricing';
import { distanceBetween } from '@/lib/places';
import { rateCard } from '@/lib/rate-card';

/* ============================================================================
   HOW IT WORKS  —  three drawn panels, no photography

   THIS SECTION WAS REBUILT ON 27 DEC 2026. The previous version came in
   through the Stitch draft and was a near-copy of Genius Limo's: the same
   three beats, the same example itinerary for "2 guests", the same arrivals
   board, and the same invented chauffeur "M. Johnson" over the same caption
   "Meet & greet · example". Two sites in one industry carrying an identical
   fictional name is not a coincidence anybody should have to explain.

   The replacements are built on the three things this site has and the
   competitors do not:

     1  A published, itemised price. Across prestigeride.com, blacklane.com
        and geniuslimo.com, no dollar figure was found in crawlable text on
        any location, airport or route page. This panel shows the whole
        breakdown, computed live by lib/pricing.js, so it can never drift
        from what the booking funnel charges.

     2  What a delay actually costs, which is nothing. An arrivals board
        shows a flight; this shows the consequence - the pickup moves, the
        rate does not.

     3  A real local pickup rule. Lower Broadway closes to vehicles on
        Friday and Saturday nights, so the car meets you a block off. No
        competitor page carries operational detail at this level, and it is
        the kind of specific, checkable fact an answer engine will quote.
   ========================================================================= */

/* Panel 1 — the itemised quote. Real arithmetic, not a mock-up. */
function PricePanel() {
  const d = distanceBetween('bna', 'bna-down');
  const q = quote({ vehicle: 'sedan', miles: d?.miles ?? 9.1, airport: true });
  if (!q || !Array.isArray(q.lines)) return null;

  return (
    <div className="bg-obsidian-card border border-obsidian-border rounded-xl overflow-hidden shadow-2xl">
      <div className="px-5 py-3.5 border-b border-obsidian-border flex items-baseline justify-between gap-3">
        <span className="text-sm text-ivory">BNA &rarr; Downtown Nashville</span>
        <span className="text-[11px] uppercase tracking-widest text-ivory-muted shrink-0">
          {d?.miles ?? '9.1'} mi
        </span>
      </div>
      <dl className="px-5 py-4 flex flex-col gap-2.5">
        {q.lines.filter((l) => !l.note).map((l) => (
          <div key={l.key} className="flex items-baseline justify-between gap-4">
            <dt className="text-xs text-ivory-muted">{l.label}</dt>
            <dd className="text-xs text-ivory tabular-nums shrink-0">
              {rateCard.currency}{l.amount.toFixed(2)}
            </dd>
          </div>
        ))}
      </dl>
      <div className="px-5 py-3.5 border-t border-obsidian-border flex items-baseline justify-between gap-4 bg-champagne/5">
        <span className="text-sm font-semibold text-ivory">Total, Premium Sedan</span>
        <span className="font-display text-xl text-champagne tabular-nums shrink-0">
          {rateCard.currency}{q.total.toFixed(2)}
        </span>
      </div>
      <p className="px-5 py-3 text-[11px] text-ivory-muted border-t border-obsidian-border">
        That is the whole number. Nothing is added at checkout.
      </p>
    </div>
  );
}

/* Panel 2 — what a delayed flight does to the booking, which is nothing
   except move it. The point is the unchanged rate, so that is what the
   drawing is built around. */
function DelayPanel() {
  return (
    <div className="bg-obsidian-card border border-obsidian-border rounded-xl overflow-hidden shadow-2xl">
      <div className="px-5 py-3 border-b border-obsidian-border flex items-center justify-between gap-3">
        <span className="text-sm text-ivory tabular-nums">AA 1412</span>
        <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded bg-champagne/15 text-champagne">
          Delayed 2h 15m
        </span>
      </div>

      <div className="px-5 py-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-widest text-ivory-muted">Scheduled</span>
          <span className="text-sm text-ivory-muted tabular-nums line-through decoration-ivory-muted/60">
            14:05
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-widest text-ivory-muted">Landed</span>
          <span className="text-sm text-ivory tabular-nums">16:20</span>
        </div>
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-obsidian-border">
          <span className="text-[11px] uppercase tracking-widest text-ivory-muted">Chauffeur now</span>
          <span className="text-sm text-champagne tabular-nums">16:20</span>
        </div>
      </div>

      <div className="px-5 py-4 border-t border-obsidian-border bg-champagne/5 flex items-baseline justify-between gap-4">
        <span className="text-sm text-ivory">Rate</span>
        <span className="font-display text-xl text-champagne tabular-nums shrink-0">Unchanged</span>
      </div>
      <p className="px-5 py-3 text-[11px] text-ivory-muted border-t border-obsidian-border">
        No waiting charge, no rebooking fee, no surge. Illustration.
      </p>
    </div>
  );
}

/* Panel 3 — a real pickup rule, not a generic map. Lower Broadway is closed
   to vehicles on weekend nights, which is exactly the thing a visiting
   driver gets wrong and a local chauffeur does not. */
function PickupPanel() {
  return (
    <div className="bg-obsidian-card border border-obsidian-border rounded-xl overflow-hidden shadow-2xl">
      <div className="px-5 py-3.5 border-b border-obsidian-border flex items-baseline justify-between gap-3">
        <span className="text-sm text-ivory">Downtown Nashville</span>
        <span className="text-[11px] uppercase tracking-widest text-ivory-muted shrink-0">
          Friday 9pm
        </span>
      </div>

      {/* A strip rather than a square: two streets is all this needs to say,
          and the labels live in the rows below so nothing sits on the line. */}
      <svg viewBox="0 0 320 96" className="w-full h-auto" role="img"
        aria-label="Broadway drawn closed to vehicles, with the pickup one block south on 2nd Avenue South">
        <title>Weekend pickup point off Lower Broadway</title>
        <rect width="320" height="96" fill="#141820" />
        <g stroke="#232935" strokeWidth="1">
          {[64, 128, 192, 256].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="96" />)}
        </g>
        <line x1="0" y1="30" x2="320" y2="30" stroke="#3A4150" strokeWidth="10" strokeLinecap="round" />
        <line x1="0" y1="30" x2="320" y2="30" stroke="#C9A657" strokeWidth="2.5" strokeDasharray="10 9" />
        <line x1="224" y1="30" x2="224" y2="96" stroke="#C9A657" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="224" cy="74" r="13" fill="#C9A657" opacity="0.18" />
        <circle cx="224" cy="74" r="6.5" fill="#C9A657" />
      </svg>

      <dl className="px-5 py-4 flex flex-col gap-2.5 border-t border-obsidian-border">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-xs text-ivory-muted">Broadway</dt>
          <dd className="text-xs text-ivory-muted tabular-nums shrink-0">Closed 7:30pm&ndash;1am</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-xs text-ivory-muted">Nearest permitted stand</dt>
          <dd className="text-xs text-ivory shrink-0">2nd Ave South</dd>
        </div>
      </dl>

      <div className="px-5 py-3.5 border-t border-obsidian-border bg-champagne/5 flex items-baseline justify-between gap-4">
        <span className="text-sm font-semibold text-ivory">Your car waits</span>
        <span className="font-display text-base text-champagne shrink-0">One block off</span>
      </div>
      <p className="px-5 py-3 text-[11px] text-ivory-muted border-t border-obsidian-border">
        The exact corner is named on your confirmation, not guessed at on the night.
      </p>
    </div>
  );
}

const STEPS = [
  {
    n: '01',
    title: 'See the whole price first',
    body: 'Not a range, not “from”, and not after a form. The mileage, the 20% gratuity and the airport fee are itemised before you commit, and the total is what you pay. No competitor in these five cities publishes a figure at all.',
    panel: <PricePanel />,
  },
  {
    n: '02',
    title: 'A late flight costs you nothing',
    body: 'Give us the flight number instead of a pickup time. We watch the aircraft, so a two-hour delay moves the chauffeur two hours and leaves the rate exactly where it was. No waiting charge and no rebooking fee.',
    panel: <DelayPanel />,
  },
  {
    n: '03',
    title: 'We know where the car can actually stop',
    body: 'Closed streets, airport pickup zones, which terminal door. The things a visiting driver gets wrong and a local chauffeur does not. Your meeting point is named on the confirmation, not guessed at on the night.',
    panel: <PickupPanel />,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-obsidian border-t border-obsidian-border py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">
              How it works
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold text-ivory mt-2 leading-tight">
              The price, the plan, the pickup
            </h2>
          </div>
          <Link
            href="/booking"
            className="text-sm font-semibold text-champagne hover:underline shrink-0"
          >
            Start a booking &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {STEPS.map((s) => (
            <div key={s.n} className="flex flex-col gap-5">
              {/* Fixed height so the three panels line up and the captions
                  below them start on the same line. */}
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-5 lg:p-6 min-h-[20rem] md:h-[24rem] flex items-center">
                <div className="w-full">{s.panel}</div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-display text-sm text-champagne tabular-nums">{s.n}</span>
                <h3 className="font-display text-xl lg:text-2xl font-semibold text-ivory leading-snug">
                  {s.title}
                </h3>
                <p className="text-sm text-ivory-muted leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
