import Link from 'next/link';
import QuoteForm from '@/components/QuoteForm';
import Img from '@/components/Img';
import Rate from '@/components/Rate';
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
            <Img alt={'Stretch limousine at a wedding venue entrance'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border animate-float-slow" ratio="" />
            <Img alt={'Executive Sprinter interior'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border" ratio="" />
          </div>
        </div>
      </section>

      {/* Section 2: Group & Event Fleet Packages (Pearl Section) */}

      {/* Duty of care */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="font-display text-3xl lg:text-4xl font-semibold">
                The ground leg is where travel policy usually has a hole
              </h2>
              <p className="text-base text-charcoal-muted leading-relaxed">
                Most companies have this covered for flights and hotels. Preferred
                airlines, approved hotel programmes, a traveller tracking tool. Then the
                traveller lands and books whatever is on their phone, and the part of
                the journey with the highest chance of something going wrong is the part
                with no policy attached to it.
              </p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                Duty of care is the obligation an employer carries to take reasonable
                steps to protect staff travelling on its instruction. It is not a
                document you sign once. It is whether, at any given moment, you could
                answer four plain questions about a traveller who is currently in a
                vehicle.
              </p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                ISO 31030, the travel risk management standard published in 2021, sets
                out how organisations are expected to assess and mitigate travel risk.
                Ground transport sits inside its scope, and it is the leg most often
                assumed rather than managed.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-5">
                <h3 className="font-display text-xl font-semibold">
                  The four questions
                </h3>
                <ol className="flex flex-col gap-4">
                  {[
                    ['Who is driving?', 'Not "a driver" — a named chauffeur, known before the journey, who the traveller can verify at the kerb.'],
                    ['What are they driving?', 'A specific vehicle on a commercial registration, not whatever the driver owns.'],
                    ['How is it insured?', 'Commercial cover on both driver and vehicle. Personal motor policies generally exclude carrying passengers for hire.'],
                    ['Who do you call?', 'A dispatcher who can reach the chauffeur, not an in-app report form that answers tomorrow.'],
                  ].map(([q, a], i) => (
                    <li key={q} className="flex gap-3.5">
                      <span className="font-display text-sm text-champagne tabular-nums shrink-0 pt-0.5">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-charcoal">{q}</p>
                        <p className="text-sm text-charcoal-muted leading-relaxed mt-0.5">{a}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-4 mb-10">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              The insurance gap is the part people miss
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">
              Rideshare cover is not one policy. It is tiered, and which tier applies
              depends on what the driver&rsquo;s app was doing at the moment of the
              incident &mdash; offline, waiting for a request, en route to a pickup, or
              carrying a passenger. The limits differ between those states.
            </p>
            <p className="text-base text-ivory-muted leading-relaxed">
              A chauffeur operating commercially carries commercial cover on the vehicle
              and the driver for the whole shift, with no state machine behind it. That
              difference rarely matters. When it matters, it matters enormously, and it
              is the kind of thing a risk team would rather know before an incident than
              after one.
            </p>
            <p className="text-base text-ivory-muted leading-relaxed">
              Ask any operator for their certificate of insurance. A real one hands it
              over without a conversation about it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                h: 'Consolidated billing',
                p: 'One invoice a month against a cost centre, rather than a traveller expensing individual rides and finance reconciling screenshots.',
              },
              {
                h: 'A booking record that survives',
                p: 'Who travelled, when, between which two points, in which vehicle, with which chauffeur. That record is what a duty-of-care audit actually asks for.',
              },
              {
                h: 'A standard that holds across cities',
                p: 'The same booking process and the same vehicle classes in every city we cover, so a traveller in Charlotte gets what a traveller in Philadelphia gets.',
              },
            ].map((c) => (
              <div
                key={c.h}
                className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 flex flex-col gap-2.5"
              >
                <h3 className="font-display text-lg font-semibold text-ivory leading-snug">
                  {c.h}
                </h3>
                <p className="text-sm text-ivory-muted leading-relaxed">{c.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy framework */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-4 mb-9">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold">
              A policy that doesn&rsquo;t mean chauffeuring everybody
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Putting every employee in a chauffeured car is expensive and nobody
              suggests it. The useful version is a tiered policy, so the decision is
              made once in writing rather than by each traveller at the kerb. Most
              programmes that work look roughly like this.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tier: 'Chauffeured by default',
                items: [
                  'Executives and board members',
                  'Clients and guests you are hosting',
                  'Airport runs before 7am or after 10pm',
                  'Multi-stop days',
                  'Group movements',
                ],
              },
              {
                tier: "Traveller's choice",
                items: [
                  'Daytime airport runs for individual staff',
                  'Routine intercity trips',
                  'Anything where the traveller knows the city well',
                ],
              },
              {
                tier: 'Rideshare is fine',
                items: [
                  'Short daytime trips within a city',
                  'Individual employees, no client present',
                  'Low-value, low-exposure journeys',
                ],
              },
            ].map((t) => (
              <div
                key={t.tier}
                className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-4"
              >
                <h3 className="font-display text-lg font-semibold">{t.tier}</h3>
                <ul className="flex flex-col gap-2 text-sm text-charcoal-muted">
                  {t.items.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <span className="text-champagne shrink-0">&bull;</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-sm text-charcoal-muted leading-relaxed mt-8 max-w-3xl">
            The third column is the one that makes the policy credible. A rule that says
            &ldquo;always use a chauffeur&rdquo; gets ignored the first time somebody
            needs to go six blocks. A rule that says where the line is gets followed.
          </p>
        </div>
      </section>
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
            <article data-pkg="sprinter" className="fleet-pkg-card cursor-pointer bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">08–14 Guests</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Executive Sprinter</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Room for eight to fourteen people and their luggage in one vehicle, so a group arrives together rather than in three cars.
                </p>
              </div>
              <span className="text-xs font-bold text-charcoal tabular-nums pt-3 border-t border-pearl-border">From <Rate vehicle="sprinter" field="perHour" /> / hr · 3 hr min</span>
            </article>

            <article data-pkg="stretch" className="fleet-pkg-card cursor-pointer bg-obsidian text-ivory border-2 border-champagne rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-champagne">09–16 Guests</span>
                <h3 className="font-display text-2xl font-semibold text-ivory mt-1">Stretch Limousine</h3>
                <p className="text-sm text-ivory-muted mt-2 leading-relaxed">
                  The formal option for weddings and milestone events, where the car is part of the occasion.
                </p>
              </div>
              <span className="text-xs font-bold text-champagne tabular-nums pt-3 border-t border-obsidian-border">From <Rate vehicle="limo" field="perHour" /> / hr · Wedding Packages</span>
            </article>

            <article data-pkg="coach" className="fleet-pkg-card cursor-pointer bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">28–55 Guests</span>
                <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Mini Coaches &amp; Motor Coaches</h3>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Full-size luxury mini coaches and motor coaches for conferences, galas, and hotel-to-venue shuttles.
                </p>
              </div>
              <span className="text-xs font-bold text-charcoal tabular-nums pt-3 border-t border-pearl-border">Custom quote</span>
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

          <QuoteForm className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8 flex flex-col gap-4">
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
                <span id="manifest-estimate" className="font-display text-2xl font-semibold text-champagne tabular-nums"><Rate vehicle="sedan" field="base" /></span>
              </div>
            </div>

            <button type="button" id="event-submit-btn" className="w-full bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm py-3.5 px-6 rounded-xl transition-colors mt-2 cursor-pointer">
              Submit Event Manifest Request
            </button>
            <p id="event-sent-msg" hidden={true} className="text-xs text-emerald-status text-center font-medium animate-slide-in">
              Manifest #EVT-7410 received! Our Events Desk will send a tailored vehicle schedule within 2 hours.
            </p>
          </QuoteForm>
        </div>
      </section>
    </>
  );
}
