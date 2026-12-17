import Link from 'next/link';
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
      <section id="book" className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left 5 Columns: Headline + Booking Widget */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-obsidian-card border border-obsidian-border">
                <span className="material-symbols-outlined text-sm text-champagne" style={{fontVariationSettings: '&#39'}} aria-hidden="true">star</span>
                <span className="text-xs font-medium text-ivory-muted tabular-nums">Nashville · Charlotte · Philadelphia</span>
              </div>
              <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
                Luxury Black Car &amp; Chauffeur Service
              </h1>
              <p className="text-sm lg:text-base text-ivory-muted leading-relaxed">
                Private airport transfers, corporate travel, weddings and hourly standby in Nashville, Charlotte and Philadelphia.
              </p>
            </div>

            {/* Booking Form Card */}
            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col gap-5">
              {/* Service Mode Tabs */}
              <div role="tablist" aria-label="Ride type" className="grid grid-cols-2 gap-2 p-1 bg-obsidian rounded-xl border border-obsidian-border">
                <button role="tab" type="button" aria-selected="true" data-mode="one-way" className="hero-tab py-2.5 px-4 rounded-lg text-sm font-semibold bg-champagne text-obsidian transition-colors">
                  One way
                </button>
                <button role="tab" type="button" aria-selected="false" data-mode="hourly" className="hero-tab py-2.5 px-4 rounded-lg text-sm font-semibold text-ivory-muted hover:text-ivory transition-colors">
                  By the hour
                </button>
              </div>

              <form className="flex flex-col gap-4" onsubmit="return false;">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Pickup location</span>
                  <div className="flex items-center gap-3 bg-obsidian-card border border-obsidian-border focus-within:border-champagne rounded-xl px-3.5 py-2.5 transition-colors">
                    <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">my_location</span>
                    <input type="text" value="Nashville International (BNA)" placeholder="Airport, hotel, or street address" className="w-full bg-transparent border-0 p-0 text-sm text-ivory placeholder:text-ivory-muted focus:ring-0" />
                  </div>
                </label>

                <label id="hero-dropoff" className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Drop-off location</span>
                  <div className="flex items-center gap-3 bg-obsidian-card border border-obsidian-border focus-within:border-champagne rounded-xl px-3.5 py-2.5 transition-colors">
                    <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">location_on</span>
                    <input type="text" value="Downtown Nashville, TN" placeholder="Destination address or venue" className="w-full bg-transparent border-0 p-0 text-sm text-ivory placeholder:text-ivory-muted focus:ring-0" />
                  </div>
                </label>

                <label id="hero-duration" hidden={true} className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Duration</span>
                  <div className="flex items-center gap-3 bg-obsidian-card border border-obsidian-border focus-within:border-champagne rounded-xl px-3.5 py-2.5 transition-colors">
                    <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">hourglass_top</span>
                    <input type="text" value="4 Hours · Chauffeur on standby" placeholder="Select hours" className="w-full bg-transparent border-0 p-0 text-sm text-ivory placeholder:text-ivory-muted focus:ring-0" />
                  </div>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Date &amp; time</span>
                    <div className="flex items-center gap-2.5 bg-obsidian-card border border-obsidian-border focus-within:border-champagne rounded-xl px-3.5 py-2.5 transition-colors">
                      <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">calendar_today</span>
                      <input type="text" value="Dec 18 · 14:30" className="w-full bg-transparent border-0 p-0 text-sm tabular-nums text-ivory focus:ring-0" />
                    </div>
                  </label>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Guests &amp; Bags</span>
                    <div className="flex items-center justify-between bg-obsidian-card border border-obsidian-border rounded-xl px-3.5 py-2">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-ivory-muted" aria-hidden="true">group</span>
                        <button type="button" id="m-pax-minus" className="w-5 h-5 rounded bg-obsidian text-ivory-muted hover:text-ivory text-xs">-</button>
                        <span id="m-pax-val" className="text-sm font-semibold tabular-nums">2</span>
                        <button type="button" id="m-pax-plus" className="w-5 h-5 rounded bg-obsidian text-ivory-muted hover:text-ivory text-xs">+</button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-ivory-muted" aria-hidden="true">luggage</span>
                        <button type="button" id="m-bag-minus" className="w-5 h-5 rounded bg-obsidian text-ivory-muted hover:text-ivory text-xs">-</button>
                        <span id="m-bag-val" className="text-sm font-semibold tabular-nums">2</span>
                        <button type="button" id="m-bag-plus" className="w-5 h-5 rounded bg-obsidian text-ivory-muted hover:text-ivory text-xs">+</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Return Trip & Stop Toggles */}
                <div className="flex flex-wrap items-center gap-5 text-xs text-ivory-muted pt-1">
                  <label className="inline-flex items-center gap-2 cursor-pointer hover:text-ivory">
                    <input type="checkbox" className="rounded bg-obsidian-card border-obsidian-border text-champagne focus:ring-champagne" />
                    <span>Also book a return trip</span>
                  </label>
                  <button type="button" className="inline-flex items-center gap-1 text-champagne hover:underline font-medium">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">add</span>
                    <span>Add a stop</span>
                  </button>
                </div>

                <a href="#rate-calculator" className="w-full bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors mt-1">
                  <span>Calculate instant fare</span>
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                </a>
              </form>

              <div className="pt-3 border-t border-obsidian-border flex items-center justify-between text-xs text-ivory-muted">
                <span>Need immediate dispatch?</span>
                <a href="tel:+16155550100" className="text-ivory font-semibold tabular-nums hover:text-champagne">Call (615) 555-0100</a>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Full-Color Hero Car Stage + Illustrative Route Card */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="relative rounded-2xl overflow-hidden border border-obsidian-border bg-obsidian-elevated">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCFY8jC33lHl4Wqg0CuQFGiVQ8TZ23M1i8Sdhm5bP9fTncd_moygaKSIYVLi-q53uWsqX5WkfiK0md1kZC_vx1EKT8glhoO7zo3vjoNz4GYDhkdFH9577VSQ-eMI3F4Jo5hnrXBVcB5sPQepEOnL2v6JoyHatcV8ryLC-RgWb-hROa39tzDp_Gto1TvMwvYC9rta5vaL87YZZrvtDycr6e-R_oNOCTLWLKVcbkkz0pSxTN2JrlncL3E1GvoIA" alt="Black Mercedes-Benz S-Class with uniformed chauffeur at a warm-lit luxury hotel entrance" className="w-full aspect-[16/10] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent"></div>

              {/* Floating Route Preview Overlay with Animated SVG Path */}
              <div className="absolute bottom-4 left-4 right-4 bg-obsidian/90 border border-obsidian-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="w-6 h-6 rounded-full bg-champagne text-obsidian text-xs font-bold flex items-center justify-center">A</span>
                    <div className="flex flex-col">
                      <span className="text-xs text-ivory-muted">Your pickup</span>
                      <span id="hero-preview-from" className="text-sm font-semibold text-ivory">Nashville (BNA)</span>
                    </div>
                  </div>
                  <svg className="w-16 h-6 shrink-0 hidden sm:block" viewBox="0 0 64 24" fill="none" aria-hidden="true">
                    <path d="M2 12 Q 32 2, 62 12" stroke="#D4AF37" strokeWidth="2" className="animate-route-dash" />
                    <circle cx="60" cy="12" r="2.5" fill="#D4AF37" />
                  </svg>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="w-6 h-6 rounded-full border border-champagne text-champagne text-xs font-bold flex items-center justify-center">B</span>
                    <div className="flex flex-col">
                      <span className="text-xs text-ivory-muted">Your destination</span>
                      <span id="hero-preview-to" className="text-sm font-semibold text-ivory">Downtown Nashville</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-ivory-muted border-t sm:border-t-0 sm:border-l border-obsidian-border pt-2 sm:pt-0 sm:pl-4 tabular-nums shrink-0">
                  <span>Illustrative route</span>
                  <span className="text-champagne font-semibold">~38 min · 28 mi</span>
                </div>
              </div>
            </div>

            {/* 3 Trust Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-champagne text-2xl" aria-hidden="true">flight_land</span>
                <div>
                  <p className="text-sm font-semibold text-ivory">Flight Tracking</p>
                  <p className="text-xs text-ivory-muted">Real-time arrival sync</p>
                </div>
              </div>
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-champagne text-2xl" aria-hidden="true">verified_user</span>
                <div>
                  <p className="text-sm font-semibold text-ivory">Licensed Chauffeurs</p>
                  <p className="text-xs text-ivory-muted">Insured &amp; background-checked</p>
                </div>
              </div>
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-champagne text-2xl" aria-hidden="true">payments</span>
                <div>
                  <p className="text-sm font-semibold text-ivory">All-Inclusive Quote</p>
                  <p className="text-xs text-ivory-muted">Tolls &amp; gratuity included</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* parked: Section 2: Instant Booking & Rate Calculator — see docs/parked-sections.html */}

      {/* parked: Section 2B: Clerk-Style — see docs/parked-sections.html */}

      {/* parked: Memorable Signature Section — see docs/parked-sections.html */}

      {/* Section 3: How It Works (Warm Pearl Contrast Section) */}
      <section id="how-it-works" className="bg-pearl text-charcoal py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">How it works</span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mt-1">
                A few simple steps. A smoother journey.
              </h2>
            </div>
            <a href="#book" className="text-sm font-semibold text-charcoal border-b-2 border-champagne pb-0.5 self-start md:self-auto hover:opacity-75">
              Review your quote before booking
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 reveal-up">
            {/* Step 1 */}
            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-6 card-hover-lift">
              <div className="bg-pearl rounded-xl p-4 border border-pearl-border flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-charcoal-muted">
                  <span>Example itinerary · 2 guests</span>
                  <span className="font-semibold text-charcoal">BNA → NASH</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-pearl-border text-sm">
                  <span className="font-semibold">Premium Sedan</span>
                  <span className="text-charcoal-muted tabular-nums">3 PAX · 3 BAGS</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-pearl-border text-sm">
                  <span className="font-semibold">Premium SUV</span>
                  <span className="text-charcoal-muted tabular-nums">6 PAX · 8 BAGS</span>
                </div>
                <div className="flex items-center justify-between pt-1 text-sm">
                  <span className="font-semibold">Executive Sprinter</span>
                  <span className="text-charcoal-muted tabular-nums">14 PAX · 15 BAGS</span>
                </div>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Step 01</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Book your ride</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Choose your pickup, destination, travel time, and preferred vehicle. Review your itemized quote and confirm in seconds.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="bg-obsidian text-ivory rounded-xl p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-ivory-muted">
                  <span>Arrivals · Live</span>
                  <span className="text-emerald-status font-semibold">TRACKING</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-obsidian-border tabular-nums">
                  <span className="font-semibold text-ivory">NEW YORK</span>
                  <span className="text-emerald-status font-semibold">LANDED</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-obsidian-border tabular-nums">
                  <span className="font-semibold text-ivory">CHICAGO</span>
                  <span className="text-ivory-muted">13:50</span>
                </div>
                <div className="mt-1 bg-obsidian-card border border-obsidian-border rounded-lg p-3 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-champagne font-semibold">Aurelia Limo</span>
                  <span className="text-sm font-display font-semibold text-ivory">M. Johnson</span>
                </div>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Step 02</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Meet your chauffeur</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Follow your confirmed pickup instructions and meet your uniformed chauffeur curbside or inside baggage claim with a greeting sign.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="bg-pearl rounded-xl p-4 border border-pearl-border flex flex-col gap-3 justify-center h-full min-h-[168px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-charcoal text-ivory flex items-center justify-center">
                    <span className="material-symbols-outlined text-lg text-champagne" aria-hidden="true">directions_car</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">Private Transfer</p>
                    <p className="text-xs text-charcoal-muted">Nashville, TN · Bottled water &amp; Wi-Fi</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-pearl-border rounded-full overflow-hidden mt-2">
                  <div className="h-full w-3/4 bg-champagne rounded-full"></div>
                </div>
                <div className="flex items-center justify-between text-xs text-charcoal-muted tabular-nums">
                  <span>On route</span>
                  <span>12 min to destination</span>
                </div>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Step 03</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Enjoy your journey</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Settle into a quiet, climate-controlled cabin while your chauffeur handles traffic, luggage, and seamless door-to-door arrival.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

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
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBfWmD9cnCUfdQ4oHbeUsGXPGzPfLM7pV8xp5I7tnQnvF3lnJKjy-bChpnZQWMC6g0JRvqF6YYt72TuRdgIRpp79-_jX35GE5DQtItTx0SqHDismmTZgtwrccaa28Dq-MnFVJRpYTZzKBi6FA5zaE1-J-3mHX7a_33btl5bT9JAZirzUjf9D-SAq9xPjaEaYG1H5yo2x48X8bsjgquhelCei3_SJQU_jodY4GO-8e2LJuSkTRymUVWqUroEaMomVkM" alt="Chauffeur greeting traveler beside black SUV at airport terminal" className="w-full aspect-[4/3] object-cover" />
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold text-ivory">Airport Transfers</h3>
                <p className="text-sm text-ivory-muted leading-relaxed">
                  Flight tracking, optional inside meet &amp; greet, and complimentary waiting time confirmed before pickup.
                </p>
              </div>
            </article>

            {/* Corporate Travel */}
            <article className="bg-obsidian-elevated border border-obsidian-border rounded-2xl overflow-hidden flex flex-col card-hover-lift">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCFY8jC33lHl4Wqg0CuQFGiVQ8TZ23M1i8Sdhm5bP9fTncd_moygaKSIYVLi-q53uWsqX5WkfiK0md1kZC_vx1EKT8glhoO7zo3vjoNz4GYDhkdFH9577VSQ-eMI3F4Jo5hnrXBVcB5sPQepEOnL2v6JoyHatcV8ryLC-RgWb-hROa39tzDp_Gto1TvMwvYC9rta5vaL87YZZrvtDycr6e-R_oNOCTLWLKVcbkkz0pSxTN2JrlncL3E1GvoIA" alt="Executive black sedan waiting outside luxury hotel" className="w-full aspect-[4/3] object-cover" />
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold text-ivory">Corporate &amp; Hourly</h3>
                <p className="text-sm text-ivory-muted leading-relaxed">
                  Executive sedans and SUVs on standby for board meetings, diplomatic roadshows, and client pickups.
                </p>
              </div>
            </article>

            {/* Weddings & Events */}
            <article className="bg-obsidian-elevated border border-obsidian-border rounded-2xl overflow-hidden flex flex-col card-hover-lift">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrADEjQQuY2RbcbL-XK7auHEOkT4FwbExsFIYP2RtW1bQEbgKnAggcH7o_UTBNV3_FF5Pj-8I3MiLZQzWHScqU-P6STKsG8zQPshp0o0j33r_3b0bJyyLuRrETHLflMHJO_qHfyeRBW7xkPmelkKwByBbNTx11exiFh2tekytbmqC-Wx0BRXJc1Rydm2zSKXS9gWAKD9_Tu60hMUplMvalhBjSm6cyHe8fgTm7CQxU1XnPCCGOMG9681lF01fB3Jqg" alt="Classic black stretch limousine at a wedding estate entrance" className="w-full aspect-[4/3] object-cover" />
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
                  <p className="text-xs text-charcoal-muted mt-0.5">Cadillac Escalade ESV or Suburban</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-charcoal-muted">6 PAX · 8 BAGS</span>
              </button>

              <button type="button" data-car="sprinter" className="fleet-btn text-left bg-pearl-card text-charcoal border border-pearl-border hover:border-charcoal rounded-xl p-4 flex items-center justify-between transition-colors">
                <div>
                  <p className="font-semibold text-base">Executive Sprinter</p>
                  <p className="text-xs text-charcoal-muted mt-0.5">Mercedes-Benz Sprinter Jet Class</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-charcoal-muted">14 PAX · 15 BAGS</span>
              </button>

              <button type="button" data-car="limo" className="fleet-btn text-left bg-pearl-card text-charcoal border border-pearl-border hover:border-charcoal rounded-xl p-4 flex items-center justify-between transition-colors">
                <div>
                  <p className="font-semibold text-base">Stretch Limousine</p>
                  <p className="text-xs text-charcoal-muted mt-0.5">Lincoln / Escalade Stretch · Events</p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-charcoal-muted">9–16 PAX</span>
              </button>
            </div>

            {/* Right 7 Columns: Active Vehicle Showcase */}
            <div className="lg:col-span-7 bg-pearl-card border border-pearl-border rounded-2xl overflow-hidden">
              <img id="m-fleet-img" src="https://lh3.googleusercontent.com/aida/ALJJyrCFY8jC33lHl4Wqg0CuQFGiVQ8TZ23M1i8Sdhm5bP9fTncd_moygaKSIYVLi-q53uWsqX5WkfiK0md1kZC_vx1EKT8glhoO7zo3vjoNz4GYDhkdFH9577VSQ-eMI3F4Jo5hnrXBVcB5sPQepEOnL2v6JoyHatcV8ryLC-RgWb-hROa39tzDp_Gto1TvMwvYC9rta5vaL87YZZrvtDycr6e-R_oNOCTLWLKVcbkkz0pSxTN2JrlncL3E1GvoIA" alt="Mercedes-Benz S-Class Premium Sedan" className="w-full aspect-[16/9] object-cover" />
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
                  <span className="px-3 py-1 rounded-full bg-pearl border border-pearl-border text-xs font-medium text-charcoal">Heated Seats</span>
                  <span className="px-3 py-1 rounded-full bg-pearl border border-pearl-border text-xs font-medium text-charcoal">Bottled Water</span>
                  <span className="px-3 py-1 rounded-full bg-pearl border border-pearl-border text-xs font-medium text-charcoal">Free WiFi</span>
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

      {/* Section 5: Popular Cities & Airports */}
      <section id="cities" className="bg-obsidian py-16 lg:py-20 border-t border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-champagne">Where We Drive</span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mt-1">
                Popular cities. One familiar standard.
              </h2>
            </div>
            <a href="#book" className="text-sm font-semibold text-champagne hover:underline">Explore all our destinations</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Black Car &amp; Limo</p>
                <h3 className="text-lg font-semibold text-ivory mt-0.5">Nashville, TN</h3>
                <p className="text-xs text-ivory-muted mt-1">Dulles (BNA) · Reagan (DCA)</p>
              </div>
              <span className="material-symbols-outlined text-ivory-muted" aria-hidden="true">arrow_forward</span>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Black Car &amp; Limo</p>
                <h3 className="text-lg font-semibold text-ivory mt-0.5">New York City, NY</h3>
                <p className="text-xs text-ivory-muted mt-1">JFK · LaGuardia · Teterboro (TEB)</p>
              </div>
              <span className="material-symbols-outlined text-ivory-muted" aria-hidden="true">arrow_forward</span>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Black Car &amp; Limo</p>
                <h3 className="text-lg font-semibold text-ivory mt-0.5">Los Angeles, CA</h3>
                <p className="text-xs text-ivory-muted mt-1">LAX · Van Nuys (VNY)</p>
              </div>
              <span className="material-symbols-outlined text-ivory-muted" aria-hidden="true">arrow_forward</span>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Black Car &amp; Limo</p>
                <h3 className="text-lg font-semibold text-ivory mt-0.5">Miami, FL</h3>
                <p className="text-xs text-ivory-muted mt-1">MIA · Fort Lauderdale (FLL)</p>
              </div>
              <span className="material-symbols-outlined text-ivory-muted" aria-hidden="true">arrow_forward</span>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Black Car &amp; Limo</p>
                <h3 className="text-lg font-semibold text-ivory mt-0.5">Chicago, IL</h3>
                <p className="text-xs text-ivory-muted mt-1">O&#39;Hare (ORD) · Midway (MDW)</p>
              </div>
              <span className="material-symbols-outlined text-ivory-muted" aria-hidden="true">arrow_forward</span>
            </div>

            <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Black Car &amp; Limo</p>
                <h3 className="text-lg font-semibold text-ivory mt-0.5">San Francisco, CA</h3>
                <p className="text-xs text-ivory-muted mt-1">SFO · San José (SJC)</p>
              </div>
              <span className="material-symbols-outlined text-ivory-muted" aria-hidden="true">arrow_forward</span>
            </div>
          </div>
        </div>
      </section>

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
