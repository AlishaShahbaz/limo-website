import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

export const metadata = {
  title: 'Airport Car Service | Flat-Rate Private Transfers 24/7',
  description: 'Flat-rate airport car service with flight tracking, included wait time and meet-and-greet pickup. Book a private airport transfer in under two minutes.',
  alternates: { canonical: '/services/airport-transfers' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Airport transfers' },
];

/* Mirrors the questions rendered on this page. */
const faqs = [
  { q: 'What happens if my flight is delayed or lands early?', a: 'We adjust your chauffeur\'s staging time automatically using live FAA flight data—there is no extra charge for flight delays.' },
  { q: 'Where do I meet my chauffeur for Inside Meet & Greet?', a: 'For domestic arrivals, your chauffeur waits at your designated baggage carousel. For international flights, they meet you immediately outside the customs exit doors.' },
  { q: 'Do you coordinate with private FBO terminals?', a: 'Yes. Provide your tail number and FBO name (such as Signature, Atlantic, or Jet Aviation) and we arrange ramp-side access where airport security permits.' },
];

export default function ServicesAirportTransfersPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), serviceSchema({ name: 'Airport Car Service', description: 'Flat-rate airport car service with flight tracking, included wait time and meet-and-greet pickup. Book a private airport transfer in under two minutes.', url: '/services/airport-transfers' }), faqSchema(faqs))} />
<Breadcrumb trail={trail} />

      {/* Hero: Aviation & Airport Transfer Showcase */}
      <section id="book-airport" className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 6 Columns: Headline + Flight Tracking Widget */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-obsidian-card border border-obsidian-border">
              <span className="w-2 h-2 rounded-full bg-emerald-status"></span>
              <span className="text-xs font-medium text-ivory-muted uppercase tracking-wider">FAA &amp; FBO Radar Sync Active</span>
            </div>

            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              Airport &amp; Private Aviation Transfers
            </h1>
            <p className="text-sm lg:text-base text-ivory-muted leading-relaxed">
              Whether arriving on a commercial wide-body or a private charter at an FBO, your chauffeur tracks your tail number in real time and meets you without delay.
            </p>

            {/* Interactive Flight Lookup & Instant Pickup Card */}
            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Arrival Airport</span>
                  <div className="flex items-center gap-2.5 bg-obsidian-card border border-obsidian-border focus-within:border-champagne rounded-xl px-3.5 py-2.5">
                    <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">flight_land</span>
                    <input type="text" value="Washington Dulles (BNA)" className="w-full bg-transparent border-0 p-0 text-sm text-ivory focus:ring-0" />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Flight / Tail Number</span>
                  <div className="flex items-center gap-2.5 bg-obsidian-card border border-obsidian-border focus-within:border-champagne rounded-xl px-3.5 py-2.5">
                    <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">airplane_ticket</span>
                    <input id="flight-input" type="text" value="UA 842" placeholder="e.g. UA 842 or N418QS" className="w-full bg-transparent border-0 p-0 text-sm tabular-nums text-ivory focus:ring-0" />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Destination Address</span>
                <div className="flex items-center gap-2.5 bg-obsidian-card border border-obsidian-border focus-within:border-champagne rounded-xl px-3.5 py-2.5">
                  <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">location_on</span>
                  <input type="text" value="The Hay-Adams, Downtown Washington DC" className="w-full bg-transparent border-0 p-0 text-sm text-ivory focus:ring-0" />
                </div>
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="text-xs text-ivory-muted">
                  <span className="text-emerald-status font-semibold">60 min</span> complimentary international wait included
                </div>
                <a href="#corridors" className="bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors">
                  <span>Confirm airport pickup</span>
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Full-Color Airport Photo + Live Arrivals Telemetry */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="relative rounded-2xl overflow-hidden border border-obsidian-border bg-obsidian-elevated">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCbj2SjPs4M6-76o6oRROyyZdhw_glpOseKMHBLEv2itRGo0HWF8OTmjvzBX3fBN8d4h7CSGscsdR8gKTktIcsHn95Y7Ul4JBiv98MmrrnqECs9b-GKaQnsoaKElGMhNYBPhtw2cu1PFeZbu63-MWdny5OJbxwYPE4XAJG_GQltDOjvD-lje_aFzkexr0DjkRQuzCTb_F4BfgfRd7jyD4JgVDjkAtJVOE0M2vKwBeNslBBMCvj7xVzCsBBojL45O_8" alt="Uniformed chauffeur greeting traveler beside a black luxury SUV at an airport terminal" className="w-full aspect-[4/3] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/15 to-transparent"></div>

              {/* Live Arrivals Radar Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-obsidian/90 border border-obsidian-border rounded-xl p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-widest font-semibold text-champagne">Live Terminal &amp; FBO Feed</span>
                  <span className="text-emerald-status font-semibold tabular-nums">SYNCED · 14 SEC AGO</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-xs tabular-nums">
                  <div className="bg-obsidian-card border border-obsidian-border rounded-lg p-2.5">
                    <p className="font-semibold text-ivory">UA 842 · LHR</p>
                    <p className="text-emerald-status font-semibold mt-0.5">LANDED · BNA</p>
                  </div>
                  <div className="bg-obsidian-card border border-obsidian-border rounded-lg p-2.5">
                    <p className="font-semibold text-ivory">N418QS · FBO</p>
                    <p className="text-champagne font-semibold mt-0.5">ON APPROACH</p>
                  </div>
                  <div className="bg-obsidian-card border border-obsidian-border rounded-lg p-2.5">
                    <p className="font-semibold text-ivory">BA 293 · LHR</p>
                    <p className="text-ivory-muted mt-0.5">ETA 14:20</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Three-Tier Arrival Protocol (Pearl Section) */}
      <section id="protocol" className="bg-pearl text-charcoal py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Arrival Protocol</span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mt-1">
                Three ways we greet your flight
              </h2>
            </div>
            <p className="text-sm text-charcoal-muted max-w-md">
              Select the arrival protocol that matches your terminal, luggage volume, and privacy preference.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <article className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-6 card-hover-lift">
              <div>
                <div className="w-11 h-11 rounded-xl bg-obsidian text-champagne flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">directions_car</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Tier 01 · Curbside</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Curbside Express</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Step outside arrivals and message your chauffeur—your vehicle pulls up to the designated commercial lane within two minutes.
                </p>
              </div>
              <div className="pt-4 border-t border-pearl-border flex items-center justify-between text-xs font-semibold tabular-nums">
                <span className="text-charcoal-muted">Wait allowance</span>
                <span className="text-charcoal">30 min Domestic · 60 min Intl</span>
              </div>
            </article>

            <article className="bg-obsidian text-ivory border border-champagne rounded-2xl p-6 flex flex-col justify-between gap-6 card-hover-lift">
              <div>
                <div className="w-11 h-11 rounded-xl bg-champagne text-obsidian flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">badge</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-champagne">Tier 02 · Most Popular</span>
                <h3 className="font-display text-2xl font-semibold text-ivory mt-1">Inside Meet &amp; Greet</h3>
                <p className="text-sm text-ivory-muted mt-2 leading-relaxed">
                  Your uniformed chauffeur meets you inside baggage claim or customs exit with a personalized digital greeting sign and luggage assistance.
                </p>
              </div>
              <div className="pt-4 border-t border-obsidian-border flex items-center justify-between text-xs font-semibold tabular-nums">
                <span className="text-ivory-muted">Wait allowance</span>
                <span className="text-champagne">60 min Complimentary</span>
              </div>
            </article>

            <article className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-6 card-hover-lift">
              <div>
                <div className="w-11 h-11 rounded-xl bg-obsidian text-champagne flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">flight</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Tier 03 · Private Aviation</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">FBO Tarmac Ramp</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Direct ramp-side coordination with Signature, Atlantic, or Jet Aviation FBOs for immediate aircraft-to-cabin transfer.
                </p>
              </div>
              <div className="pt-4 border-t border-pearl-border flex items-center justify-between text-xs font-semibold tabular-nums">
                <span className="text-charcoal-muted">Wait allowance</span>
                <span className="text-charcoal">90 min Tail-Number Standby</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Flat-Rate Airport Corridors (Obsidian Section) */}
      <section id="corridors" className="bg-obsidian py-16 lg:py-20 border-t border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-champagne">Transparent Pricing</span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mt-1">
                Confirmed flat-rate airport corridors
              </h2>
            </div>
            <span className="text-xs text-ivory-muted">All-inclusive sedan rates · Tolls &amp; gratuity included</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col justify-between gap-4 card-hover-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">BNA → Nashville, TN</span>
                <span className="font-display text-2xl font-semibold text-ivory tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
              </div>
              <p className="text-xs text-ivory-muted">Dulles International to Downtown Nashville, Georgetown, or Capitol Hill · ~38 min</p>
              <a href="#book-airport" className="text-xs font-semibold uppercase tracking-wider text-champagne hover:underline">Select corridor →</a>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col justify-between gap-4 card-hover-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">JFK → Midtown Manhattan</span>
                <span className="font-display text-2xl font-semibold text-ivory tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
              </div>
              <p className="text-xs text-ivory-muted">John F. Kennedy International to Midtown, SoHo, or Upper East Side · ~45 min</p>
              <a href="#book-airport" className="text-xs font-semibold uppercase tracking-wider text-champagne hover:underline">Select corridor →</a>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col justify-between gap-4 card-hover-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">LAX → Beverly Hills</span>
                <span className="font-display text-2xl font-semibold text-ivory tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
              </div>
              <p className="text-xs text-ivory-muted">Los Angeles International to Beverly Hills, Bel Air, or West Hollywood · ~32 min</p>
              <a href="#book-airport" className="text-xs font-semibold uppercase tracking-wider text-champagne hover:underline">Select corridor →</a>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col justify-between gap-4 card-hover-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">MIA → Miami Beach</span>
                <span className="font-display text-2xl font-semibold text-ivory tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
              </div>
              <p className="text-xs text-ivory-muted">Miami International to South Beach, Brickell, or Bal Harbour · ~25 min</p>
              <a href="#book-airport" className="text-xs font-semibold uppercase tracking-wider text-champagne hover:underline">Select corridor →</a>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col justify-between gap-4 card-hover-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">ORD → The Loop</span>
                <span className="font-display text-2xl font-semibold text-ivory tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
              </div>
              <p className="text-xs text-ivory-muted">Chicago O&#39;Hare International to Downtown Loop or Gold Coast · ~35 min</p>
              <a href="#book-airport" className="text-xs font-semibold uppercase tracking-wider text-champagne hover:underline">Select corridor →</a>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col justify-between gap-4 card-hover-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">SFO → Financial District</span>
                <span className="font-display text-2xl font-semibold text-ivory tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
              </div>
              <p className="text-xs text-ivory-muted">San Francisco International to Nob Hill, SoMa, or Financial District · ~28 min</p>
              <a href="#book-airport" className="text-xs font-semibold uppercase tracking-wider text-champagne hover:underline">Select corridor →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Airport FAQ (Pearl Section) */}
      <section id="airport-faq" className="bg-pearl text-charcoal py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Airport Dispatch</span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal">
              Questions before you fly.
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Our aviation dispatch desk monitors delays, gate changes, and customs queues 24/7.
            </p>
            <a href="tel:+16155550100" className="bg-obsidian text-ivory text-center font-semibold text-sm py-3 px-5 rounded-xl tabular-nums hover:bg-obsidian-card transition-colors self-start">
              Call Aviation Desk · (615) 555-0100
            </a>
          </div>

          <div className="lg:col-span-8 border-t border-pearl-border">
            <details className="border-b border-pearl-border py-5 group" open="">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-base font-semibold text-charcoal"><span className="text-charcoal-muted tabular-nums mr-3">01</span>What happens if my flight is delayed or lands early?</span>
                <span className="material-symbols-outlined text-charcoal-muted transition-transform group-open:rotate-45" aria-hidden="true">add</span>
              </summary>
              <p className="text-sm text-charcoal-muted mt-3 pr-8 leading-relaxed">
                We adjust your chauffeur&#39;s staging time automatically using live FAA flight data—there is no extra charge for flight delays.
              </p>
            </details>

            <details className="border-b border-pearl-border py-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-base font-semibold text-charcoal"><span className="text-charcoal-muted tabular-nums mr-3">02</span>Where do I meet my chauffeur for Inside Meet &amp; Greet?</span>
                <span className="material-symbols-outlined text-charcoal-muted transition-transform group-open:rotate-45" aria-hidden="true">add</span>
              </summary>
              <p className="text-sm text-charcoal-muted mt-3 pr-8 leading-relaxed">
                For domestic arrivals, your chauffeur waits at your designated baggage carousel. For international flights, they meet you immediately outside the customs exit doors.
              </p>
            </details>

            <details className="border-b border-pearl-border py-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="text-base font-semibold text-charcoal"><span className="text-charcoal-muted tabular-nums mr-3">03</span>Do you coordinate with private FBO terminals?</span>
                <span className="material-symbols-outlined text-charcoal-muted transition-transform group-open:rotate-45" aria-hidden="true">add</span>
              </summary>
              <p className="text-sm text-charcoal-muted mt-3 pr-8 leading-relaxed">
                Yes. Provide your tail number and FBO name (such as Signature, Atlantic, or Jet Aviation) and we arrange ramp-side access where airport security permits.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
