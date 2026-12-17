import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';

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
              <p className="text-sm text-ivory-muted mt-2">One service standard across every city we cover, including private aviation terminals.</p>
            </div>

            <div className="flex items-center gap-3 bg-obsidian-elevated border border-obsidian-border rounded-xl px-4 py-2.5 w-full md:w-80">
              <span className="material-symbols-outlined text-champagne text-lg" aria-hidden="true">search</span>
              <input id="city-search" type="search" placeholder="Search city or airport code (e.g. PHL)" className="w-full bg-transparent border-0 p-0 text-sm text-ivory placeholder:text-ivory-muted focus:ring-0" />
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <p className="text-sm text-ivory-muted leading-relaxed max-w-2xl">
              Five metros, each with its own airport, routes and flat rates. Chauffeurs are supplied by licensed, insured local operators in each city.
            </p>
            <span id="hub-count-label" className="text-xs font-medium text-ivory-muted tabular-nums">5 cities</span>
          </div>

          <div id="cities-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div data-city="Philadelphia, PA" className="city-card bg-obsidian-elevated border border-champagne rounded-xl p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ivory">Philadelphia, PA</h3>
                <p className="text-xs text-ivory-muted mt-1">Philadelphia International (PHL)</p>
              </div>
              <Link href="/pennsylvania/philadelphia" className="text-xs font-semibold text-champagne hover:underline shrink-0">Philadelphia car service &rarr;</Link>
            </div>
            <div data-city="Tampa, FL" className="city-card bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ivory">Tampa, FL</h3>
                <p className="text-xs text-ivory-muted mt-1">Tampa International (TPA)</p>
              </div>
              <Link href="/pennsylvania/philadelphia" className="text-xs font-semibold text-champagne hover:underline shrink-0">Philadelphia car service &rarr;</Link>
            </div>
            <div data-city="Nashville, TN" className="city-card bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ivory">Nashville, TN</h3>
                <p className="text-xs text-ivory-muted mt-1">Nashville International (BNA)</p>
              </div>
              <Link href="/pennsylvania/philadelphia" className="text-xs font-semibold text-champagne hover:underline shrink-0">Philadelphia car service &rarr;</Link>
            </div>
            <div data-city="Charlotte, NC" className="city-card bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ivory">Charlotte, NC</h3>
                <p className="text-xs text-ivory-muted mt-1">Charlotte Douglas International (CLT)</p>
              </div>
              <Link href="/pennsylvania/philadelphia" className="text-xs font-semibold text-champagne hover:underline shrink-0">Philadelphia car service &rarr;</Link>
            </div>
            <div data-city="Austin, TX" className="city-card bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ivory">Austin, TX</h3>
                <p className="text-xs text-ivory-muted mt-1">Austin-Bergstrom International (AUS)</p>
              </div>
              <Link href="/pennsylvania/philadelphia" className="text-xs font-semibold text-champagne hover:underline shrink-0">Philadelphia car service &rarr;</Link>
            </div>
          </div>

          {/* Empty Search State */}
          <div id="empty-cities-state" hidden={true} className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-8 text-center mt-4">
            <p className="text-sm text-ivory font-medium">No city matched your search.</p>
            <button type="button" id="reset-cities-btn" className="mt-3 text-xs font-bold uppercase tracking-wider text-champagne hover:underline">Clear search</button>
          </div>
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
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Direct Dispatch Line</p>
              <p className="font-display text-2xl font-semibold text-charcoal tabular-nums mt-0.5">+1 (615) 555-0100</p>
              <p className="text-xs text-charcoal-muted">booking@aurelialimo.com</p>
            </div>
            <a href="tel:+16155550100" className="bg-obsidian text-ivory font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-obsidian-card transition-colors">
              Call Dispatch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
