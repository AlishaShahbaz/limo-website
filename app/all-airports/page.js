import Link from 'next/link';
import Schema from '@/components/Schema';
import { cities } from '@/lib/cities';
import { routes } from '@/lib/routes';
import { getPlace, distanceBetween } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { site } from '@/lib/site';
import { imageSrc } from '@/lib/images';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'All Airports We Serve | Bellcourt Limo Car Service',
  description:
    'Every airport Bellcourt Limo covers, with the pickup zone and published fares for each. Five US airports across Pennsylvania, Tennessee, Florida, North Carolina and Texas.',
  alternates: { canonical: '/all-airports' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'All airports', href: '/all-airports' },
];

/* Grouped by state, the way a visitor scans a national list - even though
   there are five of them today. The airport pages themselves live under
   their city (/{state}/{city}/airport-car-service); this page is the index
   that links them, not a parent in the URL. */
function byState() {
  const out = [];
  for (const c of cities) {
    if (!c.airport || !c.airport.hasPage) continue;

    // the measured routes that start at this airport, cheapest first
    const fares = [];
    for (const r of routes) {
      if (r.citySlug !== c.citySlug) continue;
      const d = distanceBetween(r.fromId, r.toId);
      if (!d || d.estimated) continue;
      const sedan = quote({ vehicle: 'sedan', miles: d.miles, airport: true });
      if (!sedan || typeof sedan.total !== 'number') continue;
      fares.push({ slug: r.slug, to: r.destination, miles: d.miles, total: sedan.total });
    }
    fares.sort((a, b) => a.total - b.total);

    let group = out.find((g) => g.stateName === c.stateName);
    if (!group) {
      group = { stateName: c.stateName, stateAbbr: c.stateAbbr, items: [] };
      out.push(group);
    }
    group.items.push({ city: c, fares });
  }
  out.sort((a, b) => a.stateName.localeCompare(b.stateName));
  return out;
}

export default function AllAirportsPage() {
  const groups = byState();
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  /* Grouping by state only earns its keep once a state holds more than one
     airport. With one each it would be five headings above five half-empty
     rows, so the whole set goes in a single grid and the state is named on
     the card instead. */
  const groupByState = groups.some((g) => g.items.length > 1);
  const sections = groupByState
    ? groups
    : [{ stateName: null, items: groups.flatMap((g) => g.items) }];

  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Airport transportation
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              All airports we serve
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              {total} airports across {groups.length} states. Each page below carries the
              exact zone the car waits in at that terminal, what happens when the flight is
              late, and the published fare to the destinations we have measured. We list an
              airport only where we run cars today, so this page is short and grows slowly.
            </p>
          </div>
        </div>
      </section>

      {sections.map((g) => (
        <section
          key={g.stateName || 'all'}
          className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <h2 className="font-display text-3xl font-semibold text-ivory">
                {g.stateName || 'Airports we serve'}
              </h2>
            </div>

            <ul className="grid gap-5 md:grid-cols-2">
              {g.items.map(({ city, fares }) => {
                const href = `/${city.stateSlug}/${city.citySlug}/airport-car-service`;
                const pic = imageSrc('airport', city.airport.code.toLowerCase());
                return (
                  <li key={city.citySlug}>
                    <div className="group h-full border border-obsidian-border hover:border-champagne rounded-xl overflow-hidden transition-colors flex flex-col">
                      {pic && (
                        <Link href={href} className="block" tabIndex={-1} aria-hidden="true">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={pic}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            width={1600}
                            height={900}
                            className="w-full h-40 object-cover"
                          />
                        </Link>
                      )}

                      <div className="p-5 flex flex-col gap-3 flex-1">
                        <Link href={href} className="block">
                          <span className="block font-display text-xl font-semibold text-ivory group-hover:text-champagne transition-colors">
                            {city.airport.name} ({city.airport.code})
                          </span>
                          <span className="block text-sm text-ivory-muted mt-1">
                            {city.cityName}, {city.stateAbbr} &middot; black car, limo and
                            private transportation
                          </span>
                        </Link>

                        {fares.length > 0 && (
                          <ul className="flex flex-col gap-1 mt-1">
                            {fares.map((f) => (
                              <li key={f.slug} className="text-sm">
                                <Link
                                  href={`/routes/${f.slug}`}
                                  className="text-ivory-muted hover:text-ivory"
                                >
                                  To {f.to} &middot; {f.miles} mi &middot;{' '}
                                  <span className="font-semibold text-champagne tabular-nums">
                                    {rateCard.currency}
                                    {f.total.toFixed(2)}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}

                        <Link
                          href={href}
                          className="mt-auto pt-2 text-sm text-champagne hover:underline"
                        >
                          {city.airport.code} airport car service &rarr;
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="bg-pearl border-y border-pearl-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl font-semibold text-charcoal mb-3">
            Flying into somewhere else?
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            {site.name} quotes any address in the metros above at a flat rate agreed before
            the car moves. The airports on this page are the ones we hold real pickup
            instructions for, which is why we do not list every field in the country.
          </p>
          <p className="text-sm text-charcoal-muted leading-relaxed mt-4">
            For what decides the figure, see{' '}
            <Link
              href="/guides/airport-car-service-cost"
              className="text-champagne-ink underline hover:no-underline"
            >
              what an airport car service costs
            </Link>
            , or every measured{' '}
            <Link href="/routes" className="text-champagne-ink underline hover:no-underline">
              route and fare
            </Link>
            .
          </p>
          <Link
            href="/booking"
            className="inline-block mt-5 bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
          >
            Get a flat rate
          </Link>
        </div>
      </section>
    </>
  );
}
