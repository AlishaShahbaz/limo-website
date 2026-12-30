import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import Rate from '@/components/Rate';
import Img from '@/components/Img';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { rateCard } from '@/lib/rate-card';

export const metadata = {
  title: 'Our Fleet | Sedans, SUVs, Limousines and Coaches, by Size',
  description:
    'Seven vehicle classes, from a three-seat sedan to a 55-seat coach: what each one seats, how much luggage really fits, and which to pick for your group.',
  alternates: { canonical: '/fleet' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Fleet' },
];

/* Capacities come from lib/rate-card.js so the fleet page and the quote
   cannot disagree. No specific models are named: the cars are supplied by
   local operators and vary by city, and naming a model we cannot guarantee is
   the same problem as quoting a price we have not agreed. */
const CLASSES = [
  {
    key: 'sedan',
    blurb:
      'The default for one or two people with normal luggage. Comfortable for a 90-minute run, and the cheapest way to arrive in something that is not a taxi.',
    good: ['One or two passengers', 'Airport runs with carry-on and one checked bag each', 'Executive transfers across a city'],
    watch: 'Three adults will fit in a sedan but three adults with three large checked bags will not. Book the SUV.',
  },
  {
    key: 'suv',
    blurb:
      'The workhorse. More luggage room than seats, which is usually the constraint that matters, and a higher ride that older passengers find easier to get in and out of.',
    good: ['Three or four passengers with full luggage', 'Golf clubs, ski bags, equipment cases', 'Winter weather and poor roads'],
    watch: 'Six seats is the maximum, not the comfortable number. Six adults for two hours is tight; four is pleasant.',
  },
  {
    key: 'sprinter',
    blurb:
      'A small group in one vehicle rather than three cars. Everybody arrives together, there is one rate rather than three, and the luggage goes with the people.',
    good: ['Groups of eight to fourteen', 'Corporate teams moving between venues', 'Conference and roadshow days'],
    watch: 'Height clearance matters. Some city-centre hotel entrances and car parks will not take a Sprinter — tell us the address and we will check.',
  },
  {
    key: 'stretch9',
    blurb:
      'The formal choice, for occasions where the vehicle is part of the event rather than a way of getting to it.',
    good: ['Weddings and formal events', 'Milestone celebrations', 'Groups who want to travel together in one car'],
    watch: 'Seating is high but luggage space is not. A stretch seats more people than an SUV and carries less baggage than one.',
  },
  {
    key: 'stretch16',
    blurb:
      'The same car built longer, on an SUV chassis. It takes a full wedding party or a table of guests in one vehicle instead of two.',
    good: ['Wedding parties travelling together', 'Birthdays and anniversaries', 'Nights out for a large group'],
    watch: 'Length is the catch, not seats. Narrow streets, multi-storey car parks and some hotel forecourts cannot take one — give us the address and we will check it before you book.',
  },
  {
    key: 'minicoach',
    blurb:
      'Coach seating with a proper luggage bay underneath. The sensible answer once a group outgrows a Sprinter but does not need a full coach.',
    good: ['Conference and hotel shuttles', 'Wedding guest transport', 'Corporate groups of twenty to forty'],
    watch: 'Priced by hand rather than from a rate card, because the day, the hours and the depot distance move the number more than the mileage does.',
  },
  {
    key: 'motorcoach',
    blurb:
      'Full-size coach with a luggage hold and an onboard washroom, for a group covering real distance in one run.',
    good: ['City-to-city group travel', 'Multi-day tours and events', 'Large conference movements'],
    watch: 'Also quoted by hand. Long days may need a second driver by law, which changes the price, so tell us the full schedule rather than just the pickup.',
  },
];

/* One photograph per class, shown on the detail cards below. */
const PHOTO = {
  sedan:      '/images/fleet-premium-sedan.webp',
  suv:        '/images/fleet-premium-suv.webp',
  sprinter:   '/images/fleet-executive-sprinter.webp',
  stretch9:   '/images/fleet-stretch-limo-9.webp',
  stretch16:  '/images/fleet-stretch-limo-16.webp',
  minicoach:  '/images/fleet-mini-coach.webp',
  motorcoach: '/images/fleet-motor-coach.webp',
};

const faqs = [
  {
    q: 'How do I know which vehicle I need?',
    a: 'Count the bags before you count the people. Most bookings that go wrong go wrong on luggage, not seats: a vehicle that seats four rarely has room for four large checked bags as well. If you are near the limit, give us the number of bags and we will tell you which class fits.',
  },
  {
    q: 'Can I request a specific make or model?',
    a: 'You can ask, and we will tell you honestly whether it is available in that city on that date. We book by vehicle class rather than badge, because the cars come from licensed local operators and the fleet differs between cities. What is guaranteed is the class: the seats, the luggage capacity and the standard.',
  },
  {
    q: 'What counts as a large bag?',
    a: 'A standard checked suitcase, roughly 28 inches. Two carry-ons take about the space of one checked bag. Golf clubs, skis, pushchairs, instrument cases and equipment boxes need declaring at booking, because they change the answer more than an extra passenger does.',
  },
  {
    q: 'Can you fit a child seat?',
    a: 'Yes, with notice. Tell us the child\u2019s age and weight at booking so the right seat is fitted before the car leaves, rather than the chauffeur arriving with the wrong one.',
  },
  {
    q: 'Is a stretch limousine bigger than an SUV?',
    a: 'For people, yes. For luggage, no. A stretch is built around the cabin, so it seats a group comfortably and carries very little baggage. If you are moving a group and their suitcases, the Sprinter is the vehicle, not the stretch.',
  },
];

export default function FleetPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs))} />
      <Breadcrumb trail={trail} />

      <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">
              The fleet
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              Seven classes, chosen by luggage
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              We book by vehicle class rather than by model. The cars come from licensed,
              insured local operators, so the exact badge differs between cities &mdash;
              what does not differ is the number of seats, the amount of luggage that
              fits and the standard the car turns up in.
            </p>
            <p className="text-base text-ivory-muted leading-relaxed">
              Almost every booking that goes wrong goes wrong on luggage rather than
              seats. The table below gives both.
            </p>
          </div>
        </div>
      </section>

      {/* Capacity table */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold mb-8">
            Seats and bags at a glance
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-pearl-border">
                  <th className="py-3 pr-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                    Class
                  </th>
                  <th className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                    Passengers
                  </th>
                  <th className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                    Large bags
                  </th>
                  <th className="py-3 pl-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                    Hourly from
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pearl-border">
                {CLASSES.map((c) => {
                  const v = rateCard.vehicles[c.key];
                  return (
                    <tr key={c.key}>
                      <td className="py-3.5 pr-4 text-sm text-charcoal font-semibold">{v.name}</td>
                      <td className="py-3.5 px-4 text-sm text-charcoal-muted tabular-nums">
                        Up to {v.pax}
                      </td>
                      <td className="py-3.5 px-4 text-sm text-charcoal-muted tabular-nums">
                        Up to {v.bags}
                      </td>
                      <td className="py-3.5 pl-4 text-sm text-charcoal-muted">
                        <Rate vehicle={c.key} field="perHour" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-charcoal-muted mt-5 max-w-3xl leading-relaxed">
            Maximums, not comfortable numbers. A vehicle at its passenger limit is rarely
            at its luggage limit at the same time &mdash; if you are close to both, tell us
            and we will say which class actually works.
          </p>
          <p className="text-sm text-charcoal-muted mt-4 max-w-3xl leading-relaxed">
            For what each hourly rate means in practice, including the minimum hours and how
            these figures sit against published 2026 market rates, see{' '}
            <Link href="/guides/limo-cost-per-hour" className="text-champagne-ink underline hover:no-underline">
              how much a limo costs per hour
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Class detail */}
      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLASSES.map((c) => {
              const v = rateCard.vehicles[c.key];
              return (
                <div
                  key={c.key}
                  className="bg-obsidian-elevated border border-obsidian-border rounded-2xl overflow-hidden flex flex-col"
                >
                  <Img src={PHOTO[c.key]} alt={`${v.name}, exterior`} ratio="aspect-[16/7]" />
                  <div className="p-7 flex flex-col gap-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-ivory">{v.name}</h3>
                    <span className="text-xs text-ivory-muted tabular-nums shrink-0">
                      {v.pax} seats &middot; {v.bags} bags
                    </span>
                  </div>
                  <p className="text-sm text-ivory-muted leading-relaxed">{c.blurb}</p>
                  <ul className="flex flex-col gap-2 text-sm text-ivory-muted">
                    {c.good.map((g) => (
                      <li key={g} className="flex gap-2.5">
                        <span className="text-champagne shrink-0" aria-hidden="true">&bull;</span>
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-ivory-muted leading-relaxed border-t border-obsidian-border pt-4">
                    <strong className="text-ivory font-semibold">Worth knowing:</strong>{' '}
                    {c.watch}
                  </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/booking"
              className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
            >
              Get a flat rate
            </Link>
            <Link
              href="/services/sprinter-van-service"
              className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
            >
              Moving a group? &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold mb-8">
            Choosing a vehicle
          </h2>
          <dl className="flex flex-col divide-y divide-pearl-border border-t border-pearl-border">
            {faqs.map((f) => (
              <div key={f.q} className="py-6 flex flex-col gap-2">
                <dt className="font-display text-xl font-semibold">{f.q}</dt>
                <dd className="text-base text-charcoal-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
