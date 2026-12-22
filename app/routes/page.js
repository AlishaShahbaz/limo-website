import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { cities } from '@/lib/cities';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'City-to-City Chauffeur Routes | Aurelia Limo',
  description: 'Request a private city-to-city chauffeur journey from an Aurelia service market. Route coverage, driver hours and fare are confirmed before booking.',
  alternates: { canonical: '/routes' },
};
const trail = [{ name: 'Home', href: '/' }, { name: 'Routes' }];

export default function RoutesPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
      <Breadcrumb trail={trail} />
      <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5">
          <span className="text-xs font-bold uppercase tracking-widest text-champagne">Private intercity travel</span>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">More than one city. One planned journey.</h1>
          <p className="text-base text-ivory-muted leading-relaxed">Aurelia accepts enquiries for long-distance journeys that start in a published service market. We check the route, operator, driver hours, vehicle and total fare before confirming. This page does not promise a scheduled route, drive time or instant availability.</p>
          <Link href="/booking" className="self-start bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Request a route quote</Link>
        </div>
      </section>
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div><span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">How a route is reviewed</span><h2 className="font-display text-3xl lg:text-4xl font-semibold mt-2">The itinerary comes first.</h2><p className="text-sm text-charcoal-muted leading-relaxed mt-4">Long-distance transportation is not treated as a normal city transfer. The route, required arrival time, driver schedule and vehicle suitability are reviewed before a quote is sent.</p></div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                ['Exact addresses','Pickup and destination, not just city names.'],
                ['Stops and timing','Intermediate stops, breaks and required arrival time.'],
                ['Passenger and luggage','People, checked bags and oversized equipment.'],
                ['Written quote','Fare, tolls, waiting, service hours and cancellation terms.'],
              ].map(([a,b]) => <div key={a} className="bg-pearl-card border border-pearl-border rounded-xl p-5"><h3 className="font-display text-xl font-semibold">{a}</h3><p className="text-sm text-charcoal-muted leading-relaxed mt-2">{b}</p></div>)}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-obsidian py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <span className="text-xs font-bold uppercase tracking-widest text-champagne">Start in a current market</span>
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mt-2 mb-8">Choose your departure city.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cities.map((c) => <Link key={c.citySlug} href={`/${c.stateSlug}/${c.citySlug}`} className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 hover:border-champagne transition-colors"><span className="text-xs uppercase tracking-widest text-champagne">{c.stateName}</span><h3 className="font-display text-2xl font-semibold text-ivory mt-1">{c.cityName}</h3><p className="text-xs text-ivory-muted mt-1">Departure market · {c.airport.code}</p></Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
