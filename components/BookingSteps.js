import Link from 'next/link';

/* The step rail across the top of every booking page.

   There are four steps and the fourth is "Confirm", not "Payment". No card
   is taken anywhere on this site, so a step called Payment would promise
   something that does not exist. */

const STEPS = [
  { n: 1, label: 'Trip',    href: '/booking' },
  { n: 2, label: 'Vehicle', href: '/booking/vehicles' },
  { n: 3, label: 'Details', href: '/booking/details' },
  { n: 4, label: 'Confirm', href: '/booking/review' },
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
              {s.n < 4 && <span aria-hidden="true" className="mx-0.5 sm:mx-1 text-ivory-muted/50">·</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
