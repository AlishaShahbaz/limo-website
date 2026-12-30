import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import GuideTable from '@/components/GuideTable';
import Faq from '@/components/Faq';
import Updated from '@/components/Updated';
import { getGuide } from '@/lib/guides';
import { imageSrc } from '@/lib/images';
import { rateCard } from '@/lib/rate-card';
import { POLICY } from '@/lib/policy';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';

const g = getGuide('black-car-service-vs-uber-black');

export const metadata = {
  title: g.title,
  description: g.description,
  alternates: { canonical: `/guides/${g.slug}` },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Black car vs Uber Black' },
];

const money = (n) => `${rateCard.currency}${n}`;
const pct = Math.round(rateCard.gratuityRate * 100);

const faqs = [
  {
    q: 'Which one is cheaper?',
    a: 'Off-peak, usually the app. A short city hop at eleven in the morning is the case Uber Black is built for and it is hard to beat on price. The comparison changes at the times business travellers actually need a car, because an on-demand app price is set by demand and a booked fare is not.',
  },
  {
    q: 'How many people fit in each?',
    a: `Uber\u2019s own pages put Uber Black at four passengers including yourself and Uber Black SUV at six. Our Premium Sedan carries ${rateCard.vehicles.sedan.pax} and our Premium SUV ${rateCard.vehicles.suv.pax}, so Uber Black takes one more than our sedan. Above six, an app has nothing and the Executive Sprinter carries ${rateCard.vehicles.sprinter.pax}.`,
  },
  {
    q: 'What happens to each if my flight is three hours late?',
    a: `Uber publishes a grace period of two minutes at an airport before wait-time fees begin, and an on-demand ride is requested when you land rather than held for you. A booked car is dispatched against the aircraft and carries ${POLICY.waitAirport} minutes of complimentary waiting from the moment you land, with the fare unchanged.`,
  },
  {
    q: 'Is the gratuity included in either?',
    a: `In ours, yes: the ${pct}% chauffeur gratuity is already inside every figure we publish. With an app the gratuity is added by you afterwards, so an app quote and our quote are not the same kind of number until you add it.`,
  },
];

