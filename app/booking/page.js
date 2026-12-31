import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import BookingSteps from '@/components/BookingSteps';
import TripStep from '@/components/booking/TripStep';
import Link from 'next/link';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { rateCard } from '@/lib/rate-card';
import { POLICY } from '@/lib/policy';
import { site } from '@/lib/site';

export const metadata = {
  title: `Book a Chauffeur Car | Flat Rate First | ${site.name}`,
  description:
    'See your full price before anything is booked, airport fee and gratuity already inside it. Sedans, SUVs and Sprinters in five US metros. Get a flat rate now.',
  alternates: { canonical: '/booking' },
};

const trail = [{ name: 'Home', href: '/' }, { name: 'Book a ride' }];


const bookingFaqs = [
  {
    q: 'Do I pay now?',
    a: 'No. The price is shown and agreed first. You see the full total, line by line, before anything is confirmed.',
  },
  {
    q: 'Is the price I see the price I pay?',
    a: `Yes. The ${rateCard.currency}${POLICY.airportFee} airport fee and the ${POLICY.gratuity}% gratuity are already inside the total, and it does not move with demand, traffic or the hour of day.`,
  },
  {
    q: 'What if I do not know the exact time yet?',
    a: `For an airport pickup, give the flight number instead of a time and the car is dispatched against the aircraft, with ${POLICY.waitAirport} minutes of free waiting from landing. For anything else, book the closest time and tell us when it firms up.`,
  },
  {
    q: 'Can I cancel?',
    a: `A sedan, SUV or Sprinter can be cancelled up to ${POLICY.cancelCar} hours before pickup. A stretch limousine needs ${POLICY.cancelLimo} days and a coach ${POLICY.cancelCoach} days, because those vehicles are held out of the fleet for you.`,
  },
];

export default function BookingPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(bookingFaqs))} />
      <Breadcrumb trail={trail} />
      <BookingSteps current={1} />
      <div className="bg-obsidian py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h1 className="font-display text-3xl lg:text-4xl text-ivory">Where are you going?</h1>
            <p className="text-ivory-muted mt-3 leading-relaxed">
              The price appears as soon as you pick a vehicle, broken down line by line. Nothing is added later.
            </p>
          </div>
          <TripStep />
        </div>
      </div>

      {/* Below the form on purpose: the quote is what this page is for, and
          nothing should push it down the screen. */}
      <section className="bg-pearl border-y border-pearl-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
                What happens after you book
              </h2>
              <ol className="flex flex-col gap-4">
                {[
                  ['You see the whole price first', 'Base fare, airport fee and gratuity, itemised. Nothing is added later and nothing is metered.'],
                  ['The booking is confirmed in writing', 'With the vehicle, the pickup point and, on an airport run, the flight it is tracking.'],
                  ['A licensed local operator is assigned', 'Every ride is run by a licensed US operator in that metro, dispatched 24 hours a day.'],
                  ['The chauffeur meets you where the terminal says', 'Airports assign limousines a specific zone. Your confirmation names yours rather than leaving you to find it.'],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-champagne text-obsidian font-semibold text-sm grid place-items-center">{i + 1}</span>
                    <span className="block">
                      <span className="block font-semibold text-charcoal">{t}</span>
                      <span className="block text-sm text-charcoal-muted leading-relaxed mt-1">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
                Questions before you book
              </h2>
              <dl className="flex flex-col gap-5">
                {bookingFaqs.map((f) => (
                  <div key={f.q} className="border-b border-pearl-border pb-5 last:border-0">
                    <dt className="font-semibold text-charcoal text-sm mb-1">{f.q}</dt>
                    <dd className="text-sm text-charcoal-muted leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-charcoal-muted leading-relaxed mt-5">
                The full terms are on the{' '}
                <Link href="/terms" className="text-champagne-ink underline hover:no-underline">terms page</Link>
                , and what decides the figure is in{' '}
                <Link href="/guides/airport-car-service-cost" className="text-champagne-ink underline hover:no-underline">what an airport car service costs</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
