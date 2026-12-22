import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';
import { cities } from '@/lib/cities';
export const metadata = {
 title: 'Airport Car Service Directory | Aurelia Limo',
 description: 'Browse the five primary airports associated with Aurelia Limo service markets and open city-specific pickup information.',
 alternates: { canonical: '/airports' },
};
const trail=[{name:'Home',href:'/'},{name:'Airports'}];
export default function AirportsPage(){
 return <>
  <Schema data={graph(breadcrumbSchema(trail))}/><Breadcrumb trail={trail}/>
  <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5"><span className="text-xs font-bold uppercase tracking-widest text-champagne">Airport directory</span><h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory">Airport car service in five markets</h1><p className="text-base text-ivory-muted leading-relaxed">Choose the airport associated with your city. Each airport page explains the local pickup arrangement and the details to include in your transfer request. Airport and vehicle availability are confirmed for the date of travel.</p><Link href="/booking" className="self-start bg-champagne text-obsidian font-semibold text-sm px-6 py-3 rounded-lg">Request an airport transfer</Link></div></section>
  <section className="bg-pearl text-charcoal py-14 lg:py-20"><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{cities.map(c=><article key={c.airport.code} className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-3"><span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">{c.airport.code} / {c.stateAbbr}</span><h2 className="font-display text-2xl font-semibold">{c.airport.name}</h2><p className="text-sm text-charcoal-muted">{c.cityName}, {c.stateName}</p><p className="text-sm text-charcoal-muted leading-relaxed">{c.airport.pickup}</p><div className="flex flex-wrap gap-4 mt-2"><Link href={`/${c.stateSlug}/${c.citySlug}/airport-car-service`} className="text-sm font-semibold text-charcoal hover:text-champagne">Airport pickup details →</Link><Link href={`/${c.stateSlug}/${c.citySlug}`} className="text-sm font-semibold text-charcoal hover:text-champagne">City service →</Link></div></article>)}</div></div></section>
  <section className="bg-obsidian py-14"><div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8"><div><span className="text-xs font-bold uppercase tracking-widest text-champagne">Before you book</span><h2 className="font-display text-3xl font-semibold text-ivory mt-2">Have these details ready.</h2></div><ul className="text-sm text-ivory-muted leading-8 list-disc pl-5"><li>Airline and flight number, or required departure terminal arrival time.</li><li>Terminal, baggage claim and preferred curbside or inside greeting.</li><li>Passenger count, checked bags and oversized items.</li><li>Final destination, contact number and any intermediate stops.</li></ul></div></section>
 </>;
}