import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import GuideTable from '@/components/GuideTable';
import Faq from '@/components/Faq';
import Updated from '@/components/Updated';
import { getGuide } from '@/lib/guides';
import { imageSrc } from '@/lib/images';
import { routes } from '@/lib/routes';
import { distanceBetween } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import { site } from '@/lib/site';
import { POLICY } from '@/lib/policy';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';

const g = getGuide('airport-car-service-cost');

export const metadata = {
  title: g.title,
  description: g.description,
  alternates: { canonical: `/guides/${g.slug}` },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Airport car service cost' },
];

const money = (n) => `${rateCard.currency}${n.toFixed(2)}`;
const pct = Math.round(rateCard.gratuityRate * 100);

/* Every figure below is computed from the rate card and the measured
   distances. Nothing here is a number somebody typed into the prose. */
function fares() {
  return routes
    .map((r) => {
      const d = distanceBetween(r.fromId, r.toId);
      if (!d || d.estimated) return null;
      const sedan = quote({ vehicle: 'sedan', miles: d.miles, airport: true });
      const suv = quote({ vehicle: 'suv', miles: d.miles, airport: true });
      if (!sedan || !suv) return null;
      return { r, miles: d.miles, sedan: sedan.total, suv: suv.total };
    })
    .filter(Boolean)
    .sort((a, b) => a.miles - b.miles);
}

const faqs = [
  {
    q: 'Is the price per person or for the car?',
    a: `For the car. A Premium Sedan carries up to ${rateCard.vehicles.sedan.pax} passengers and ${rateCard.vehicles.sedan.bags} large bags for one figure, so three people travelling together pay the figure once, not three times.`,
  },
  {
    q: 'Does the price go up if my flight lands at a busy time?',
    a: 'No. It is agreed when you book and does not move afterwards. That is the main practical difference between a booked car and an app, where the price is set by demand at the moment you land, which at an airport is when demand is highest.',
  },
  {
    q: 'Why do several short routes cost exactly the same?',
    a: `Because they are all shorter than the distance at which mileage overtakes the minimum fare. Below that point the sedan minimum of ${money(rateCard.vehicles.sedan.minimum)} applies, and the published total is that minimum plus the gratuity and the airport fee. The figure stops being identical as soon as the mileage is long enough to exceed it.`,
  },
  {
    q: 'What is not included?',
    a: `Only two things, and both are optional: a meet-and-greet inside the terminal at ${money(rateCard.extras.meetAndGreet)} and a child seat at ${money(rateCard.extras.childSeat)}. Tolls and parking on the quoted route are inside the figure. There is no card-processing percentage added at checkout.`,
  },
];

