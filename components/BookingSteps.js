import Link from 'next/link';

/* The step rail across the top of every booking page.

   Five steps. Step 5 is called Payment because a payment page now exists:
   it mounts Stripe's own card field the moment a Stripe key is set, and
   until then it says plainly that card payment is not switched on and
   sends the booking as a request instead. What it never does is show a
   card form that does nothing. */

const STEPS = [
  { n: 1, label: 'Trip',          href: '/booking' },
  { n: 2, label: 'Vehicle',       href: '/booking/vehicles' },
  { n: 3, label: 'Details',       href: '/booking/details' },
  { n: 4, label: 'Authorization', href: '/booking/authorize' },
  { n: 5, label: 'Payment',       href: '/booking/payment' },
];

export default function BookingSteps({ current }) {
  return (
    <nav aria-label="Booking steps" className="border-b border-obsidian-border bg-obsidian-elevated">
      <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 sm:gap-2 h-14 overflow-x-auto">
        {STEPS.map((s) => {
          const done = s.n < current;
          const here = s.n === current;
          const inner = (
            <span
              className={`flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-lg whitespace-nowrap text-sm transition-colors ${
                here ? 'text-ivory' : done ? 'text-ivory-muted hover:text-champagne' : 'text-ivory-muted'
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-6 h-6 shrink-0 rounded-full grid place-items-center text-[11px] tabular-nums border ${
                  here
                    ? 'border-champagne bg-champagne text-obsidian font-bold'
                    : done
                      ? 'border-champagne text-champagne'
                      : 'border-obsidian-border'
                }`}
              >
                {done ? '✓' : s.n}
              </span>
              {s.label}
            </span>
          );
          return (
            <li key={s.n} className="flex items-center">
              {done ? (
                <Link href={s.href} aria-label={`Back to ${s.label}`}>{inner}</Link>
              ) : (
                <span aria-current={here ? 'step' : undefined}>{inner}</span>
              )}
              {s.n < STEPS.length && <span aria-hidden="true" className="mx-0.5 sm:mx-1 text-ivory-muted/50">·</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
