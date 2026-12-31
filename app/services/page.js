import Link from 'next/link';
import Img from '@/components/Img';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { rateCard } from '@/lib/rate-card';
import { POLICY } from '@/lib/policy';

export const metadata = {
  title: 'Chauffeur Services | Airport, Corporate and Weddings',
  description: 'Airport transfers, corporate car service, hourly charter, Sprinter vans and wedding cars. Flat rates agreed before you book, in five US metros, 24 hours a day.',
  alternates: { canonical: '/services' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services' },
];


const serviceFaqs = [
  {
    q: 'Which service do I book for an airport run?',
    a: 'Airport transfers. It is a flat rate from your pickup address to the terminal or back, booked against the flight number, and it already contains the airport fee and gratuity.',
  },
  {
    q: 'When is hourly cheaper than point to point?',
    a: 'Once the day has three or more stops, or the schedule might slip. Two fixed journeys are usually cheaper booked separately; a morning of meetings is cheaper as a block, because the car is not re-dispatched each time.',
  },
  {
    q: 'How many people fit in one vehicle?',
    a: 'A sedan takes 3, an SUV 6, a Sprinter 14, a stretch 9 and a stretch SUV 16. Luggage is the real limit on an airport run, so the fleet page lists cases as well as seats.',
  },
  {
    q: 'Is a wedding booked differently?',
    a: 'Yes. A wedding is a timeline rather than a journey, so it is planned backwards from the ceremony time and confirmed with whoever is running the day. Its cancellation window is longer than a car booking.',
  },
];

const compare = [
  ['Airport transfers', 'One known journey to or from a terminal', 'Flat rate, agreed first', 'Flight number, not a clock time'],
  ['Corporate car service', 'Client collection, roadshows, executive travel', 'Flat rate or hourly, billed centrally', 'One account, consolidated invoice'],
  ['Hourly charter', 'A day with several stops, or one that may slip', `Hourly block, from ${rateCard.currency}${rateCard.vehicles.sedan.perHour} an hour, ${rateCard.vehicles.sedan.minHours}-hour minimum`, 'Car and chauffeur stay with you'],
  ['Sprinter van', 'Groups of 8 to 14 with luggage', 'Flat rate or hourly', 'Everyone and the bags in one vehicle'],
  ['Wedding cars', 'A timed plan around a ceremony', 'Quoted on the timeline', `Longer cancellation window (${POLICY.cancelLimo} days on a stretch)`],
];

export default function ServicesPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(serviceFaqs))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"><div className="lg:col-span-6 flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Services</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Chauffeur Services</h1>
      <p className="text-base text-ivory-muted leading-relaxed">Five ways people book a chauffeur, and they are not interchangeable. The right one depends on how many stops the day has, how certain the schedule is, and how many people are travelling.</p><p className="text-base text-ivory-muted leading-relaxed">Every booking is quoted as a flat rate or an agreed hourly block before you confirm. Nothing is metered and nothing changes afterwards.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div><div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center"><Img src="/images/service-airport.webp" alt={'Passenger met by a chauffeur beside a black SUV at an airport terminal'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border animate-float-slow" ratio="" /><Img src="/images/service-corporate.webp" alt={'Chauffeur holding the door of a black sedan at a hotel entrance'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border" ratio="" /></div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="grid grid-cols-1 md:grid-cols-2 gap-5"><Link href="/services/airport-transfers" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2">
   <h2 className="font-display text-2xl font-semibold">Airport Transfers</h2>
   <p className="text-sm text-charcoal-muted leading-relaxed">Flat-rate runs to and from the airport, booked against your flight number so a delay costs you nothing.</p>
   <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link><Link href="/services/corporate-car-service" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2">
   <h2 className="font-display text-2xl font-semibold">Corporate Car Service</h2>
   <p className="text-sm text-charcoal-muted leading-relaxed">Client collection, roadshows and executive travel, with central billing and one account manager.</p>
   <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link><Link href="/services/hourly-charter" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2">
   <h2 className="font-display text-2xl font-semibold">Hourly Charter</h2>
   <p className="text-sm text-charcoal-muted leading-relaxed">The car and chauffeur stay with you, as directed, for as long as the block runs.</p>
   <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link><Link href="/services/sprinter-van-service" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2">
   <h2 className="font-display text-2xl font-semibold">Sprinter Van Service</h2>
   <p className="text-sm text-charcoal-muted leading-relaxed">Groups of 8 to 14 in one vehicle, with the luggage in the same boot.</p>
   <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link><Link href="/services/wedding-limo-service" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2">
   <h2 className="font-display text-2xl font-semibold">Wedding Limo Service</h2>
   <p className="text-sm text-charcoal-muted leading-relaxed">A timed plan built backwards from the ceremony, not just a car at a time.</p>
   <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-4">
  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">Not sure which one you need?</h2>
  <p className="text-base text-ivory-muted leading-relaxed">The short version: one trip with a known start and end is a point-to-point airport or city booking. Three or more stops, or a schedule that might slip, is hourly. More than six people is a van. A wedding is its own thing, because it is a timeline rather than a journey.</p>
  <p className="text-base text-ivory-muted leading-relaxed">If it is still not obvious, send the day's outline and we will tell you which is cheaper for it.</p></div></div></section>
      <section className="bg-pearl border-y border-pearl-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-charcoal mb-3">
            Which one, side by side
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed max-w-3xl mb-7">
            The difference that matters is how the day is shaped, not how smart the car is.
            The same vehicles run across all five.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-pearl-border text-left">
                  <th className="py-3 pr-4 font-semibold text-charcoal">Service</th>
                  <th className="py-3 pr-4 font-semibold text-charcoal">Book it when</th>
                  <th className="py-3 pr-4 font-semibold text-charcoal">How it is priced</th>
                  <th className="py-3 font-semibold text-charcoal">What is different</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row[0]} className="border-b border-pearl-border align-top">
                    <td className="py-3 pr-4 font-semibold text-charcoal">{row[0]}</td>
                    <td className="py-3 pr-4 text-charcoal-muted">{row[1]}</td>
                    <td className="py-3 pr-4 text-charcoal-muted">{row[2]}</td>
                    <td className="py-3 text-charcoal-muted">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-obsidian border-b border-obsidian-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-ivory mb-7">
            Questions about booking a service
          </h2>
          <dl className="flex flex-col gap-6">
            {serviceFaqs.map((f) => (
              <div key={f.q} className="border-b border-obsidian-border pb-6 last:border-0">
                <dt className="font-display text-lg font-semibold text-ivory mb-2">{f.q}</dt>
                <dd className="text-base text-ivory-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
<section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><Link href="/cities" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Cities</span><p className="text-sm text-ivory-muted mt-1">The five metros we cover.</p></Link><Link href="/fleet" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Fleet</span><p className="text-sm text-ivory-muted mt-1">Seats and luggage by vehicle.</p></Link><Link href="/contact" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Contact</span><p className="text-sm text-ivory-muted mt-1">Ask dispatch a question.</p></Link><Link href="/booking" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Get a flat rate</span><p className="text-sm text-ivory-muted mt-1">Quote any service.</p></Link></div></div></section>
    </>
  );
}