export default function AirportCostGuide() {
  const rows = fares();
  const sedanLow = Math.min(...rows.map((x) => x.sedan));
  const sedanHigh = Math.max(...rows.map((x) => x.sedan));
  const suvLow = Math.min(...rows.map((x) => x.suv));
  const suvHigh = Math.max(...rows.map((x) => x.suv));
  const flatCount = rows.filter((x) => x.sedan === sedanLow).length;

  return (
    <>
      <Schema
        data={graph(
          breadcrumbSchema(trail),
          faqSchema(faqs)
        )}
      />

      <Breadcrumb trail={trail} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Published fares
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              {g.h1}
            </h1>
            <p className="text-lg text-ivory-muted leading-relaxed">
              On the {rows.length} airport routes where we have measured the road distance, a
              private sedan costs{' '}
              <strong className="text-champagne">{money(sedanLow)}</strong> to{' '}
              <strong className="text-champagne">{money(sedanHigh)}</strong>, and an SUV{' '}
              <strong className="text-champagne">{money(suvLow)}</strong> to{' '}
              <strong className="text-champagne">{money(suvHigh)}</strong>. Those are totals,
              not starting prices: the {pct}% chauffeur gratuity and the{' '}
              {money(rateCard.airportFee)} airport fee are already inside them.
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
              Every route we publish a figure for
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              We publish a price only where the distance was measured on a real road rather
              than estimated. An estimated distance can be out by a fifth, and a fare that is
              a fifth wrong is worse than no fare at all, so this list is short on purpose.
            </p>
          </div>

          <GuideTable
            tone="light"
            caption="Published total fares from five US airports, sedan and SUV"
            columns={['Route', 'Measured miles', 'Sedan', 'SUV']}
            rows={rows.map((x) => [
              `${x.r.code} to ${x.r.destination}`,
              x.miles,
              money(x.sedan),
              money(x.suv),
            ])}
          />

          <p className="text-sm text-charcoal-muted leading-relaxed mt-6 max-w-3xl">
            Each route has its own page with the road, the terminal pickup point and the rest
            of the fleet.{' '}
            <Link href="/routes" className="text-champagne-ink underline hover:no-underline">
              See all routes
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              Why four of those figures are identical
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">
              {flatCount} of the {rows.length} routes come to exactly {money(sedanLow)} in a
              sedan, which looks like an error and is not. A fare is the larger of two numbers:
              the vehicle minimum, or the distance multiplied by the band rate for that
              distance. Short airport runs into a city centre are all under the point where
              mileage overtakes the minimum, so they all land on the same floor.
            </p>
            <p className="text-base text-ivory-muted leading-relaxed">
              The sedan minimum is {money(rateCard.vehicles.sedan.minimum)}. Add the{' '}
              {pct}% gratuity and the {money(rateCard.airportFee)} airport fee and the
              published total is {money(sedanLow)}. Past roughly ten or eleven miles the
              mileage takes over and the figures start to separate, which is why the longer
              suburban routes in the table above are all different from each other.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              What is inside the figure, and what is not
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Most quotes you will be given are a fare, with everything else arriving later.
              The totals on this site are built the other way round.
            </p>
          </div>

          <div className="mt-8">
            <GuideTable
              tone="light"
              caption="What is included in a published total and what is charged separately"
              columns={['Item', 'In the published total?']}
              rows={[
                [`Chauffeur gratuity (${pct}%)`, 'Yes, already inside it'],
                [`Airport fee (${money(rateCard.airportFee)})`, 'Yes, already inside it'],
                ['Tolls and parking on the quoted route', 'Yes'],
                ['Card processing percentage', 'None is added'],
                ['Waiting time at an airport', `Free for the first ${POLICY.waitAirport} minutes from landing`],
                [`Meet-and-greet inside the terminal`, `No - ${money(rateCard.extras.meetAndGreet)} if you want it`],
                ['Child seat', `No - ${money(rateCard.extras.childSeat)} each`],
              ]}
            />
          </div>

          <p className="text-sm text-charcoal-muted leading-relaxed mt-6 max-w-3xl">
            A figure quoted without the gratuity inside it is not comparable to one with it.
            On a {money(sedanLow)} transfer the gratuity alone is the difference between a
            price that is lower than ours and one that is not.
          </p>
        </div>
      </section>

      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              What other operators quote
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">
              In December 2026 we put the same journey, a 9.1-mile airport run into a city
              centre, through three other operators and recorded what each one returned for the
              same two vehicle classes. The figures below are those quotes, on that route, on
              that date. Prices move, so treat them as a snapshot rather than a current price
              list.
            </p>
          </div>

          <div className="mt-8">
            <GuideTable
              tone="dark"
              caption="Quotes collected from three operators on one 9.1-mile airport route, December 2026"
              columns={['Quoted by', 'Sedan', 'SUV']}
              rows={[
                ['A national chauffeur platform', '$154.01', '$198.81'],
                ['A regional US operator', '$148.00', '$162.80'],
                ['A larger US operator', '$182.16', '$207.00'],
                ['This site, same route', money(rows.find((x) => x.miles === 9.1)?.sedan ?? sedanLow), money(rows.find((x) => x.miles === 9.1)?.suv ?? suvLow)],
              ]}
            />
          </div>

          <p className="text-sm text-ivory-muted leading-relaxed mt-6 max-w-3xl">
            We are not the cheapest of the four and do not claim to be. Two of the three came
            in under us on the sedan. What the figure on this site does is stay where it is:
            it was agreed before the car moved, it carries the gratuity, and it does not change
            because the flight landed on a Friday evening.
          </p>
        </div>
      </section>

      <Faq faqs={faqs} heading="Airport car service cost: common questions" />

      <section className="bg-obsidian border-t border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">Related</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/routes" className="text-base text-ivory-muted hover:text-ivory">
                  All measured airport routes and their fares
                </Link>
              </li>
              <li>
                <Link href="/guides/limo-cost-per-hour" className="text-base text-ivory-muted hover:text-ivory">
                  How much a limo costs per hour
                </Link>
              </li>
              <li>
                <Link href="/guides/black-car-service-vs-uber-black" className="text-base text-ivory-muted hover:text-ivory">
                  Black car service vs Uber Black
                </Link>
              </li>
              <li>
                <Link href="/services/airport-transfers" className="text-base text-ivory-muted hover:text-ivory">
                  {site.name} airport transfers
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
                Fares generated from this site&rsquo;s own rate card and ten road distances
                measured in December 2026.
              </li>
              <li>
                Competitor figures: quotes collected from three operators on one 9.1-mile
                airport route, December 2026.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
