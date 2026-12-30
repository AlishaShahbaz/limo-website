import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/Breadcrumb';
import Faq from '@/components/Faq';
import Schema from '@/components/Schema';
import { cities, getCity } from '@/lib/cities';
import { getEvents, getVenueNotice } from '@/lib/events';
import EventCalendar from '@/components/EventCalendar';
import CityFares from '@/components/CityFares';
import Updated from '@/components/Updated';
import VenueNotice from '@/components/VenueNotice';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

/* One page file for every city. Next builds a static HTML page per entry in
   lib/cities.js at build time, so Google still receives finished HTML. */
/* Only the cities in lib/cities.js exist. Without this, Next accepts ANY
   value for [state]/[city] at request time, so /foo/bar and even
   /images/anything.png were answered with HTTP 200 and a page - a soft 404.
   Google treats a 200 as "this page exists", so it could have indexed an
   unlimited number of junk URLs. false makes anything outside
   generateStaticParams return a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ state: c.stateSlug, city: c.citySlug }));
}

export async function generateMetadata({ params }) {
  const { state, city } = await params;
  const c = getCity(state, city);
  if (!c) return {};
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `/${c.stateSlug}/${c.citySlug}` },
  };
}

/* Cities with a verified photograph of their own. Each hero is a different
   frame from the one on that city's card, so the page does not repeat the
   homepage. It sits above the fold, so it is eager-loaded with a high fetch
   priority rather than lazy, and sized to the column it renders in. */
const HAS_HERO = new Set(['philadelphia', 'tampa', 'nashville', 'charlotte', 'austin']);

const RELATED = [
  { href: '/blog/what-is-black-car-service', text: 'The five ways people book a chauffeur.' },
  { href: '/fleet', text: 'Seats and luggage capacity by vehicle.' },
  { href: '/cities', text: 'Five metros and their airports.' },
  { href: '/booking', text: 'Quote this city before you book.' },
];

export default async function CityPage({ params }) {
  const { state, city } = await params;
  const c = getCity(state, city);
  if (!c) notFound();
  const calendar = getEvents(state, city);
  const notice = getVenueNotice(state, city);

  /* No state crumb. There are no state pages on this site by design, so
     "Pennsylvania" sat in the middle of the trail with nothing to link to,
     and Google rejected the whole BreadcrumbList with "Missing field item".
     Google allows only the last crumb to be unlinked. */
  const trail = [
    { name: 'Home', href: '/' },
    { name: 'Cities', href: '/cities' },
    { name: c.cityName },
  ];

  return (
    <>
      <Schema
        data={graph(
          breadcrumbSchema(trail),
          serviceSchema({
            name: `${c.cityName} car service`,
            description: c.description,
            areaServed: {
              '@type': 'City',
              name: c.cityName,
              containedInPlace: { '@type': 'State', name: c.stateName },
            },
            url: `/${c.stateSlug}/${c.citySlug}`,
          }),
          faqSchema(c.faqs)
        )}
      />
      <Breadcrumb trail={trail} />

      {/* Hero */}
      {/* The city photograph fills the whole hero rather than sitting in a
          panel on the right. It is decorative here - the h1 already names the
          city - so it carries an empty alt, and two scrims sit over it so the
          ivory text keeps its contrast whatever the photograph is doing
          behind it. */}
      <section className="relative overflow-hidden bg-obsidian py-20 lg:py-28 border-b border-obsidian-border">
        {HAS_HERO.has(c.citySlug) && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/city-${c.citySlug}-hero.webp`}
              alt=""
              aria-hidden="true"
              width={1600}
              height={900}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Light enough to see the city, dark enough on the left that the
                ivory text keeps well past the 4.5:1 it needs. */}
            <div aria-hidden="true" className="absolute inset-0 bg-obsidian/45" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent"
            />
          </>
        )}
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl flex flex-col gap-5">
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              {c.h1}
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">{c.intro}</p>
            <Updated date={c.updated} />
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Get a flat rate
              </Link>
              <Link
                href="/contact"
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Airport */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-3xl lg:text-4xl font-semibold">
                {c.airport.name} ({c.airport.code})
              </h2>
              <p className="text-base text-charcoal-muted leading-relaxed">{c.airportLead}</p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                <strong className="text-charcoal font-semibold">Where to meet the car:</strong>{' '}
                {c.airport.pickup}
              </p>
              {c.airport.hasPage && (
                <Link
                  href={`/${c.stateSlug}/${c.citySlug}/airport-car-service`}
                  className="text-sm font-semibold text-charcoal hover:text-champagne transition-colors"
                >
                  {c.airport.code} airport car service in detail &rarr;
                </Link>
              )}
            </div>

            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-4">
              <h3 className="font-display text-2xl font-semibold">Booked most often here</h3>
              <ul className="flex flex-col gap-2 text-sm text-charcoal-muted">
                {c.bookedMost.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-champagne-ink" aria-hidden="true">&bull;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pickup areas */}
      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
                Where we pick up in and around {c.cityName}
              </h2>
              <p className="text-base text-ivory-muted leading-relaxed">{c.pickupLead}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/booking"
                  className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
                >
                  Get a flat rate
                </Link>
                <Link
                  href="/services/airport-transfers"
                  className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
                >
                  How airport transfers work &rarr;
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                {c.neighbourhoods.map((n) => (
                  <li key={n} className="flex gap-2 text-sm text-ivory-muted">
                    <span className="text-champagne shrink-0" aria-hidden="true">&bull;</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {c.fares && (
        <CityFares
          city={c.cityName}
          routes={c.fares}
          stateSlug={c.stateSlug}
          citySlug={c.citySlug}
        />
      )}

      {/* Local knowledge. This is the section that earns the page: the roads,
          closures and event patterns a chauffeur working this city plans
          around, written per city from researched sources. */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20 border-b border-pearl-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold">{c.localTitle}</h2>
            {c.local.map((para) => (
              <p key={para.slice(0, 40)} className="text-base text-charcoal-muted leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {calendar && <EventCalendar calendar={calendar} cityName={c.cityName} />}
      {notice && <VenueNotice notice={notice} cityName={c.cityName} />}

      <Faq faqs={c.faqs} />

      {/* Related */}
      <section className="bg-obsidian border-t border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RELATED.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="bg-obsidian-card border border-obsidian-border hover:border-champagne rounded-xl p-5 transition-colors"
              >
                <p className="text-sm text-ivory-muted leading-relaxed">{r.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
