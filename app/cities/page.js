import Link from 'next/link';
import CityFinder from '@/components/CityFinder';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { site } from '@/lib/site';
import { cities } from '@/lib/cities';
import { routes } from '@/lib/routes';
import { distanceBetween } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { POLICY } from '@/lib/policy';

export const metadata = {
  title: 'Cities We Cover | Chauffeur Car Service in 5 US Metros',
  description:
    'Chauffeur and car service in Philadelphia, Tampa, Nashville, Charlotte and Austin. Pick a city for its airport, the areas covered and what gets booked there.',
  alternates: { canonical: '/cities' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Cities' },
];

/* Built from the same data the city and route pages render, so this hub can
   never quote a fare or an airport those pages do not. */
function rows() {
  return cities
    .map((c) => {
      const fares = routes
        .filter((r) => r.citySlug === c.citySlug)
        .map((r) => {
          const d = distanceBetween(r.fromId, r.toId);
          if (!d || d.estimated) return null;
          const sedan = quote({ vehicle: 'sedan', miles: d.miles, airport: true });
          if (!sedan || typeof sedan.total !== 'number') return null;
          return { slug: r.slug, to: r.destination, miles: d.miles, total: sedan.total };
        })
        .filter(Boolean)
        .sort((a, b) => a.total - b.total);

      return {
        name: c.cityName,
        stateName: c.stateName,
        stateAbbr: c.stateAbbr,
        href: `/${c.stateSlug}/${c.citySlug}`,
        airportHref: c.airport && c.airport.hasPage
          ? `/${c.stateSlug}/${c.citySlug}/airport-car-service`
          : null,
        code: c.airport ? c.airport.code : null,
        airportName: c.airport ? c.airport.name : null,
        bookedMost: Array.isArray(c.bookedMost) ? c.bookedMost.slice(0, 3) : [],
        fares,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

const faqs = [
  {
    q: 'Which cities does Bellcourt Limo cover?',
    a: 'Five US metros: Philadelphia, Nashville, Charlotte, Tampa and Austin, each with its own airport. We cover the metro around each one, not only the city limits, and we list a city only where we run cars today.',
  },
  {
    q: 'Is the service the same in every city?',
    a: `Yes. The same vehicle classes, the same flat-rate pricing with the ${POLICY.gratuity}% gratuity already inside it, the same ${POLICY.waitAirport} minutes of free airport waiting from landing, and the same 24/7 dispatch. What changes is the local detail: the roads, the pickup zone at that airport and what the city gets booked for.`,
  },
  {
    q: 'Can you drive between these cities?',
    a: 'Yes, and between any of them and the regions around them. City-to-city work is quoted by hand rather than published, because the figure depends on the day, the vehicle and whether the car waits or returns empty.',
  },
  {
    q: 'What does a ride cost in these cities?',
    a: `Every city page publishes real totals from its airport to destinations we have measured on a real road, in three vehicle classes, with the ${rateCard.currency}${POLICY.airportFee} airport fee and the gratuity already in the number.`,
  },
];

export default function CitiesPage() {
  const list = rows();
  const measured = list.reduce((n, c) => n + c.fares.length, 0);

  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs))} />
      <Breadcrumb trail={trail} />

      <section id="directory" className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">
              Coverage network
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory mt-1">
              Cities &amp; major airports
            </h1>
            <p className="text-base text-ivory-muted mt-3 leading-relaxed">
              {site.name} runs chauffeured cars in {list.length} US metros, each built around
              its own airport. One service standard across all of them, {measured} routes with
              a published fare, and a flat rate agreed before the car moves. Pick a city for
              its airport zone, the areas covered and what actually gets booked there.
            </p>
          </div>

          <CityFinder />
        </div>
      </section>

      <section className="bg-pearl border-b border-pearl-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
            Every city, at a glance
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed max-w-3xl mb-7">
            The fare is the sedan total from that city&rsquo;s airport to the nearest
            destination we have measured, with the airport fee and gratuity already inside it.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-pearl-border text-left">
                  <th className="py-3 pr-4 font-semibold text-charcoal">City</th>
                  <th className="py-3 pr-4 font-semibold text-charcoal">Airport</th>
                  <th className="py-3 pr-4 font-semibold text-charcoal">Published routes</th>
                  <th className="py-3 font-semibold text-charcoal">From</th>
                </tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.href} className="border-b border-pearl-border align-top">
                    <td className="py-3 pr-4">
                      <Link
                        href={c.href}
                        className="font-semibold text-champagne-ink underline hover:no-underline"
                      >
                        {c.name}
                      </Link>
                      <span className="block text-charcoal-muted text-xs mt-0.5">
                        {c.stateName}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-charcoal-muted">
                      {c.airportHref ? (
                        <Link href={c.airportHref} className="text-champagne-ink underline hover:no-underline">
                          {c.code}
                        </Link>
                      ) : (
                        c.code || '—'
                      )}
                      {c.airportName && (
                        <span className="block text-xs mt-0.5">{c.airportName}</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-charcoal-muted">
                      {c.fares.length
                        ? c.fares.map((f) => f.to).join(', ')
                        : 'Quoted by hand'}
                    </td>
                    <td className="py-3 font-semibold text-charcoal tabular-nums">
                      {c.fares.length
                        ? `${rateCard.currency}${c.fares[0].total.toFixed(2)}`
                        : 'On quote'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-obsidian border-b border-obsidian-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-ivory mb-3">
            What each city gets booked for
          </h2>
          <p className="text-base text-ivory-muted leading-relaxed max-w-3xl mb-8">
            The service standard is identical everywhere. The work is not &mdash; each metro
            has its own pattern, and the city page is written around it.
          </p>

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <li
                key={c.href}
                className="border border-obsidian-border rounded-xl p-5 flex flex-col gap-3"
              >
                <Link href={c.href} className="block">
                  <span className="block font-display text-xl font-semibold text-ivory hover:text-champagne transition-colors">
                    {c.name}, {c.stateAbbr}
                  </span>
                </Link>
                <ul className="flex flex-col gap-2">
                  {c.bookedMost.map((b) => (
                    <li key={b} className="text-sm text-ivory-muted leading-relaxed flex gap-2">
                      <span className="text-champagne shrink-0">&middot;</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <Link href={c.href} className="text-champagne hover:underline">
                    {c.name} car service &rarr;
                  </Link>
                  {c.airportHref && (
                    <Link href={c.airportHref} className="text-ivory-muted hover:text-ivory">
                      {c.code} transfers
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-pearl border-b border-pearl-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
                The same in every city
              </h2>
              <ul className="flex flex-col gap-3">
                {[
                  [
                    'One flat rate, agreed first',
                    `The ${rateCard.currency}${POLICY.airportFee} airport fee and ${POLICY.gratuity}% gratuity are inside the number, and it does not move with demand.`,
                  ],
                  [
                    'Flight-tracked airport work',
                    `Book with the flight number and the car is dispatched against the aircraft, with ${POLICY.waitAirport} minutes of free waiting from landing.`,
                  ],
                  [
                    'The same vehicle classes',
                    'Sedan, SUV, Sprinter, stretch and coach, with the same published hourly rates wherever you book them.',
                  ],
                  [
                    'Licensed local operators',
                    'Every ride is run by a licensed US operator in that metro, dispatched 24/7.',
                  ],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 border-champagne pl-4">
                    <span className="block font-semibold text-charcoal text-sm">{t}</span>
                    <span className="block text-sm text-charcoal-muted leading-relaxed mt-0.5">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
                What changes city to city
              </h2>
              <ul className="flex flex-col gap-3">
                {[
                  [
                    'Where the car waits at the airport',
                    'Each terminal assigns limousines a different zone, and getting it wrong costs you twenty minutes. Each airport page names the exact spot.',
                  ],
                  [
                    'The roads, and what goes wrong on them',
                    'A nine-mile run is not a short one at the wrong hour. The route pages carry the measured distance and an honest range rather than a best case.',
                  ],
                  [
                    'What the city books',
                    'Pharma visits out to King of Prussia, cruise terminals at Channelside, race weekends at Concord, Broadway nights in Nashville.',
                  ],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 border-champagne pl-4">
                    <span className="block font-semibold text-charcoal text-sm">{t}</span>
                    <span className="block text-sm text-charcoal-muted leading-relaxed mt-0.5">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-charcoal-muted leading-relaxed mt-5">
                Every airport we cover, with its pickup zone:{' '}
                <Link href="/all-airports" className="text-champagne-ink underline hover:no-underline">
                  all airports
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian border-b border-obsidian-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-ivory mb-7">
            Questions about coverage
          </h2>
          <dl className="flex flex-col gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-obsidian-border pb-6 last:border-0">
                <dt className="font-display text-lg font-semibold text-ivory mb-2">{f.q}</dt>
                <dd className="text-base text-ivory-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-pearl text-charcoal py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">
              24/7 Concierge
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mt-1">
              Need a custom intercity route?
            </h2>
            <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
              Dispatch can arrange city-to-city transfers and recurring corporate accounts
              between the five cities above and the regions around them.
            </p>
          </div>
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                {site.phone ? 'Direct dispatch line' : 'Reservations'}
              </p>
              {site.phone && (
                <p className="font-display text-2xl font-semibold text-charcoal tabular-nums mt-0.5">
                  +1 {site.phone}
                </p>
              )}
              <p
                className={
                  site.phone
                    ? 'text-xs text-charcoal-muted'
                    : 'font-display text-xl font-semibold text-charcoal mt-0.5'
                }
              >
                {site.email}
              </p>
            </div>
            <a
              href={site.phone ? site.phoneHref : `mailto:${site.email}`}
              className="bg-obsidian text-ivory font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-obsidian-card transition-colors whitespace-nowrap"
            >
              {site.phone ? 'Call dispatch' : 'Email dispatch'}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
