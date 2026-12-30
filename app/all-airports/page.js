import Link from 'next/link';
import Schema from '@/components/Schema';
import { cities } from '@/lib/cities';
import { routes } from '@/lib/routes';
import { distanceBetween } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { POLICY } from '@/lib/policy';
import { site } from '@/lib/site';
import { imageSrc } from '@/lib/images';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';

export const metadata = {
  title: 'All Airports We Serve | Bellcourt Limo Car Service',
  description:
    'Every airport we run cars at, with the exact zone the chauffeur waits in, the published fare to each measured destination, and what happens when the flight is late.',
  alternates: { canonical: '/all-airports' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'All airports', href: '/all-airports' },
];

/* One row per airport, built from the same data the airport pages render, so
   this index can never quote a fare or a pickup zone the page itself does not. */
function airports() {
  const out = [];
  for (const c of cities) {
    if (!c.airport || !c.airport.hasPage) continue;

    const fares = [];
    for (const r of routes) {
      if (r.citySlug !== c.citySlug) continue;
      const d = distanceBetween(r.fromId, r.toId);
      if (!d || d.estimated) continue;
      const sedan = quote({ vehicle: 'sedan', miles: d.miles, airport: true });
      if (!sedan || typeof sedan.total !== 'number') continue;
      fares.push({
        slug: r.slug,
        to: r.destination,
        miles: d.miles,
        minutes: r.typicalMinutes,
        total: sedan.total,
      });
    }
    fares.sort((a, b) => a.miles - b.miles);

    out.push({
      code: c.airport.code,
      name: c.airport.name,
      pickup: c.airport.pickup,
      cityName: c.cityName,
      stateName: c.stateName,
      stateAbbr: c.stateAbbr,
      href: `/${c.stateSlug}/${c.citySlug}/airport-car-service`,
      cityHref: `/${c.stateSlug}/${c.citySlug}`,
      pic: imageSrc('airport', c.airport.code.toLowerCase()),
      fares,
    });
  }
  out.sort((a, b) => a.code.localeCompare(b.code));
  return out;
}

const faqs = [
  {
    q: 'Which airports does Bellcourt Limo cover?',
    a: 'Five: PHL in Philadelphia, BNA in Nashville, TPA in Tampa, CLT in Charlotte and AUS in Austin. We list an airport only where we run cars today and hold the current pickup instructions for that terminal, which is why the list is short.',
  },
  {
    q: 'Where does the chauffeur meet me?',
    a: 'It differs by airport, and the difference matters. Austin allows chauffeurs to meet you inside at baggage claim; Philadelphia uses Zone 6 on the Arrivals level, which is neither the taxi lane nor the ride-app lane; Nashville uses the South Wing of the Ground Transportation Center. Each airport page names the exact spot.',
  },
  {
    q: 'What happens if my flight is late?',
    a: `Nothing, and it costs nothing. Give us the flight number instead of a pickup time and the car is dispatched against the aircraft, so the booking moves with the flight. Waiting is free for ${POLICY.waitAirport} minutes from the moment you land.`,
  },
  {
    q: 'Is the price on these pages the price I pay?',
    a: `Yes. Every published fare already contains the ${rateCard.currency}${POLICY.airportFee} airport fee and the ${POLICY.gratuity}% gratuity, and it does not move with demand. The fare is agreed before the car is dispatched.`,
  },
  {
    q: 'Can you collect from an international arrival?',
    a: 'Yes. Immigration and baggage take longer than a domestic arrival, and the free waiting time is counted from the moment the aircraft lands rather than from a time guessed at booking, so a slow queue is not your problem.',
  },
];

const steps = [
  [
    'Book with the flight number',
    'Airline and flight number rather than a clock time. The rate is agreed at this point and does not change afterwards.',
  ],
  [
    'The flight is tracked',
    'The chauffeur is dispatched against the aircraft, so an early landing and a two-hour delay are both handled without a phone call or a new price.',
  ],
  [
    'You are met where that terminal says',
    'Not the taxi rank and not the ride-app lane. Each airport assigns limousines a specific zone, and the confirmation names yours.',
  ],
  [
    `Waiting is free for ${POLICY.waitAirport} minutes`,
    `Counted from landing rather than from a booked time, so immigration and baggage come out of our clock instead of yours. After that it is ${POLICY.waitFeeFrom}.`,
  ],
];

