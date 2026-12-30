import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import GuideTable from '@/components/GuideTable';
import Faq from '@/components/Faq';
import Updated from '@/components/Updated';
import { getGuide } from '@/lib/guides';
import { imageSrc } from '@/lib/images';
import { rateCard } from '@/lib/rate-card';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';

const g = getGuide('limo-cost-per-hour');

export const metadata = {
  title: g.title,
  description: g.description,
  alternates: { canonical: `/guides/${g.slug}` },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Limo cost per hour' },
];

const money = (n) => `${rateCard.currency}${n}`;
const pct = Math.round(rateCard.gratuityRate * 100);

/* The hourly classes, in the order the rate card sets them. Nothing is typed:
   if a rate moves in lib/rate-card.js this table moves with it. */
const HOURLY = ['sedan', 'suv', 'sprinter', 'stretch9', 'stretch16'];
const v = (id) => rateCard.vehicles[id];

const faqs = [
  {
    q: 'Why does a stretch limousine cost more per hour than a larger Sprinter?',
    a: 'Because it is a different product, not a bigger one. A stretch is a specialty vehicle booked mostly for weddings and proms, it sits idle between them, and every published rate we checked prices it above an executive van. A Sprinter works all week on corporate and airport runs, so its hour is cheaper to sell.',
  },
  {
    q: 'Is the minimum a deposit or a spend?',
    a: `A spend. A ${v('stretch9').minHours}-hour minimum on a stretch means you are booking and paying for ${v('stretch9').minHours} hours, whether the event runs that long or not. It is not held back or refunded against a shorter booking.`,
  },
  {
    q: 'Does the hourly rate include the gratuity?',
    a: `Yes. Every figure quoted on this site has the ${pct}% chauffeur gratuity already inside it. That is worth checking when you compare: an hourly rate quoted without it is not the same kind of number.`,
  },
  {
    q: 'Can I book a stretch limousine for a one-way transfer?',
    a: `No. The two stretches are hourly only, with a ${v('stretch9').minHours}-hour minimum. For a one-way airport transfer the sedan, SUV and Sprinter are the classes that carry a point-to-point fare.`,
  },
];

export default function HourlyCostGuide() {
  const rows = HOURLY.map((id) => {
    const c = v(id);
    return [
      c.name,
      `Up to ${c.pax}`,
      money(c.perHour),
      `${c.minHours} hours`,
      money(c.perHour * c.minHours),
    ];
  });

  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs))} />

      <Breadcrumb trail={trail} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Published rates
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              {g.h1}
            </h1>
            <p className="text-lg text-ivory-muted leading-relaxed">
              A stretch limousine is{' '}
              <strong className="text-champagne">{money(v('stretch9').perHour)} an hour</strong>{' '}
              with a {v('stretch9').minHours}-hour minimum, so{' '}
              {money(v('stretch9').perHour * v('stretch9').minHours)} is the smallest booking.
              A chauffeured sedan is {money(v('sedan').perHour)} an hour with a{' '}
              {v('sedan').minHours}-hour minimum. Both figures include the {pct}% chauffeur
              gratuity.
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
              Every hourly rate, with its minimum
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              The last column is the figure that actually matters. An hourly rate on its own
              tells you very little, because the minimum decides what the smallest possible
              booking costs.
            </p>
          </div>

          <GuideTable
            tone="light"
            caption="Hourly rates, minimum hours and minimum spend by vehicle class"
            columns={['Vehicle', 'Seats', 'Per hour', 'Minimum', 'Smallest booking']}
            rows={rows}
          />

          <p className="text-sm text-charcoal-muted leading-relaxed mt-6 max-w-3xl">
            Mini coaches and motor coaches are quoted by hand. Coach pricing turns on the day,
            the hours, the driver&rsquo;s overnight and the distance back to the depot, and a
            published figure for them would be one we could not honour.
          </p>
        </div>
      </section>

      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              How those rates sit against the market
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">
              These are published 2026 rates we read in December 2026, so you can see where our
              figures sit rather than take our word for it. The operator pricing guide is the
              one written for operators from their own costs, which makes its midpoint the
              most useful single reference; the rest are consumer-facing averages.
            </p>
          </div>

          <div className="mt-8">
            <GuideTable
              tone="dark"
              caption="Published 2026 hourly rate ranges for a stretch limousine and a stretch SUV"
              columns={['Source', 'Stretch limousine', 'Stretch SUV']}
              rows={[
                ['Operator pricing guide', '$125 to $275', '$150 to $350'],
                ['National marketplace average', '$95 to $165', '$140 to $275'],
                ['Philadelphia consumer average', '$75 to $150', '$100 to $250'],
                ['This site', money(v('stretch9').perHour), money(v('stretch16').perHour)],
              ]}
            />
          </div>

          <p className="text-base text-ivory-muted leading-relaxed mt-6 max-w-3xl">
            For an executive Sprinter the published band in one of our markets ran{' '}
            $175 to $225 an hour, with $195 the figure that recurred across operators. Ours is{' '}
            {money(v('sprinter').perHour)}, which sits just under that band.
          </p>
        </div>
      </section>

      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              The question nobody answers: why the stretch costs more than the van
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Look at the table again and something seems wrong. A{' '}
              {v('sprinter').pax}-seat Executive Sprinter is {money(v('sprinter').perHour)} an
              hour. A {v('stretch9').pax}-seat Stretch Limousine, which carries fewer people
              and less luggage, is {money(v('stretch9').perHour)}. The smaller vehicle costs
              more.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              That is not a mistake and it is not unique to us. A Sprinter earns its keep all
              week on corporate and airport work. A stretch is booked for weddings, proms and
              a handful of Saturdays, and spends the rest of its life parked. The hourly rate
              has to carry the idle time, which is why every source in the table above prices
              a stretch above an executive van as well.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              The same logic explains the largest step on our card. A{' '}
              {v('stretch16').pax}-seat Stretch SUV is {money(v('stretch16').perHour)}, which
              is {money(v('stretch16').perHour - v('stretch9').perHour)} above the stretch
              limousine where every other step on the ladder is {money(15)} to {money(25)}.
              A stretched Escalade or Hummer is a different vehicle from a stretched Lincoln,
              not a longer one, and the market prices it that way.
            </p>
          </div>
        </div>
      </section>

      <Faq faqs={faqs} heading="Hourly limo rates: common questions" />

      <section className="bg-obsidian border-t border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">Related</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/fleet" className="text-base text-ivory-muted hover:text-ivory">
                  The fleet, with seats and luggage for each class
                </Link>
              </li>
              <li>
                <Link href="/services/hourly-charter" className="text-base text-ivory-muted hover:text-ivory">
                  Hourly charter
                </Link>
              </li>
              <li>
                <Link href="/guides/airport-car-service-cost" className="text-base text-ivory-muted hover:text-ivory">
                  What an airport car service costs
                </Link>
              </li>
              <li>
                <Link href="/guides/how-far-in-advance-to-book" className="text-base text-ivory-muted hover:text-ivory">
                  How far in advance to book
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">
              Where these figures come from
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-ivory-muted leading-relaxed">
              <li>Our own rates: this site&rsquo;s rate card.</li>
              <li>
                Market ranges: published 2026 hourly rates from an operator pricing guide, two
                consumer marketplaces and a regional operator average, all read December 2026.
              </li>
              <li>
                Executive Sprinter band: five operators&rsquo; published hourly rates in one of
                our markets, read December 2026.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
