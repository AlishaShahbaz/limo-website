import Link from 'next/link';
import Hero from '@/components/Hero';
import CityCards from '@/components/CityCards';
import HowItWorks from '@/components/HowItWorks';
import Img from '@/components/Img';
import { cities } from '@/lib/cities';
import Schema from '@/components/Schema';
import { graph, faqSchema } from '@/lib/schema';

export const metadata = {
  title: 'Aurelia Chauffeur — Premier Black Car & Limo Service',
  description: 'Private black car and chauffeur service in Philadelphia, Tampa, Nashville, Charlotte and Austin. Flat rates agreed before you book, flight-tracked airport runs.',
  alternates: { canonical: '/' },
};

/* Mirrors the questions rendered on this page. */
const faqs = [
  { q: 'How does all-inclusive pricing work?', a: 'Your quote shows one total price for your selected trip, including tolls, standard waiting time, and chauffeur gratuity.' },
  { q: 'Do you track my flight?', a: 'Yes. We monitor commercial and private flight arrivals in real time so your chauffeur is staged precisely when you land.' },
  { q: 'Are your chauffeurs licensed professionals?', a: 'Every ride is handled by a licensed, insured, and background-checked professional chauffeur—never a rideshare driver.' },
  { q: 'What if my plans change?', a: 'Contact our 24/7 reservations desk anytime to update pickup windows, add stops, or adjust your vehicle class.' },
];

