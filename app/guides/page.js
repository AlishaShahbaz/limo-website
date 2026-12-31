import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { guides } from '@/lib/guides';
import { imageSrc } from '@/lib/images';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { rateCard } from '@/lib/rate-card';
import { POLICY } from '@/lib/policy';

export const metadata = {
  title: 'Guides | What a Car Service Costs and How to Book One',
  description:
    'Four straight answers with the numbers attached: what an airport transfer costs, hourly limo rates, how we compare with Uber Black, and how far ahead to book.',
  alternates: { canonical: '/guides' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Guides' },
];


const guideFaqs = [
  {
    q: 'Why publish prices when nobody else does?',
    a: 'Because the question people actually ask is what it costs, and a quote form is not an answer. Every figure in these guides is generated from the same rate card the checkout uses, so none of them can drift out of date on their own.',
  },
  {
    q: 'Are these guides written to sell to me?',
    a: 'They are written to be accurate first. The airport cost guide says plainly that two of the three operators we quoted came in under us, and the Uber comparison names the two situations where Uber Black is the better choice.',
  },
  {
    q: 'How current are the numbers?',
    a: `Our own rates update the moment the rate card changes, because the page reads from it rather than repeating it. Figures quoted from other companies carry the date they were read, so you can see how old they are.`,
  },
];

export default function GuidesPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(guideFaqs))} />

      <Breadcrumb trail={trail} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Straight answers
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              What it costs, and how booking works
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              Most pages answering these questions give you a range and a quote form. These
              give you the figure. Every number on them is generated from the same rate card
              and the same terms the booking uses, so nothing here can say one thing while
              the checkout says another.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-obsidian py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <ul className="grid gap-4 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="group flex h-full flex-col border border-obsidian-border hover:border-champagne rounded-xl overflow-hidden transition-colors"
                >
                  {/* Rendered only when the photograph exists, so the card is
                      never an empty frame waiting for one. */}
                  {imageSrc('guide', g.slug) && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={imageSrc('guide', g.slug)}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-44 object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  )}
                  <span className="flex flex-col gap-2 p-6">
                    <span className="font-display text-xl font-semibold text-ivory group-hover:text-champagne transition-colors">
                      {g.h1}
                    </span>
                    <span className="text-sm text-ivory-muted leading-relaxed">{g.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>


      <section className="bg-pearl border-y border-pearl-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
                What these four answer
              </h2>
              <ul className="flex flex-col gap-3">
                {[
                  ['What an airport car service costs', 'The published total for every route we have measured, what is already inside it, and what three other operators quoted on the same runs.'],
                  ['What a limo costs per hour', `Five vehicle classes with their hourly rate and minimum hours, from ${rateCard.currency}${rateCard.vehicles.sedan.perHour}, set against published 2026 operator and consumer rates.`],
                  ['Black car service against Uber Black', 'Seats, luggage, the airport grace period, how far ahead each can be booked, and the two cases where Uber is the better answer.'],
                  ['How far ahead to book', 'What actually needs notice and what does not, with the real cancellation windows rather than a vague "as early as possible".'],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 border-champagne pl-4">
                    <span className="block font-semibold text-charcoal text-sm">{t}</span>
                    <span className="block text-sm text-charcoal-muted leading-relaxed mt-0.5">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
                The figures behind them
              </h2>
              <ul className="flex flex-col gap-3">
                {[
                  [`${rateCard.currency}${POLICY.airportFee} airport fee`, 'Added once, when either end of the journey is an airport.'],
                  [`${POLICY.gratuity}% gratuity`, 'Calculated on the base fare only, never on the fees, and already inside every total shown.'],
                  [`${POLICY.waitAirport} minutes free at an airport`, 'Counted from landing rather than from a booked time.'],
                  [`${POLICY.cancelCar} hours to cancel a car`, `${POLICY.cancelLimo} days on a stretch limousine, ${POLICY.cancelCoach} days on a coach.`],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 border-champagne pl-4">
                    <span className="block font-semibold text-charcoal text-sm">{t}</span>
                    <span className="block text-sm text-charcoal-muted leading-relaxed mt-0.5">{d}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-charcoal-muted leading-relaxed mt-5">
                The full terms, including waiting time and cancellation, are on the{' '}
                <Link href="/terms" className="text-champagne-ink underline hover:no-underline">terms page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian border-b border-obsidian-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-ivory mb-7">About these guides</h2>
          <dl className="flex flex-col gap-6">
            {guideFaqs.map((f) => (
              <div key={f.q} className="border-b border-obsidian-border pb-6 last:border-0">
                <dt className="font-display text-lg font-semibold text-ivory mb-2">{f.q}</dt>
                <dd className="text-base text-ivory-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bg-pearl border-y border-pearl-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl font-semibold text-charcoal mb-3">
            Looking for a specific journey?
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            Each airport route we have measured has its own page with the fare, the road and
            the terminal pickup point.
          </p>
          <Link
            href="/routes"
            className="inline-block mt-5 bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
          >
            See the routes
          </Link>
        </div>
      </section>
    </>
  );
}
