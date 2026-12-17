import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, serviceSchema } from '@/lib/schema';

export const metadata = {
  title: 'Corporate Car Service | Executive Ground Transport',
  description: 'Executive car service for client meetings, roadshows and airport runs. Vetted chauffeurs, central billing, duty-of-care reporting and 24/7 global dispatch.',
  alternates: { canonical: '/services/corporate-car-service' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Corporate car service' },
];

export default function ServicesCorporateCarServicePage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), serviceSchema({ name: 'Corporate Car Service', description: 'Executive car service for client meetings, roadshows and airport runs. Vetted chauffeurs, central billing, duty-of-care reporting and 24/7 global dispatch.', url: '/services/corporate-car-service' }))} />
<Breadcrumb trail={trail} />

      {/* Section 1: Corporate & Diplomatic Roadshows */}
      <section id="corporate" className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">Corporate &amp; Diplomatic</span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              Roadshows, Delegations &amp; Bespoke Weddings
            </h1>
            <p className="text-sm lg:text-base text-ivory-muted leading-relaxed">
              Dedicated multi-vehicle coordination with an on-site dispatch lead, consolidated corporate billing, and strict confidentiality for executives and milestone celebrations.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-4">
                <p className="font-display text-2xl font-semibold text-champagne tabular-nums">55+</p>
                <p className="text-xs text-ivory-muted mt-1">Motor Coach Capacity</p>
              </div>
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-4">
                <p className="font-display text-2xl font-semibold text-ivory tabular-nums">24/7</p>
                <p className="text-xs text-ivory-muted mt-1">Dedicated Event Lead</p>
              </div>
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-4">
                <p className="font-display text-2xl font-semibold text-ivory">NDA</p>
                <p className="text-xs text-ivory-muted mt-1">Diplomatic Discretion</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrADEjQQuY2RbcbL-XK7auHEOkT4FwbExsFIYP2RtW1bQEbgKnAggcH7o_UTBNV3_FF5Pj-8I3MiLZQzWHScqU-P6STKsG8zQPshp0o0j33r_3b0bJyyLuRrETHLflMHJO_qHfyeRBW7xkPmelkKwByBbNTx11exiFh2tekytbmqC-Wx0BRXJc1Rydm2zSKXS9gWAKD9_Tu60hMUplMvalhBjSm6cyHe8fgTm7CQxU1XnPCCGOMG9681lF01fB3Jqg" alt="Stretch limousine at stone estate wedding entrance" className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border animate-float-slow" />
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrCHKu5aDEHjhbvo3qYzJxOtjjgfPhIsV11-L59gbE2v9tiBUMMPkC3nOHRzL8JlpYWpgDDObv_eo6m5ny66_6HFydZxwZskAGS9htglLIFJh5Cr33zK5ZiQA7FIllx3fwA1GFrtn5uOaNafoCJ7-uZhqsYa1Ed9GbbkxfTwjL3Nfo21jmmM2_mXgDb1fdV1I_hOBmAuyi824ZUlYJjJ4gVE5uNnvSCfXE0yJdg0X9ENX87pOWbWKC1w2skSIuw8" alt="Executive Sprinter leather interior" className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border" />
          </div>
        </div>
      </section>

      {/* Section 2: Group & Event Fleet Packages (Pearl Section) */}
      <section className="bg-pearl text-charcoal py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Group &amp; Occasion Fleet</span>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mt-1">
                Synchronized vehicles for any guest count
              </h2>
            </div>
            <span className="text-xs font-semibold text-charcoal-muted">Click a vehicle tier to pre-fill manifest</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article data-pkg="sprinter" data-rate="185" className="fleet-pkg-card cursor-pointer bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">08–14 Guests</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Executive Sprinter</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Stand-up cabin, leather captain chairs, conference tables, and Wi-Fi for roadshows and bridal parties.
                </p>
              </div>
              <span className="text-xs font-bold text-charcoal tabular-nums pt-3 border-t border-pearl-border">From <span data-rate="sedan.base">$&mdash;</span> / hr · 3 hr min</span>
            </article>

            <article data-pkg="stretch" data-rate="220" className="fleet-pkg-card cursor-pointer bg-obsidian text-ivory border-2 border-champagne rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">09–16 Guests</span>
                <h3 className="font-display text-2xl font-semibold text-ivory mt-1">Stretch Limousine</h3>
                <p className="text-sm text-ivory-muted mt-2 leading-relaxed">
                  Classic Lincoln and Cadillac Escalade stretch coaches with formal red-carpet chauffeur service.
                </p>
              </div>
              <span className="text-xs font-bold text-champagne tabular-nums pt-3 border-t border-obsidian-border">From <span data-rate="sedan.base">$&mdash;</span> / hr · Wedding Packages</span>
            </article>

            <article data-pkg="coach" data-rate="295" className="fleet-pkg-card cursor-pointer bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">28–55 Guests</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Grech &amp; Prevost Coaches</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Full-size luxury mini coaches and motor coaches for conferences, galas, and hotel-to-venue shuttles.
                </p>
              </div>
              <span className="text-xs font-bold text-charcoal tabular-nums pt-3 border-t border-pearl-border">From <span data-rate="sedan.base">$&mdash;</span> / hr · Custom Quote</span>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Multi-Vehicle Event Inquiry Form */}
      <section id="event-inquiry" className="bg-obsidian py-16 lg:py-20 border-t border-obsidian-border">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-champagne">
              <span className="w-2 h-2 rounded-full bg-emerald-status animate-pulse-dot"></span>
              <span>Event Coordinator Desk</span>
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mt-1">Request a Multi-Vehicle Manifest</h2>
          </div>

          <form className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8 flex flex-col gap-4" onsubmit="return false;">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Occasion / Event Type</span>
                <select id="event-type" className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory focus:border-champagne focus:ring-0">
                  <option>Corporate Roadshow</option>
                  <option>Wedding &amp; Bridal Party</option>
                  <option>Diplomatic Delegation</option>
                  <option>Gala / Concert Group</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Estimated Guest Count</span>
                <input id="event-guests" type="number" min="1" max="300" value="24" className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm tabular-nums text-ivory focus:border-champagne focus:ring-0" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Hours Required</span>
                <input id="event-hours" type="number" min="3" max="24" value="6" className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm tabular-nums text-ivory focus:border-champagne focus:ring-0" />
              </label>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Event Date &amp; Primary City</span>
              <input id="event-date" type="text" value="May 16, 2027 · Nashville, TN" className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory focus:border-champagne focus:ring-0" />
            </label>

            {/* Live Fleet Allocation Estimator */}
            <div className="bg-obsidian border border-obsidian-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">Live Recommended Allocation</span>
                <p id="manifest-allocation" className="text-sm font-semibold text-ivory mt-0.5">2× Executive Sprinters + 1× Lead SUV</p>
              </div>
              <div className="sm:text-right">
                <span className="text-xs text-ivory-muted block">Est. Manifest Total</span>
                <span id="manifest-estimate" className="font-display text-2xl font-semibold text-champagne tabular-nums"><span data-rate="sedan.base">$&mdash;</span></span>
              </div>
            </div>

            <button type="button" id="event-submit-btn" className="w-full bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm py-3.5 px-6 rounded-xl transition-colors mt-2 cursor-pointer">
              Submit Event Manifest Request
            </button>
            <p id="event-sent-msg" hidden={true} className="text-xs text-emerald-status text-center font-medium animate-slide-in">
              Manifest #EVT-7410 received! Our Events Desk will send a tailored vehicle schedule within 2 hours.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
