import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

export const metadata = {
  title: 'City-to-City Chauffeur Service | Aurelia Limo',
  description: 'Request a private long-distance chauffeur journey from an Aurelia city market. Routes, driver hours, vehicle availability and fare are confirmed before booking.',
  alternates: { canonical: '/services/city-to-city-rides' },
};
const trail = [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'City-to-city rides' }];
const faqs = [
  { q: 'Can I book a ride between two cities?', a: 'You can request a long-distance trip that starts in one of Aurelia’s published service markets. The route and local operator must be checked before the booking is accepted.' },
  { q: 'Are drive times and prices shown online?', a: 'No. They depend on the exact addresses, date, stops, vehicle and driver schedule. A written quote is provided after those details are reviewed.' },
  { q: 'Can I add stops along the way?', a: 'Yes, include every planned stop and the time you need to arrive. Changes after confirmation may affect the fare and driver schedule.' },
  { q: 'Is the ride private?', a: 'The request is for a private vehicle, not a shared shuttle. The assigned vehicle class and operator are confirmed in writing.' },
];
export default function CityToCityPage() {
 return (
  <>
   <Schema data={graph(breadcrumbSchema(trail),serviceSchema({name:'City-to-City Chauffeur Service',description:'Private long-distance chauffeur journeys requested from Aurelia service markets.',url:'/services/city-to-city-rides'}),faqSchema(faqs))}/>
   <Breadcrumb trail={trail}/>
   <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5"><span className="text-xs font-bold uppercase tracking-widest text-champagne">Private intercity travel</span><h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">City-to-City Chauffeur Rides</h1><p className="text-base text-ivory-muted leading-relaxed">For a longer journey that deserves a driver, a suitable vehicle and a clear plan. Share your exact addresses, schedule and stops; we check the route and send a quote before you confirm.</p><div className="flex flex-wrap gap-3"><Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg">Request a route quote</Link><Link href="/routes" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg">Browse route planning</Link></div></div></section>
   <section className="bg-pearl text-charcoal py-14 lg:py-20"><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl mb-10"><span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">What we review</span><h2 className="font-display text-3xl lg:text-4xl font-semibold mt-2">A longer journey needs more than a pickup time.</h2></div><div className="grid md:grid-cols-3 gap-5">{[['Route and schedule','Exact addresses, expected travel date, stops and required arrival time.'],['Vehicle and luggage','Passenger count, checked bags, oversized items and accessibility requirements.'],['Driver and fare','Driver hours, local operator coverage, tolls, waiting and the written total.']].map(([h,p])=><article key={h} className="bg-pearl-card border border-pearl-border rounded-2xl p-6"><h3 className="font-display text-xl font-semibold">{h}</h3><p className="text-sm text-charcoal-muted leading-relaxed mt-2">{p}</p></article>)}</div></div></section>
   <section className="bg-obsidian py-14 lg:py-20"><div className="max-w-3xl mx-auto px-6 lg:px-12"><h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mb-8">Common questions</h2><dl className="flex flex-col divide-y divide-obsidian-border border-t border-obsidian-border">{faqs.map(f=><div key={f.q} className="py-6 flex flex-col gap-2"><dt className="font-display text-xl font-semibold text-ivory">{f.q}</dt><dd className="text-base text-ivory-muted leading-relaxed">{f.a}</dd></div>)}</dl></div></section>
  </>
 );
}