const included = [
  [
    `The ${rateCard.currency}${POLICY.airportFee} airport fee`,
    'Already inside the published total, not added at the end.',
  ],
  [`${POLICY.gratuity}% gratuity`, 'Also inside it. There is nothing to work out in the car.'],
  ['Flight tracking and the free waiting time', 'Not an add-on and not a premium tier.'],
  [
    'A fixed total, agreed first',
    'Rush hour, a holiday weekend or a delayed landing do not change the figure.',
  ],
];

export default function AllAirportsPage() {
  const list = airports();
  const states = [...new Set(list.map((a) => a.stateName))];

  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs))} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Airport transportation
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              Airport black car and limo service
            </h1>
            <p className="text-lg text-ivory-muted leading-relaxed">
              {site.name} runs chauffeured cars at {list.length} US airports across{' '}
              {states.length} states. Book with the flight number and the car is dispatched
              against the aircraft, the chauffeur waits in the zone that terminal actually
              assigns to limousines, and the total is fixed before anyone moves.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory-muted">
              <span>
                <span className="text-champagne font-semibold">{POLICY.waitAirport} min</span>{' '}
                free wait from landing
              </span>
              <span>
                <span className="text-champagne font-semibold">{POLICY.gratuity}% gratuity</span>{' '}
                already inside the fare
              </span>
              <span>
                <span className="text-champagne font-semibold">No surge</span> pricing
              </span>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Get a flat rate
              </Link>
              <Link
                href="/guides/airport-car-service-cost"
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                What it costs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-pearl border-b border-pearl-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
            Every airport, at a glance
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed max-w-3xl mb-7">
            The fare shown is the sedan total to the nearest destination we have measured on a
            real road, with the airport fee and gratuity already in it. Larger vehicles and
            further destinations are on each airport&rsquo;s own page.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-pearl-border text-left">
                  <th className="py-3 pr-4 font-semibold text-charcoal">Airport</th>
                  <th className="py-3 pr-4 font-semibold text-charcoal">City</th>
                  <th className="py-3 pr-4 font-semibold text-charcoal">Nearest measured run</th>
                  <th className="py-3 pr-4 font-semibold text-charcoal">Typical drive</th>
                  <th className="py-3 font-semibold text-charcoal">Sedan, all in</th>
                </tr>
              </thead>
              <tbody>
                {list.map((a) => {
                  const f = a.fares[0];
                  return (
                    <tr key={a.code} className="border-b border-pearl-border align-top">
                      <td className="py-3 pr-4">
                        <Link
                          href={a.href}
                          className="font-semibold text-champagne-ink underline hover:no-underline"
                        >
                          {a.code}
                        </Link>
                        <span className="block text-charcoal-muted text-xs mt-0.5">{a.name}</span>
                      </td>
                      <td className="py-3 pr-4 text-charcoal-muted">
                        {a.cityName}, {a.stateAbbr}
                      </td>
                      <td className="py-3 pr-4 text-charcoal-muted">
                        {f ? `${f.to} · ${f.miles} mi` : '—'}
                      </td>
                      <td className="py-3 pr-4 text-charcoal-muted">{f ? `${f.minutes} min` : '—'}</td>
                      <td className="py-3 font-semibold text-charcoal tabular-nums">
                        {f ? `${rateCard.currency}${f.total.toFixed(2)}` : 'On quote'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-ivory mb-7">Airport guides</h2>

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((a) => (
              <li key={a.code}>
                <div className="group h-full border border-obsidian-border hover:border-champagne rounded-xl overflow-hidden transition-colors flex flex-col">
                  {a.pic && (
                    <Link href={a.href} className="block" tabIndex={-1} aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={a.pic}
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
                    <Link href={a.href} className="block">
                      <span className="block font-display text-xl font-semibold text-ivory group-hover:text-champagne transition-colors">
                        {a.name} ({a.code})
                      </span>
                      <span className="block text-sm text-ivory-muted mt-1">
                        {a.cityName}, {a.stateName}
                      </span>
                    </Link>

                    <p className="text-sm text-ivory-muted leading-relaxed">
                      <span className="text-ivory font-semibold">Where the car waits: </span>
                      {a.pickup}
                    </p>

                    {a.fares.length > 0 && (
                      <ul className="flex flex-col gap-1">
                        {a.fares.map((f) => (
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

                    <div className="mt-auto pt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      <Link href={a.href} className="text-champagne hover:underline">
                        {a.code} airport car service &rarr;
                      </Link>
                      <Link href={a.cityHref} className="text-ivory-muted hover:text-ivory">
                        {a.cityName} car service
                      </Link>
                    </div>
                  </div>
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
                How an airport pickup runs
              </h2>
              <p className="text-base text-charcoal-muted leading-relaxed mb-5">
                The part people get wrong is the pickup time. Give us the flight number instead
                and the booking stops depending on a guess.
              </p>
              <ol className="flex flex-col gap-4">
                {steps.map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-champagne text-obsidian font-semibold text-sm grid place-items-center">
                      {i + 1}
                    </span>
                    <span className="block">
                      <span className="block font-semibold text-charcoal">{t}</span>
                      <span className="block text-sm text-charcoal-muted leading-relaxed mt-1">
                        {d}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
                What the fare already contains
              </h2>
              <p className="text-base text-charcoal-muted leading-relaxed mb-5">
                The number on an airport page is the number charged. Nothing is added at the kerb
                and nothing moves with demand.
              </p>
              <ul className="flex flex-col gap-3">
                {included.map(([t, d]) => (
                  <li key={t} className="border-l-2 border-champagne pl-4">
                    <span className="block font-semibold text-charcoal text-sm">{t}</span>
                    <span className="block text-sm text-charcoal-muted leading-relaxed mt-0.5">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-charcoal-muted leading-relaxed mt-5">
                We also publish what three other operators quoted on the same runs, including
                where they came in under us:{' '}
                <Link
                  href="/guides/airport-car-service-cost"
                  className="text-champagne-ink underline hover:no-underline"
                >
                  what an airport car service costs
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian border-b border-obsidian-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-2 max-w-5xl">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ivory mb-3">
                Domestic arrivals
              </h2>
              <p className="text-base text-ivory-muted leading-relaxed">
                Send the airline, flight number and date. At most of these airports the chauffeur
                holds in a staging area and is called forward as you reach the assigned zone, so
                the car arrives when you do rather than circling the terminal. Where the airport
                permits a chauffeur inside &mdash; Austin is the clearest case &mdash; you can be
                met at baggage claim instead.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-ivory mb-3">
                International arrivals
              </h2>
              <p className="text-base text-ivory-muted leading-relaxed">
                Same booking, longer walk. Immigration, baggage reclaim and customs can add an
                hour nobody can predict when booking, which is exactly why the{' '}
                {POLICY.waitAirport} free minutes run from the moment the aircraft lands. Tell us
                if you are connecting onward and the car is held against the arriving flight
                rather than the connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-pearl border-b border-pearl-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-charcoal mb-7">
            Airport questions
          </h2>
          <dl className="flex flex-col gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-pearl-border pb-6 last:border-0">
                <dt className="font-display text-lg font-semibold text-charcoal mb-2">{f.q}</dt>
                <dd className="text-base text-charcoal-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-obsidian py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl font-semibold text-ivory mb-3">
            Flying into somewhere else?
          </h2>
          <p className="text-base text-ivory-muted leading-relaxed">
            Any address in the metros above is quoted the same way, at a flat rate agreed before
            the car moves. The airports on this page are the ones we hold real pickup instructions
            for, which is why we do not list every field in the country.
          </p>
          <p className="text-sm text-ivory-muted leading-relaxed mt-4">
            See every measured{' '}
            <Link href="/routes" className="text-champagne underline hover:no-underline">
              route and fare
            </Link>
            , the{' '}
            <Link href="/cities" className="text-champagne underline hover:no-underline">
              cities we cover
            </Link>
            , or the{' '}
            <Link href="/fleet" className="text-champagne underline hover:no-underline">
              fleet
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
