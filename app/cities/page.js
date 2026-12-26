import Link from 'next/link';
import CityFinder from '@/components/CityFinder';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Cities We Cover | Chauffeur Car Service in 5 US Metros',
  description: 'Chauffeur and car service in Philadelphia, Tampa, Nashville, Charlotte and Austin. Pick a city for its airport, the areas covered and what gets booked there.',
  alternates: { canonical: '/cities' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Cities' },
];

export default function CitiesPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
<Breadcrumb trail={trail} />

      {/* Section 1: Searchable Our Cities & Airports Directory */}
      <section id="directory" className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-champagne">Coverage Network</span>
              <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory mt-1">
                Cities &amp; Major Airports
              </h1>
              <p className="text-sm text-ivory-muted mt-2">
                One service standard across every city we cover, including private
                aviation terminals.
              </p>
            </div>
          </div>

          <CityFinder />
        </div>
      </section>

      {/* Section 2: 24/7 Reservations & Partner Desk (Pearl Section) */}
      <section className="bg-pearl text-charcoal py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">24/7 Concierge</span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mt-1">Need a custom intercity route?</h2>
            <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
              Dispatch can arrange city-to-city transfers and recurring corporate accounts between the five cities above and the regions around them.
            </p>
          </div>
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                {site.phone ? 'Direct dispatch line' : 'Reservations'}
              </p>
              {site.phone && (
                <p className="font-display text-2xl font-semibold text-charcoal tabular-nums mt-0.5">+1 {site.phone}</p>
              )}
              <p className={site.phone ? 'text-xs text-charcoal-muted' : 'font-display text-xl font-semibold text-charcoal mt-0.5'}>
                {site.email}
              </p>
            </div>
            <a
              href={site.phone ? site.phoneHref : `mailto:${site.email}`}
              className="bg-obsidian text-ivory font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-obsidian-card transition-colors whitespace-nowrap"
            >
              {site.phone ? 'Call dispatch' : 'Email dispatch'}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
