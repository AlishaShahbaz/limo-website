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

const g = getGuide('how-far-in-advance-to-book');

export const metadata = {
  title: g.title,
  description: g.description,
  alternates: { canonical: `/guides/${g.slug}` },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'How far in advance to book' },
];

const faqs = [
  {
    q: 'Can I book a car for tomorrow morning?',
    a: `Usually yes for a sedan or an SUV, and often on the same day. The cancellation window on those classes is ${POLICY.cancelCar} hours, which tells you where the practical edge sits: inside that window a booking is firm, so the question is availability rather than policy.`,
  },
  {
    q: 'How far ahead do I need to book a stretch limousine?',
    a: `Further than most people expect. The cancellation window alone is ${POLICY.cancelLimo} days, and the dates stretches are wanted for - weddings, proms, a handful of Saturdays - are the dates every operator in the city is also booked for. Weeks, not days.`,
  },
  {
    q: 'Does booking earlier make it cheaper?',
    a: 'No. The fare is set by the vehicle and the distance or the hours, not by how early you asked. Booking early buys availability and nothing else, which is the honest answer and also the reason we do not run countdown offers.',
  },
  {
    q: 'What happens if I need to cancel?',
    a: `Inside the notice period for that class there is no charge: ${POLICY.cancelCar} hours for a sedan, SUV or Sprinter, ${POLICY.cancelLimo} days for a stretch limousine, ${POLICY.cancelCoach} days for a mini or motor coach. The full terms are on the terms page.`,
  },
];

export default function AdvanceBookingGuide() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs))} />

      <Breadcrumb trail={trail} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Booking
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              {g.h1}
            </h1>
            <p className="text-lg text-ivory-muted leading-relaxed">
              For a sedan or an SUV,{' '}
              <strong className="text-champagne">{POLICY.cancelCar} hours</strong> is enough
              and same-day is often possible. For a stretch limousine think in{' '}
              <strong className="text-champagne">weeks</strong>, and for a coach in{' '}
              <strong className="text-champagne">months</strong>. The gap is not about
              paperwork: it is about how many of each vehicle exist in a city, and how many
              people want them on the same Saturday.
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
              What each class really needs
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              The notice period in the middle column is our cancellation window, and it is the
              most honest guide to how far ahead to book: it is the point at which we treat a
              booking as firm, which is also roughly the point at which the vehicle stops being
              easy to replace.
            </p>
          </div>

          <GuideTable
            tone="light"
            caption="Notice needed by vehicle class"
            columns={['Vehicle', 'Our notice period', 'Sensible booking window']}
            rows={[
              [rateCard.vehicles.sedan.name, `${POLICY.cancelCar} hours`, 'Same day to a few days'],
              [rateCard.vehicles.suv.name, `${POLICY.cancelCar} hours`, 'Same day to a few days'],
              [rateCard.vehicles.sprinter.name, `${POLICY.cancelCar} hours`, 'A week for a group'],
              [rateCard.vehicles.stretch9.name, `${POLICY.cancelLimo} days`, 'Weeks, and months in season'],
              [rateCard.vehicles.stretch16.name, `${POLICY.cancelLimo} days`, 'Weeks, and months in season'],
              [rateCard.vehicles.minicoach.name, `${POLICY.cancelCoach} days`, 'Months'],
              [rateCard.vehicles.motorcoach.name, `${POLICY.cancelCoach} days`, 'Months'],
            ]}
          />
        </div>
      </section>

      <section className="bg-obsidian border-y border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              The dates that need far more notice than the table says
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">
              Across the five metros we serve there is a short list of dates where every
              operator is booked and the notice period stops being the binding constraint.
              These came out of the research behind our route pages.
            </p>
            <ul className="flex flex-col gap-3 text-base text-ivory-muted leading-relaxed">
              <li>
                <strong className="text-ivory">Charlotte, race weekends.</strong> A race at
                Charlotte Motor Speedway puts the whole Concord corridor under a traffic plan
                and every car in the county under contract. Book months out, and expect the
                journey itself to take longer than the usual band.
              </li>
              <li>
                <strong className="text-ivory">Tampa and Clearwater, spring break.</strong>{' '}
                Beach demand rises steeply for several weeks and the causeway slows with it.
              </li>
              <li>
                <strong className="text-ivory">Austin, festival and conference weeks.</strong>{' '}
                The city&rsquo;s big weeks absorb vehicles and drivers from well outside the
                metro.
              </li>
              <li>
                <strong className="text-ivory">Nashville, Friday and Saturday nights.</strong>{' '}
                Lower Broadway closes to vehicles between Rep. John Lewis Way and 2nd Avenue
                on those evenings, so the pickup has to be set a street back and the booking
                needs to say where.
              </li>
              <li>
                <strong className="text-ivory">Philadelphia, Sports Complex events.</strong>{' '}
                The Complex runs 378 events a year. On one of those evenings the route is
                planned around the Complex rather than through it.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-pearl text-charcoal border-y border-pearl-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              When booking on the day is perfectly reasonable
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Plenty of advice on this subject exists to make you anxious. For one or two
              people in a sedan, on an ordinary weekday, in a metro we already serve, the
              same day is usually fine and the fare is the same as it would have been a month
              earlier. Booking early buys availability. It does not buy a discount, and
              anyone telling you otherwise is selling urgency.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              The one thing worth doing early regardless of the vehicle is giving us the
              flight number. The chauffeur is dispatched against the aircraft rather than a
              clock time, so a delay moves the pickup rather than costing you the car, and
              airport arrivals carry {POLICY.waitAirport} minutes of complimentary waiting
              from the moment you land.
            </p>
          </div>
        </div>
      </section>

      <Faq faqs={faqs} heading="Booking notice: common questions" />

      <section className="bg-obsidian border-t border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">Related</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/booking" className="text-base text-ivory-muted hover:text-ivory">
                  Start a booking
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-base text-ivory-muted hover:text-ivory">
                  Waiting time and cancellation terms in full
                </Link>
              </li>
              <li>
                <Link href="/guides/limo-cost-per-hour" className="text-base text-ivory-muted hover:text-ivory">
                  How much a limo costs per hour
                </Link>
              </li>
              <li>
                <Link href="/routes" className="text-base text-ivory-muted hover:text-ivory">
                  Airport routes and published fares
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
                Notice periods and waiting times: this site&rsquo;s own published terms.
              </li>
              <li>
                The dates that need more notice: the local research behind each route page,
                December 2026.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
