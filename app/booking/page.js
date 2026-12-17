import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Get a Flat Rate | Book a Chauffeur Car | Aurelia Limo',
  description: 'Quote and book a chauffeured sedan, SUV or Sprinter van. Flat rate shown before you confirm, with flight tracking on every airport booking and 24-hour dispatch.',
  alternates: { canonical: '/booking' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Book a ride' },
];

export default function BookingPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
<Breadcrumb trail={trail} />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="mb-10">
          <Link href="/#rate-calculator" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ivory-muted hover:text-champagne transition-colors mb-3">
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>
            <span>Back to Rate Calculator</span>
          </Link>
          <h1 className="font-display text-3xl lg:text-5xl font-semibold text-ivory">
            Complete Your Chauffeur Reservation
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left 7 Columns: Passenger, Flight & Payment Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Passenger Information */}
            <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-obsidian-border pb-4">
                <h2 className="font-display text-2xl font-semibold text-ivory">01 · Passenger Details</h2>
                <span className="text-xs text-ivory-muted">Chauffeur receives name &amp; mobile</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Full name</span>
                  <input id="passenger-name" type="text" value="Alexander Vance" className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory focus:ring-0 transition-colors" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Mobile phone</span>
                  <input id="passenger-phone" type="tel" value="+1 (202) 555-0184" className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm tabular-nums text-ivory focus:ring-0 transition-colors" />
                </label>
                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Email for receipt &amp; tracking link</span>
                  <input id="passenger-email" type="email" value="guest@example.com" className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory focus:ring-0 transition-colors" />
                </label>
              </div>
            </section>

            {/* Flight & Greeting Details */}
            <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-obsidian-border pb-4 gap-3">
                <h2 className="font-display text-2xl font-semibold text-ivory">02 · Flight &amp; Greeting Instructions</h2>
                <span id="flight-status-pill" className="inline-flex items-center gap-2 text-xs text-emerald-status font-semibold uppercase shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-status animate-pulse-dot"></span>
                  <span>Flight Tracking Active</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Airline &amp; Flight / Tail #</span>
                  <div className="flex gap-2">
                    <input id="flight-input" type="text" value="UA 842 (LHR → BNA)" className="w-full bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm tabular-nums text-ivory focus:ring-0 transition-colors" />
                    <button type="button" id="verify-flight-btn" className="px-3.5 py-2 rounded-xl bg-obsidian-card border border-obsidian-border hover:border-champagne text-xs font-semibold text-champagne shrink-0 transition-colors">Verify</button>
                  </div>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Greeting Sign Name</span>
                  <input id="greeting-input" type="text" value="Mr. Alexander Vance" className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory focus:ring-0 transition-colors" />
                </label>
                <div className="sm:col-span-2 bg-obsidian border border-obsidian-border rounded-xl px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-champagne text-lg" aria-hidden="true">tablet_mac</span>
                    <span className="text-xs text-ivory-muted uppercase tracking-wider">Live Chauffeur Tablet Sign:</span>
                  </div>
                  <span id="live-sign-preview" className="font-display text-lg font-semibold text-champagne italic">Mr. Alexander Vance</span>
                </div>
                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Chauffeur Notes (Optional)</span>
                  <input type="text" value="Quiet cabin preferred, chilled sparkling water." className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory focus:ring-0 transition-colors" />
                </label>
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between border-b border-obsidian-border pb-4 gap-2">
                <h2 className="font-display text-2xl font-semibold text-ivory">03 · Payment</h2>
                <span className="text-xs text-ivory-muted">256-bit encrypted · Free cancellation up to 24h</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Card number</span>
                    <span id="card-brand-badge" className="text-xs font-bold uppercase tracking-wider text-champagne">VISA ···· 4829</span>
                  </div>
                  <input id="card-number-input" type="text" value="4242 4242 4242 4829" maxLength="19" className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm tabular-nums text-ivory focus:ring-0 transition-colors" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Expiry</span>
                  <input type="text" value="09 / 28" className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm tabular-nums text-ivory focus:ring-0 transition-colors" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Security code</span>
                  <input type="password" value="842" maxLength="4" className="bg-obsidian-card border border-obsidian-border focus:border-champagne rounded-xl px-4 py-3 text-sm tabular-nums text-ivory focus:ring-0 transition-colors" />
                </label>
              </div>

              <button type="button" id="place-booking-btn" className="w-full btn-shimmer text-obsidian font-bold text-sm py-4 px-6 rounded-xl flex items-center justify-center gap-2 mt-2 cursor-pointer">
                <span id="place-booking-label">Confirm Reservation · <span data-rate="sedan.base">$&mdash;</span></span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">lock</span>
              </button>

              <div id="booking-success-box" hidden={true} className="bg-obsidian border border-emerald-status rounded-xl p-4 flex items-center justify-between gap-4 animate-slide-in">
                <div>
                  <p id="success-code-title" className="text-sm font-semibold text-emerald-status">Reservation Confirmed · #AUR-4821</p>
                  <p id="success-subtext" className="text-xs text-ivory-muted mt-0.5">Your chauffeur is assigned. A live tracking link is sent to your email.</p>
                </div>
                <Link href="/contact" className="bg-emerald-status text-obsidian text-xs font-bold px-4 py-2 rounded-lg shrink-0 hover:opacity-90 transition-opacity">
                  Track Ride →
                </Link>
              </div>
            </section>
          </div>

          {/* Right 5 Columns: Sticky Order & Vehicle Summary */}
          <aside className="lg:col-span-5 bg-pearl text-charcoal border border-pearl-border rounded-2xl overflow-hidden lg:sticky lg:top-28">
            <img id="summary-vehicle-img" src="https://lh3.googleusercontent.com/aida/ALJJyrCFY8jC33lHl4Wqg0CuQFGiVQ8TZ23M1i8Sdhm5bP9fTncd_moygaKSIYVLi-q53uWsqX5WkfiK0md1kZC_vx1EKT8glhoO7zo3vjoNz4GYDhkdFH9577VSQ-eMI3F4Jo5hnrXBVcB5sPQepEOnL2v6JoyHatcV8ryLC-RgWb-hROa39tzDp_Gto1TvMwvYC9rta5vaL87YZZrvtDycr6e-R_oNOCTLWLKVcbkkz0pSxTN2JrlncL3E1GvoIA" alt="Mercedes-Benz S-Class First Class Sedan" className="w-full aspect-[16/9] object-cover transition-opacity duration-300" />
            <div className="p-6 lg:p-8 flex flex-col gap-5">
              {/* Interactive Vehicle Switcher */}
              <div className="grid grid-cols-3 gap-2">
                <button type="button" data-veh="sedan" className="veh-switch-btn bg-obsidian text-champagne text-xs font-bold py-2 px-2 rounded-lg transition-colors">Sedan · <span data-rate="sedan.base">$&mdash;</span></button>
                <button type="button" data-veh="suv" className="veh-switch-btn bg-pearl-card border border-pearl-border text-charcoal-muted hover:text-charcoal text-xs font-bold py-2 px-2 rounded-lg transition-colors">SUV · <span data-rate="sedan.base">$&mdash;</span></button>
                <button type="button" data-veh="sprinter" className="veh-switch-btn bg-pearl-card border border-pearl-border text-charcoal-muted hover:text-charcoal text-xs font-bold py-2 px-2 rounded-lg transition-colors">Sprinter · <span data-rate="sedan.base">$&mdash;</span></button>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Selected Vehicle</span>
                  <h2 id="summary-vehicle-name" className="font-display text-2xl font-semibold text-charcoal mt-0.5">First Class Sedan</h2>
                  <p id="summary-vehicle-spec" className="text-xs text-charcoal-muted">Mercedes-Benz S580 · Up to 3 PAX · 3 Bags</p>
                </div>
                <span className="bg-obsidian text-champagne text-xs font-bold px-3 py-1 rounded-full shrink-0">ALL-INCLUSIVE</span>
              </div>

              <div className="bg-pearl-card border border-pearl-border rounded-xl p-4 flex flex-col gap-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-charcoal-muted">Pickup</span>
                  <span className="font-semibold text-charcoal">Washington Dulles (BNA)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-charcoal-muted">Destination</span>
                  <span className="font-semibold text-charcoal">The Hay-Adams, DC</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-charcoal-muted">Schedule</span>
                  <span className="font-semibold text-charcoal tabular-nums">Dec 18, 2026 · 14:30</span>
                </div>
              </div>

              {/* Interactive Add-ons */}
              <div className="flex flex-col gap-2 text-xs">
                <label className="flex items-center justify-between bg-pearl-card border border-pearl-border rounded-lg px-3 py-2 cursor-pointer">
                  <span className="flex items-center gap-2 font-medium text-charcoal">
                    <input id="addon-meet" type="checkbox" checked={true} className="rounded border-pearl-border text-obsidian focus:ring-0" />
                    <span>Inside Terminal Meet &amp; Greet</span>
                  </span>
                  <span className="font-bold tabular-nums text-charcoal">+<span data-rate="sedan.base">$&mdash;</span></span>
                </label>
                <label className="flex items-center justify-between bg-pearl-card border border-pearl-border rounded-lg px-3 py-2 cursor-pointer">
                  <span className="flex items-center gap-2 font-medium text-charcoal">
                    <input id="addon-child" type="checkbox" className="rounded border-pearl-border text-obsidian focus:ring-0" />
                    <span>Executive Child Safety Seat</span>
                  </span>
                  <span className="font-bold tabular-nums text-charcoal">+<span data-rate="sedan.base">$&mdash;</span></span>
                </label>
              </div>

              <div className="flex flex-col gap-2.5 text-sm border-t border-pearl-border pt-4">
                <div className="flex justify-between text-charcoal-muted">
                  <span>Base &amp; Corridor (28 mi)</span>
                  <span id="summary-base-rate" className="tabular-nums font-medium text-charcoal"><span data-rate="sedan.base">$&mdash;</span></span>
                </div>
                <div id="summary-meet-row" className="flex justify-between text-charcoal-muted">
                  <span>Inside Meet &amp; Greet</span>
                  <span className="tabular-nums font-medium text-charcoal"><span data-rate="sedan.base">$&mdash;</span></span>
                </div>
                <div id="summary-child-row" hidden={true} className="flex justify-between text-charcoal-muted">
                  <span>Executive Child Safety Seat</span>
                  <span className="tabular-nums font-medium text-charcoal"><span data-rate="sedan.base">$&mdash;</span></span>
                </div>
                <div className="flex justify-between text-charcoal-muted">
                  <span>Tolls, Airport Fees &amp; Gratuity</span>
                  <span className="font-semibold text-charcoal">Included</span>
                </div>
                <div className="flex justify-between items-baseline border-t border-pearl-border pt-3 mt-1">
                  <span className="font-bold text-charcoal">Total Confirmed</span>
                  <span id="summary-total-price" className="font-display text-3xl font-semibold text-charcoal tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </>
  );
}
