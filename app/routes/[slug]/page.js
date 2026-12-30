import Link from 'next/link';
import { notFound } from 'next/navigation';
import Schema from '@/components/Schema';
import RouteFare from '@/components/RouteFare';
import { routes, getRoute, siblingRoute } from '@/lib/routes';
import { getPlace, distanceBetween } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { site } from '@/lib/site';
import { POLICY } from '@/lib/policy';
import { imageSrc } from '@/lib/images';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

/* Only the ten routes in lib/routes.js exist. Without this, Next would
   answer /routes/anything with a rendered page at HTTP 200 - the soft 404
   that was found on the city routes on 28 Dec and fixed the same day. */
export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }) {
  const r = getRoute(params.slug);
  if (!r) return {};
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: `/routes/${r.slug}` },
    /* No openGraph block here on purpose. Declaring one replaces what the root
       layout and app/opengraph-image.png provide, and these pages lost their
       og:image, og:site_name and og:locale that way. Next fills og:title and
       og:description from the two fields above. */
  };
}

export default function RoutePage({ params }) {
  const r = getRoute(params.slug);
  if (!r) notFound();

  const d = distanceBetween(r.fromId, r.toId);
  const from = getPlace(r.fromId);
  const to = getPlace(r.toId);
  if (!d || d.estimated || !from || !to) notFound();

  const sedan = quote({ vehicle: 'sedan', miles: d.miles, airport: true });
  const sibling = siblingRoute(r.slug);
  const cityHref = `/${r.stateSlug}/${r.citySlug}`;
  const airportHref = `${cityHref}/airport-car-service`;

  const trail = [
    { name: 'Home', href: '/' },
    { name: 'Routes', href: '/routes' },
    { name: `${r.code} to ${r.destination}`, url: `/routes/${r.slug}` },
  ];

  return (
    <>
      <Schema
        data={graph(
          breadcrumbSchema(trail),
          serviceSchema({
            name: `${r.code} to ${r.destination} car service`,
            description: r.description,
            areaServed: r.cityName,
            url: `${site.url}/routes/${r.slug}`,
          }),
          faqSchema(r.faqs),
        )}
      />

      {/* ---------------------------------------------------- answer first */}
      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-ivory-muted">
              <li><Link href="/" className="hover:text-champagne transition-colors">Home</Link></li>
              <li aria-hidden="true">·</li>
              <li><Link href="/routes" className="hover:text-champagne transition-colors">Routes</Link></li>
              <li aria-hidden="true">·</li>
              <li className="text-champagne">{r.code} to {r.destination}</li>
            </ol>
          </nav>

          <div className="max-w-3xl flex flex-col gap-5">
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              {r.h1}
            </h1>

            {/* The first 60 words carry the answer: price, distance, time.
                That is what the AI Overview for this kind of search is
                assembled from, and what a visitor came to find out. */}
            <p className="text-lg text-ivory-muted leading-relaxed">
              A private car from {from.name} to {to.name} is{' '}
              <strong className="text-champagne font-semibold">
                {rateCard.currency}{sedan.total.toFixed(2)}
              </strong>{' '}
              in a sedan, agreed before you book and not changed afterwards. The journey is{' '}
              <strong className="text-ivory font-semibold">{d.miles} measured miles</strong> and
              normally takes{' '}
              <strong className="text-ivory font-semibold">{r.typicalMinutes} minutes</strong>
              {r.worstCase ? <> &mdash; {r.worstCase}</> : null}.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Get this flat rate
              </Link>
              <Link
                href={airportHref}
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                {r.code} airport car service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RouteFare route={r} />

      {/* ------------------------------------------------------- the road */}
      {/* A photograph of the destination, when one has been supplied. */}
      {imageSrc('route', r.slug) && (
        <div className="bg-obsidian">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-14 lg:pb-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc('route', r.slug)}
              alt=""
              aria-hidden="true"
              width={1600}
              height={700}
              className="w-full aspect-[16/7] object-cover rounded-2xl border border-obsidian-border"
            />
          </div>
        </div>
      )}

      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              The road, and what goes wrong on it
            </h2>
            {r.road.map((p, i) => (
              <p key={i} className="text-base text-charcoal-muted leading-relaxed">{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------- where the car waits */}
      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              Where the car waits at {r.code}
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">{r.pickup}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ late and delayed */}
      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              If the flight is late
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Book with the flight number rather than a pickup time. The chauffeur is dispatched
              against the aircraft, so a delayed landing moves the pickup and changes nothing
              about the fare. Airport arrivals carry {POLICY.waitAirport} minutes of
              complimentary waiting from the moment you land.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">{r.delayNote}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- against an app or a cab */}
      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              Against a ride app or a taxi
            </h2>
            {r.vsRideshare.map((p, i) => (
              <p key={i} className="text-base text-ivory-muted leading-relaxed">{p}</p>
            ))}
            <p className="text-sm text-ivory-muted leading-relaxed">
              The two are compared in full, using Uber&rsquo;s own published terms, in{' '}
              <Link href="/guides/black-car-service-vs-uber-black" className="text-champagne hover:underline">
                black car service vs Uber Black
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- who takes it */}
      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              Who travels this way
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">{r.whoTakesIt}</p>
            <h3 className="font-display text-xl font-semibold text-charcoal mt-3">
              Luggage, and how many people fit
            </h3>
            <p className="text-base text-charcoal-muted leading-relaxed">{r.luggageNote}</p>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              The seats and large bags for each class are in the fare table above, and the fare
              is the same figure whichever of them you pick it from.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- the way back */}
      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              The journey back
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">{r.returnLeg}</p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- FAQs */}
      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mb-8">
            {r.code} to {r.destination}: common questions
          </h2>
          <dl className="max-w-3xl flex flex-col gap-7">
            {r.faqs.map((f) => (
              <div key={f.q} className="flex flex-col gap-2">
                <dt className="font-display text-xl font-semibold text-charcoal">{f.q}</dt>
                <dd className="text-base text-charcoal-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------ links and sources */}
      <section className="bg-obsidian border-t border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">Related</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href={cityHref} className="text-base text-ivory-muted hover:text-ivory">
                  {r.cityName} car service
                </Link>
              </li>
              <li>
                <Link href={airportHref} className="text-base text-ivory-muted hover:text-ivory">
                  {r.code} airport car service
                </Link>
              </li>
              {sibling && (
                <li>
                  <Link href={`/routes/${sibling.slug}`} className="text-base text-ivory-muted hover:text-ivory">
                    {sibling.code} to {sibling.destination}
                  </Link>
                </li>
              )}
              <li>
                <Link href="/routes" className="text-base text-ivory-muted hover:text-ivory">
                  All routes
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">
              Where these facts come from
            </h2>
            <ul className="flex flex-col gap-2">
              {r.sources.map((s) => (
                <li key={s.label} className="text-sm text-ivory-muted leading-relaxed">
                  <span className="font-semibold text-ivory">{s.label}</span> &mdash; {s.note}
                </li>
              ))}
            </ul>
            <p className="text-xs text-ivory-muted mt-2">
              Distance measured on a real route, not estimated. Page checked {r.updated}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
