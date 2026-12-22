import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { cities } from '@/lib/cities';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Airport Car Service Directory | Aurelia Limo',
  description: 'Browse private airport car service information for Philadelphia PHL, Tampa TPA, Nashville BNA, Charlotte CLT and Austin AUS.',
  alternates: { canonical: '/airports' },
};

const trail = [{ name: 'Home', href: '/' }, { name: 'Airports' }];

export default function AirportsPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
      <Breadcrumb trail={trail} />
      <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">Airport directory / five markets</span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Wherever you land, plan the next mile.</h1>
            <p className="text-base text-ivory-muted leading-relaxed">Airport pickup instructions differ by terminal and by city. Choose your airport below for local meeting-point details, service information and the relevant city guide.</p>
            <Link href="/booking" className="self-start bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Request an airport quote</Link>
          </div>
        </div>
      </section>
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div><span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Current airport markets</span><h2 className="font-display text-3xl lg:text-4xl font-semibold mt-1">Five airport gateways.</h2></div>
            <p className="text-sm text-charcoal-muted max-w-lg">This is the current published network, not a live availability map. Chauffeur, vehicle and pickup arrangements are confirmed for each booking.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cities.map((c) => (
              <article key={c.airport.code} className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-3 card-hover-lift">
                <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">{c.stateName}</span><span className="text-sm font-bold tabular-nums text-charcoal">{c.airport.code}</span></div>
                <h3 className="font-display text-2xl font-semibold">{c.airport.name}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{c.cityName}, {c.stateAbbr} service market.</p>
                <div className="border-t border-pearl-border pt-3"><p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1">Pickup guidance</p><p className="text-sm text-charcoal-muted leading-relaxed">{c.airport.pickup}</p></div>
                <div className="flex flex-wrap gap-4 mt-2 text-sm font-semibold">
                  <Link href={`/${c.stateSlug}/${c.citySlug}/airport-car-service`} className="text-charcoal hover:text-champagne">Airport guide →</Link>
                  <Link href={`/${c.stateSlug}/${c.citySlug}`} className="text-charcoal hover:text-champagne">City service →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-obsidian py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div><span className="text-xs font-bold uppercase tracking-widest text-champagne">Before you travel</span><h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mt-2">Four details that make airport pickup smoother.</h2></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              ['Flight number','Share the airline and flight number for an arrival booking.'],
              ['Terminal and meeting point','Confirm whether the pickup is curbside, at a designated limo zone or inside baggage claim.'],
              ['Passenger and luggage count','Include checked bags, carry-ons and oversized items so the vehicle class is appropriate.'],
              ['Passenger contact','Provide a reachable mobile number for arrival coordination and driver contact.'],
            ].map(([title,copy]) => <div key={title} className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5"><h3 className="font-display text-xl font-semibold text-ivory">{title}</h3><p className="text-sm text-ivory-muted leading-relaxed mt-2">{copy}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