export default function VsUberGuide() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs))} />

      <Breadcrumb trail={trail} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Honest comparison
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              {g.h1}
            </h1>
            <p className="text-lg text-ivory-muted leading-relaxed">
              They are not the same product sold two ways. An app is priced by demand at the
              moment you request it and gives you{' '}
              <strong className="text-champagne">two minutes</strong> of grace at an airport
              before wait fees begin. A booked car is priced before it moves and holds{' '}
              <strong className="text-champagne">{POLICY.waitAirport} minutes</strong> from
              the moment you land. Which is better depends entirely on whether your plans can
              move.
            </p>
            <Updated date={g.updated} />
          </div>
        </div>
      </section>
      {imageSrc('guide', g.slug) && (
        <div className="bg-obsidian">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-14 lg:pb-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc('guide', g.slug)}
              alt=""
              aria-hidden="true"
              width={1200}
              height={700}
              fetchPriority="high"
              className="w-full aspect-[12/7] object-cover rounded-2xl border border-obsidian-border"
            />
          </div>
        </div>
      )}


      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-4 mb-8">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              The differences that actually change your day
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Everything in the Uber Black column comes from Uber&rsquo;s own published pages,
              not from our reading of them.
            </p>
          </div>

          <GuideTable
            tone="light"
            caption="Uber Black compared with a booked black car service"
            columns={['', 'Uber Black', 'A booked car']}
            rows={[
              ['Price is set', 'By demand when you request, or fixed upfront with Uber Reserve', 'When you book, and it does not move'],
              ['Grace at an airport', '2 minutes before wait fees', `${POLICY.waitAirport} minutes from landing`],
              ['Grace elsewhere', '5 minutes before wait fees', `${POLICY.waitCurb} minutes`],
              ['Gratuity', 'Added by you afterwards', `${pct}% already inside the figure`],
              ['Passengers', '4 in a Black, 6 in a Black SUV', `${rateCard.vehicles.sedan.pax} in a sedan, ${rateCard.vehicles.suv.pax} in an SUV, ${rateCard.vehicles.sprinter.pax} in a Sprinter`],
              ['Booking ahead', 'Up to 90 days with Uber Reserve', 'Any date, with the fare fixed'],
              ['Who arrives', 'Whichever eligible driver is matched', 'A chauffeur assigned to the booking'],
              ['Largest vehicle', 'Black SUV, 6 passengers', `Motor coach, ${rateCard.vehicles.motorcoach.pax} passengers`],
            ]}
          />
        </div>
      </section>

      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              When Uber Black is the better choice
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">
              There are two cases where we would tell you to open the app, and pretending
              otherwise would not survive your first trip.
            </p>
            <p className="text-base text-ivory-muted leading-relaxed">
              <strong className="text-ivory">When the plan might change.</strong> If you do not
              yet know whether you are leaving at six or at nine, an app costs you nothing to
              not use. A booked car is a commitment, and our cancellation window on a sedan or
              SUV is {POLICY.cancelCar} hours.
            </p>
            <p className="text-base text-ivory-muted leading-relaxed">
              <strong className="text-ivory">When it is a short hop at a quiet hour.</strong> A
              two-mile ride across a city at eleven in the morning is exactly the trip an app
              prices well. A booked car carries a minimum fare, and on a journey that short the
              minimum is most of what you would pay.
            </p>
            <p className="text-base text-ivory-muted leading-relaxed">
              The case flips when the time is fixed and the stakes are not trivial: an early
              flight, a client collection, a wedding, a group of nine. Those are the trips
              where a price that moves, or a car that has to be found when you land, is the
              thing that goes wrong.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              The airport detail most comparisons miss
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Airports do not treat the two the same, and it is not about the service level.
              It is about which kerb each is allowed to use, which is decided by the airport,
              not by the operator.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              At Austin-Bergstrom, ride apps and taxis both collect from the ground level under
              the Consolidated Rental Car Facility behind the Red Garage, reached by a tram
              from the Red Garage first floor; a pre-booked car meets you kerbside or at
              baggage claim. At Philadelphia, pre-booked vehicles use Zone 6 while taxis use
              Zone 5 and ride apps Zone 7. At Charlotte, every ride-app pickup happens at Zone
              E on the lower Arrivals level, with drivers queueing first-in, first-out from a
              staging lot off the highway.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              At Nashville the two are in the same building, and we say so on that route&rsquo;s
              own page rather than claim an advantage we do not have there.
            </p>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Each{' '}
              <Link href="/routes" className="text-champagne-ink underline hover:no-underline">
                route page
              </Link>{' '}
              carries the pickup point for that airport.
            </p>
          </div>
        </div>
      </section>

      <Faq faqs={faqs} heading="Black car service vs Uber Black: common questions" />

      <section className="bg-obsidian border-t border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">Related</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/guides/airport-car-service-cost" className="text-base text-ivory-muted hover:text-ivory">
                  What an airport car service costs
                </Link>
              </li>
              <li>
                <Link href="/services/corporate-car-service" className="text-base text-ivory-muted hover:text-ivory">
                  Corporate car service
                </Link>
              </li>
              <li>
                <Link href="/routes" className="text-base text-ivory-muted hover:text-ivory">
                  Airport routes and published fares
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-base text-ivory-muted hover:text-ivory">
                  Waiting time and cancellation terms
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">
              Where these figures come from
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-ivory-muted leading-relaxed">
              <li>
                Uber Black capacity, wait-time grace periods, upfront pricing and the 90-day
                Uber Reserve window: Uber&rsquo;s own product pages, read December 2026.
              </li>
              <li>
                Airport pickup points: each airport&rsquo;s own ground transportation pages,
                read December 2026.
              </li>
              <li>Our figures: this site&rsquo;s rate card and published terms.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