export default function HomePage() {
  return (
    <>
      <Schema data={graph(faqSchema(faqs))} />


      {/* parked: Live Global Dispatch Ticker — see docs/parked-sections.html */}

      {/* Hero Section: Dark Luxury Split with Booking Card & Live Route Stage */}
      <Hero />

      <HowItWorks />

      {/* Section 4: Core Services (Full-Color Visual Cards) */}
      <section id="services" className="bg-obsidian py-16 lg:py-20 border-t border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-champagne">Core Services</span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mt-1">
                Crafted for every occasion
              </h2>
            </div>
            <p className="text-sm text-ivory-muted max-w-md">
              From early-morning tarmac pickups to multi-vehicle wedding coordination, every itinerary is managed by our 24/7 dispatch desk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-up">
            {/* Airport Transfers */}
            <article className="bg-obsidian-elevated border border-obsidian-border rounded-2xl overflow-hidden flex flex-col card-hover-lift">
              <Img alt={'Chauffeur greeting a traveller at an airport terminal'} className="w-full aspect-[4/3] object-cover" ratio="" />
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold text-ivory">Airport Transfers</h3>
                <p className="text-sm text-ivory-muted leading-relaxed">
                  Flight tracking, optional inside meet &amp; greet, and complimentary waiting time confirmed before pickup.
                </p>
              </div>
            </article>

            {/* Corporate Travel */}
            <article className="bg-obsidian-elevated border border-obsidian-border rounded-2xl overflow-hidden flex flex-col card-hover-lift">
              <Img alt={'Executive sedan waiting outside a hotel'} className="w-full aspect-[4/3] object-cover" ratio="" />
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold text-ivory">Corporate &amp; Hourly</h3>
                <p className="text-sm text-ivory-muted leading-relaxed">
                  Executive sedans and SUVs for board meetings, client roadshows and guest pickups.
                </p>
              </div>
            </article>

            {/* Weddings & Events */}
            <article className="bg-obsidian-elevated border border-obsidian-border rounded-2xl overflow-hidden flex flex-col card-hover-lift">
              <Img alt={'Stretch limousine at a wedding venue entrance'} className="w-full aspect-[4/3] object-cover" ratio="" />
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold text-ivory">Weddings &amp; Galas</h3>
                <p className="text-sm text-ivory-muted leading-relaxed">
                  Immaculate stretch limousines, Sprinters, and coordinated guest shuttles for the day everything must go right.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 4: Interactive Fleet Explorer */}
      <section id="fleet" className="bg-pearl text-charcoal py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Our Fleet</span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mt-1">
                Maximum comfort and safety for your trip
              </h2>
            </div>
            <span className="text-sm text-charcoal-muted">Select a vehicle class to inspect specs</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 Columns: Vehicle Class Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <button type="button" data-car="sedan" className="fleet-btn text-left bg-obsidian text-ivory border border-obsidian rounded-xl p-4 flex items-center justify-between transition-colors">
                <div>
                  <p className="font-semibold text-base">Premium Sedan</p>
                  <p className="text-xs text-ivory-muted mt-0.5">Mercedes-Benz S-Class or BMW 7 Series</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-champagne">3 PAX · 3 BAGS</span>
              </button>

              <button type="button" data-car="suv" className="fleet-btn text-left bg-pearl-card text-charcoal border border-pearl-border hover:border-charcoal rounded-xl p-4 flex items-center justify-between transition-colors">
                <div>
                  <p className="font-semibold text-base">Premium SUV</p>
                  <p className="text-xs text-charcoal-muted mt-0.5">Up to 6 passengers · 8 bags</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-charcoal-muted">6 PAX · 8 BAGS</span>
              </button>

              <button type="button" data-car="sprinter" className="fleet-btn text-left bg-pearl-card text-charcoal border border-pearl-border hover:border-charcoal rounded-xl p-4 flex items-center justify-between transition-colors">
                <div>
                  <p className="font-semibold text-base">Executive Sprinter</p>
                  <p className="text-xs text-charcoal-muted mt-0.5">Up to 14 passengers · 15 bags</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-charcoal-muted">14 PAX · 15 BAGS</span>
              </button>

              <button type="button" data-car="limo" className="fleet-btn text-left bg-pearl-card text-charcoal border border-pearl-border hover:border-charcoal rounded-xl p-4 flex items-center justify-between transition-colors">
                <div>
                  <p className="font-semibold text-base">Stretch Limousine</p>
                  <p className="text-xs text-charcoal-muted mt-0.5">Formal events · up to 16 passengers</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-charcoal-muted">9–16 PAX</span>
              </button>
            </div>

            {/* Right 7 Columns: Active Vehicle Showcase */}
            <div className="lg:col-span-7 bg-pearl-card border border-pearl-border rounded-2xl overflow-hidden">
              <Img alt={'Premium sedan, three-quarter view'} className="w-full aspect-[16/9] object-cover" ratio="" />
              <div className="p-6 lg:p-8 flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span id="m-fleet-models" className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Mercedes-Benz S-Class or BMW 7 Series</span>
                    <h3 id="m-fleet-name" className="font-display text-3xl font-semibold text-charcoal mt-0.5">Premium Sedan</h3>
                  </div>
                  <a href="#book" className="bg-obsidian hover:bg-obsidian-card text-ivory font-semibold text-sm px-6 py-3 rounded-xl inline-flex items-center justify-center transition-colors">
                    Book this vehicle
                  </a>
                </div>

                <p id="m-fleet-desc" className="text-sm text-charcoal-muted leading-relaxed">
                  Refined comfort, spacious rear seating, and a whisper-quiet ride for airport transfers, executive travel, and evening arrivals.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-pearl border border-pearl-border text-xs font-medium text-charcoal">Up to 3 passengers</span>
                  <span className="px-3 py-1 rounded-full bg-pearl border border-pearl-border text-xs font-medium text-charcoal">3 large bags</span>
                  <span className="px-3 py-1 rounded-full bg-pearl border border-pearl-border text-xs font-medium text-charcoal">Flat rate</span>
                  <span className="px-3 py-1 rounded-full bg-pearl border border-pearl-border text-xs font-medium text-charcoal">Flight Tracking</span>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-pearl-border">
                  <div>
                    <span className="text-xs text-charcoal-muted">Passengers</span>
                    <p id="m-fleet-pax" className="text-lg font-bold tabular-nums text-charcoal">3</p>
                  </div>
                  <div>
                    <span className="text-xs text-charcoal-muted">Luggage</span>
                    <p id="m-fleet-bags" className="text-lg font-bold tabular-nums text-charcoal">3</p>
                  </div>
                  <div>
                    <span className="text-xs text-charcoal-muted">Vehicle length</span>
                    <p id="m-fleet-len" className="text-lg font-bold tabular-nums text-charcoal">~17 ft</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Cities — read from lib/cities.js so this can never claim a city
          that has no page or no operator. */}
      <CityCards />

      {/* Section 6: Good to Know FAQ */}
      <section id="faq" className="bg-pearl text-charcoal py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Good to Know</span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              A little clarity. A smoother ride.
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Frequently asked questions answered. Our reservations team is available 24/7 if you have a custom itinerary.
            </p>
            <div className="bg-pearl-card border border-pearl-border rounded-xl p-5 mt-2 flex flex-col gap-3">
              <p className="text-sm font-semibold text-charcoal">Still have a question?</p>
              <a href="tel:+16155550100" className="bg-obsidian text-ivory text-center font-semibold text-sm py-2.5 px-4 rounded-lg tabular-nums hover:bg-obsidian-card transition-colors">
                Call (615) 555-0100
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-pearl-border">
            <details className="border-b border-pearl-border py-5 group" open="">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-base font-semibold text-charcoal"><span className="text-charcoal-muted tabular-nums mr-3">01</span>How does all-inclusive pricing work?</span>
                <span className="material-symbols-outlined text-charcoal-muted transition-transform group-open:rotate-45" aria-hidden="true">add</span>
              </summary>
              <p className="text-sm text-charcoal-muted mt-3 pr-8 leading-relaxed">
                Your quote shows one total price for your selected trip, including tolls, standard waiting time, and chauffeur gratuity.
              </p>
            </details>

            <details className="border-b border-pearl-border py-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-base font-semibold text-charcoal"><span className="text-charcoal-muted tabular-nums mr-3">02</span>Do you track my flight?</span>
                <span className="material-symbols-outlined text-charcoal-muted transition-transform group-open:rotate-45" aria-hidden="true">add</span>
              </summary>
              <p className="text-sm text-charcoal-muted mt-3 pr-8 leading-relaxed text-balance">
                Yes. We monitor commercial and private flight arrivals in real time so your chauffeur is staged precisely when you land.
              </p>
            </details>

            <details className="border-b border-pearl-border py-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-base font-semibold text-charcoal"><span className="text-charcoal-muted tabular-nums mr-3">03</span>Are your chauffeurs licensed professionals?</span>
                <span className="material-symbols-outlined text-charcoal-muted transition-transform group-open:rotate-45" aria-hidden="true">add</span>
              </summary>
              <p className="text-sm text-charcoal-muted mt-3 pr-8 leading-relaxed">
                Every ride is handled by a licensed, insured, and background-checked professional chauffeur—never a rideshare driver.
              </p>
            </details>

            <details className="border-b border-pearl-border py-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-base font-semibold text-charcoal"><span className="text-charcoal-muted tabular-nums mr-3">04</span>What if my plans change?</span>
                <span className="material-symbols-outlined text-charcoal-muted transition-transform group-open:rotate-45" aria-hidden="true">add</span>
              </summary>
              <p className="text-sm text-charcoal-muted mt-3 pr-8 leading-relaxed">
                Contact our 24/7 reservations desk anytime to update pickup windows, add stops, or adjust your vehicle class.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
