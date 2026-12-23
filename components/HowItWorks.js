import Link from 'next/link';

/* Three drawn panels — no photography. Each one illustrates a step using the
   interface the customer actually sees, which is clearer than a stock photo
   and costs nothing to licence. */

function QuotePanel() {
  return (
    <div className="bg-obsidian-card border border-obsidian-border rounded-xl p-5 shadow-2xl">
      <div className="flex flex-col gap-2.5 pb-4 border-b border-obsidian-border">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full border border-champagne shrink-0" />
          <span className="text-sm text-ivory">Nashville International (BNA)</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-champagne shrink-0" />
          <span className="text-sm text-ivory">Downtown Nashville</span>
        </div>
      </div>
      <p className="text-[11px] uppercase tracking-widest text-ivory-muted my-3">
        Example &middot; 2 guests
      </p>
      <div className="flex flex-col gap-2">
        {[
          { n: 'Premium Sedan', p: 3, b: 3, on: true },
          { n: 'Premium SUV', p: 6, b: 8 },
          { n: 'Executive Sprinter', p: 14, b: 15 },
        ].map((v) => (
          <div
            key={v.n}
            className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 border ${
              v.on
                ? 'border-champagne bg-champagne/5'
                : 'border-obsidian-border bg-obsidian-elevated'
            }`}
          >
            <span className="text-sm text-ivory">{v.n}</span>
            <span className="text-[11px] text-ivory-muted tabular-nums shrink-0">
              {v.p} seats &middot; {v.b} bags
            </span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-ivory-muted mt-3.5 text-center">
        One rate, agreed before you book
      </p>
    </div>
  );
}

function ArrivalsPanel() {
  return (
    <div className="relative pb-14">
      <div className="bg-obsidian-card border border-obsidian-border rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-obsidian-border">
          <span className="text-[11px] uppercase tracking-widest text-ivory-muted">
            Arrivals
          </span>
          <span className="text-[11px] uppercase tracking-widest text-ivory-muted">
            Example
          </span>
        </div>
        {[
          { f: 'Chicago', t: '13:50', s: 'Landed', on: true },
          { f: 'Dallas', t: '14:05' },
          { f: 'Newark', t: '14:20' },
        ].map((r) => (
          <div
            key={r.f}
            className={`flex items-center justify-between px-4 py-2.5 text-sm tabular-nums ${
              r.on ? 'text-ivory' : 'text-ivory-muted/85'
            }`}
          >
            <span className="uppercase tracking-wider text-xs">{r.f}</span>
            <span className="text-xs">
              {r.on ? (
                <span className="text-emerald-status uppercase tracking-wider">{r.s}</span>
              ) : (
                r.t
              )}
            </span>
          </div>
        ))}
      </div>
      {/* The meet-and-greet board, overlapping as a physical sign would */}
      <div className="absolute left-6 right-6 bottom-0 bg-pearl-card rounded-lg px-5 py-3.5 text-center shadow-2xl">
        <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-muted">
          Your chauffeur
        </p>
        <p className="font-display text-2xl font-semibold text-charcoal leading-tight mt-0.5">
          M. Johnson
        </p>
        <p className="text-[10px] text-charcoal-muted mt-0.5">Meet &amp; greet &middot; example</p>
      </div>
    </div>
  );
}

function RoutePanel() {
  return (
    <div className="bg-obsidian-card border border-obsidian-border rounded-xl overflow-hidden shadow-2xl">
      <svg
        viewBox="0 0 320 240"
        className="w-full h-auto"
        role="img"
        aria-label="Illustration of a route across a city grid from pickup to destination"
      >
        <title>Route from pickup to destination</title>
        <rect width="320" height="240" fill="#141820" />
        {/* street grid */}
        <g stroke="#272D3B" strokeWidth="1">
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="240" />
          ))}
          {[40, 80, 120, 160, 200].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="320" y2={y} />
          ))}
        </g>
        {/* blocks */}
        <g fill="#1A1F29">
          {[[44, 44], [124, 44], [204, 84], [84, 124], [244, 164]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="36" height="36" rx="2" />
          ))}
        </g>
        {/* the route */}
        <polyline
          points="52,196 52,140 136,140 136,76 244,76"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="136" cy="140" r="3.5" fill="#141820" stroke="#D4AF37" strokeWidth="2" />
        {/* pickup */}
        <circle cx="52" cy="196" r="9" fill="#D4AF37" />
        <circle cx="52" cy="196" r="3.5" fill="#0C0E12" />
        {/* destination */}
        <circle cx="244" cy="76" r="13" fill="#D4AF37" opacity="0.18" />
        <circle cx="244" cy="76" r="7" fill="#D4AF37" />
      </svg>
      <div className="flex items-center justify-between px-4 py-3 border-t border-obsidian-border">
        <span className="text-[11px] uppercase tracking-widest text-ivory-muted">
          Illustrative route
        </span>
        <span className="text-xs text-champagne tabular-nums">Tracked end to end</span>
      </div>
    </div>
  );
}

const STEPS = [
  {
    n: '01',
    title: 'Get a rate before you commit',
    body: 'Tell us the pickup, the destination and how many of you there are. The price comes back with tolls, airport fees and gratuity already in it. Nothing is added afterwards.',
    panel: <QuotePanel />,
  },
  {
    n: '02',
    title: 'Give us the flight, not a time',
    body: 'Airport bookings are dispatched against the aircraft, not the clock. If the flight is two hours late the chauffeur is two hours later, at the rate you were quoted.',
    panel: <ArrivalsPanel />,
  },
  {
    n: '03',
    title: 'One car, one driver, door to door',
    body: 'No reassignment mid-journey and no surge. You get the vehicle class you booked and the chauffeur who was assigned to it.',
    panel: <RoutePanel />,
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
              Three steps, no surprises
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
