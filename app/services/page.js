import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Chauffeur Services | Airport, Corporate and Weddings',
  description: 'Airport transfers, corporate travel, hourly charter, Sprinter vans, weddings, events, group shuttles and intercity rides. Flat rates agreed before you book, in five US metros, 24 hours a day.',
  alternates: { canonical: '/services' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services' },
];

export default function ServicesPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Services</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Chauffeur Services</h1>
      <p className="text-base text-ivory-muted leading-relaxed">Eight ways people book a chauffeur, and they are not interchangeable. The right one depends on how many stops the day has, how certain the schedule is, and how many people are travelling.</p><p className="text-base text-ivory-muted leading-relaxed">Every booking is quoted as a flat rate or an agreed hourly block before you confirm. Nothing is metered and nothing changes afterwards.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="grid grid-cols-1 md:grid-cols-2 gap-5"><Link href="/services/airport-transfers" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2">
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
   <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link>
<Link href="/services/events-nights-out" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2"><h2 className="font-display text-2xl font-semibold">Events &amp; Nights Out</h2><p className="text-sm text-charcoal-muted leading-relaxed">Concerts, sporting events, galas and evening journeys, with a planned pickup and return.</p><span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link>
<Link href="/services/group-shuttles" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2"><h2 className="font-display text-2xl font-semibold">Group Shuttles</h2><p className="text-sm text-charcoal-muted leading-relaxed">Coordinated group movements for conferences, teams and private events.</p><span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link>
<Link href="/services/city-to-city" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-2"><h2 className="font-display text-2xl font-semibold">City-to-City Rides</h2><p className="text-sm text-charcoal-muted leading-relaxed">Door-to-door intercity requests, reviewed for route and operator availability.</p><span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-2">Read more &rarr;</span></Link></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-4">
  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">Not sure which one you need?</h2>
  <p className="text-base text-ivory-muted leading-relaxed">The short version: one trip with a known start and end is a point-to-point airport or city booking. Three or more stops, or a schedule that might slip, is hourly. More than six people is a van. A wedding is its own thing, because it is a timeline rather than a journey.</p>
  <p className="text-base text-ivory-muted leading-relaxed">If it is still not obvious, send the day's outline and we will tell you which is cheaper for it.</p></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><Link href="/cities" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Cities</span><p className="text-sm text-ivory-muted mt-1">The five metros we cover.</p></Link><Link href="/fleet" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Fleet</span><p className="text-sm text-ivory-muted mt-1">Seats and luggage by vehicle.</p></Link><Link href="/contact" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Contact</span><p className="text-sm text-ivory-muted mt-1">Ask dispatch a question.</p></Link><Link href="/booking" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Get a flat rate</span><p className="text-sm text-ivory-muted mt-1">Quote any service.</p></Link></div></div></section>
    </>
  );
}
