import Link from 'next/link';
import Schema from '@/components/Schema';
import { routes } from '@/lib/routes';
import { getPlace, distanceBetween } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { site } from '@/lib/site';
import { imageSrc } from '@/lib/images';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Airport Routes and Published Fares | Bellcourt Limo',
  description:
    'Every route we publish a measured fare for, across five US metros. The distance is real, the price is the total, and both are fixed before you book.',
  alternates: { canonical: '/routes' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Routes', href: '/routes' },
];

/* Grouped by city so the list reads as five metros rather than ten rows. */
function byCity() {
  const out = [];
  for (const r of routes) {
    let group = out.find((g) => g.cityName === r.cityName);
    if (!group) {
      group = { cityName: r.cityName, stateSlug: r.stateSlug, citySlug: r.citySlug, code: r.code, rows: [] };
      out.push(group);
    }
    const d = distanceBetween(r.fromId, r.toId);
    if (!d || d.estimated) continue;                 // measured only
    const sedan = quote({ vehicle: 'sedan', miles: d.miles, airport: true });
    if (!sedan || typeof sedan.total !== 'number') continue;
    group.rows.push({ route: r, miles: d.miles, from: getPlace(r.fromId), to: getPlace(r.toId), sedan });
  }
  return out.filter((g) => g.rows.length);
}

export default function RoutesPage() {
  const groups = byCity();

  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Published fares
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              Airport routes, with the price on the page
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              Each route below has a distance we measured on a real road and a fare computed
              from it, including the {rateCard.currency}{rateCard.airportFee} airport fee and
              the {Math.round(rateCard.gratuityRate * 100)}% gratuity. We publish a price only
              where the distance is measured rather than estimated, which is why this list is
              short and will grow slowly.
            </p>
          </div>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.cityName} className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <h2 className="font-display text-3xl font-semibold text-ivory">{g.cityName}</h2>
              <Link
                href={`/${g.stateSlug}/${g.citySlug}`}
                className="text-sm text-ivory-muted hover:text-ivory"
              >
                {g.cityName} car service &rarr;
              </Link>
            </div>

            <ul className="grid gap-4 md:grid-cols-2">
              {g.rows.map(({ route, miles, to, sedan }) => (
                <li key={route.slug}>
                  <Link
                    href={`/routes/${route.slug}`}
                    className="group flex h-full items-start gap-4 border border-obsidian-border hover:border-champagne rounded-xl p-5 transition-colors"
                  >
                    {imageSrc('route', route.slug) && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={imageSrc('route', route.slug)}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-20 shrink-0 rounded-lg object-cover object-[center_32%]"
                      />
                    )}
                    <span className="block flex-1 min-w-0">
                    <span className="block font-display text-xl font-semibold text-ivory group-hover:text-champagne transition-colors">
                      {route.code} to {route.destination}
                    </span>
                    <span className="block text-sm text-ivory-muted mt-1">
                      {miles} measured miles &middot; {route.typicalMinutes} minutes
                    </span>
                    <span className="block text-sm mt-3">
                      <span className="text-ivory-muted">From </span>
                      <span className="font-semibold text-champagne tabular-nums">
                        {rateCard.currency}{sedan.total.toFixed(2)}
                      </span>
                      <span className="text-ivory-muted"> in a sedan, all in</span>
                    </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="bg-pearl border-y border-pearl-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl font-semibold text-charcoal mb-3">
            Somewhere else?
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            Any address in {site.name}&rsquo;s five metros is quoted the same way, at a flat
            rate agreed before the car moves. The routes on this page are the ones we have
            measured and can publish a figure for without qualifying it.
          </p>
          <p className="text-sm text-charcoal-muted leading-relaxed mt-4">
            For what decides the figure in the first place, see{' '}
            <Link href="/guides/airport-car-service-cost" className="text-champagne-ink underline hover:no-underline">
              what an airport car service costs
            </Link>{' '}
            and the rest of the{' '}
            <Link href="/guides" className="text-champagne-ink underline hover:no-underline">
              guides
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
