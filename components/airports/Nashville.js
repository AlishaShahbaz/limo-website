import Link from 'next/link';
import HeroBackdrop from '@/components/HeroBackdrop';
import Breadcrumb from '@/components/Breadcrumb';
import { faqs } from '@/components/airports/nashville.faqs';

const ROUTES = [
  { to: 'Downtown and Lower Broadway', mi: '8', normal: '15–20 min', peak: '30–45 min' },
  { to: 'The Gulch and SoBro hotels', mi: '8–9', normal: '15–20 min', peak: '30–45 min' },
  { to: 'Music Row and Midtown', mi: '9–10', normal: '18–25 min', peak: '30–45 min' },
  { to: 'Gaylord Opryland and Opry Mills', mi: '5–9', normal: '10–15 min', peak: '20–30 min' },
  { to: 'Green Hills', mi: '11–12', normal: '20–25 min', peak: '30–40 min' },
  { to: 'Brentwood', mi: '15–19', normal: '22–30 min', peak: '35–50 min' },
  { to: 'Franklin and Cool Springs', mi: '22–25', normal: '30–35 min', peak: '40–60 min' },
];

export default function NashvilleAirport({ trail }) {
  return (
    <>
      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-obsidian py-20 lg:py-24 border-b border-obsidian-border">
        <HeroBackdrop kind="airport" slug="bna" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">
              Nashville International &middot; BNA
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              BNA airport car service
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              Chauffeured sedans, SUVs and vans to and from Nashville International,
              with the rate agreed before you book. This page covers the part most
              airport pages leave out: exactly where the car waits, how long the
              drive actually takes at different times of day, and what the ongoing
              construction has changed.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Get a flat rate
              </Link>
              <Link
                href="/tennessee/nashville"
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                All Nashville service &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pickup point */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="font-display text-3xl lg:text-4xl font-semibold">
                Where does a car service pick up at Nashville airport?
              </h2>
              <p className="text-base text-charcoal-muted leading-relaxed">
                In the <strong className="text-charcoal">South Wing Pick-Up Area of the
                Ground Transportation Center</strong>, which sits on Level 1 of Terminal
                Garage 2. It is not at the terminal kerb, and that catches people out,
                because the kerb is where the car drops you off when you are flying out.
              </p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                Coming off a flight, baggage claim is on Level 2. Collect your bags, go
                down to Level 1, leave the Main Terminal and turn right. A covered
                sidewalk runs from there to Terminal Garage 2, signed{' '}
                <strong className="text-charcoal">LIMO &ndash; TAXI</strong>. It is a
                two-minute walk and you stay under cover the whole way, which matters in
                a Tennessee summer downpour.
              </p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                Because the walk is in a different building from the bags, meet-and-greet
                is worth more at BNA than at an airport where the car waits at the kerb.
                The chauffeur parks, meets you at the carousel and carries the luggage
                across. Ask for it when you book so the parking time is in the quote.
              </p>
            </div>

            <aside className="lg:col-span-5">
              <div className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-5">
                <h3 className="font-display text-xl font-semibold">
                  Everything leaves from the same building
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  Some airports give each kind of ride its own numbered kerb. BNA does
                  not. These all use the Ground Transportation Center on Level 1 of
                  Terminal Garage 2:
                </p>
                <ul className="flex flex-col gap-2.5 text-sm text-charcoal-muted">
                  {[
                    'Limousines and pre-arranged cars — South Wing',
                    'Taxis — South Wing',
                    'Uber and Lyft',
                    'Hotel shuttles',
                    'Off-airport shuttles and buses',
                  ].map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <span className="text-champagne-ink shrink-0" aria-hidden="true">&bull;</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-charcoal-muted leading-relaxed border-t border-pearl-border pt-4">
                  Rental cars are the exception: the counters are on Level 1 of the Main
                  Terminal but the cars are at the Consolidated Rental Car Facility beside
                  Terminal Garage 1, across Terminal Drive.
                </p>
                <p className="text-xs text-charcoal-muted">
                  Source:{' '}
                  <a
                    href="https://flynashville.com/parking-transportation/ground-transportation/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-charcoal"
                  >
                    BNA ground transportation
                  </a>
                  , checked 23 December 2026.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Construction */}
      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
                The airport is a building site, and it affects your pickup
              </h2>
              <p className="text-base text-ivory-muted leading-relaxed">
                BNA is partway through New Horizon, a $3 billion expansion that began
                design in 2022 and which the airport expects to complete in 2029. With
                the earlier BNA Vision programme before it, that is $4.5 billion of work
                since 2017.
              </p>
              <p className="text-base text-ivory-muted leading-relaxed">
                Two parts of it change things on the ground today. Concourse A is closed
                and being rebuilt as a 16-gate concourse, with two more baggage claim
                units, 24 ticket counters and two 120-foot walkways &mdash; 374,000
                square feet added in total. And Lot A closed in July 2026 so a new
                parking garage and rental car facility can go up on it.
              </p>
              <p className="text-base text-ivory-muted leading-relaxed">
                The practical effect is that roadways, signage and walking routes change
                in phases. A map printed last year may not match what you see. It is the
                reason we confirm the meeting point on the day rather than sending a
                stock instruction, and the reason a printed name board at the carousel is
                more reliable here than &ldquo;meet me outside door 4&rdquo;.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl divide-y divide-obsidian-border">
                {[
                  { l: 'Programme', v: 'New Horizon, $3 billion' },
                  { l: 'Expected completion', v: '2029' },
                  { l: 'Concourse A', v: 'Closed, rebuilding to 16 gates' },
                  { l: 'Lot A', v: 'Closed since July 2026' },
                  { l: 'Baggage claim', v: 'Level 2' },
                  { l: 'Ground transportation', v: 'Level 1, Terminal Garage 2' },
                ].map((f) => (
                  <div key={f.l} className="px-6 py-4">
                    <div className="text-[11px] uppercase tracking-widest text-ivory-muted">
                      {f.l}
                    </div>
                    <div className="font-display text-lg text-ivory mt-0.5 leading-snug">
                      {f.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Drive times */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-8 flex flex-col gap-4">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold">
              How long does the drive actually take?
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              BNA sits about 8 miles east of downtown, just off I-40 at Exit 216. That
              is close by big-airport standards, and it is why the gap between a quiet
              run and a rush-hour one matters more here than the mileage does.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Two honest notes on the numbers below. They are to the middle of each
              area, not to a specific address, so your own trip can sit either side of
              them &mdash; Brentwood stretches far enough that two addresses in it can
              be ten minutes apart. And they are typical times, not a promise: a wreck
              on I-40 rewrites all of them.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-pearl-border">
                  <th className="py-3 pr-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                    From BNA to
                  </th>
                  <th className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted tabular-nums">
                    Miles
                  </th>
                  <th className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                    Off-peak
                  </th>
                  <th className="py-3 pl-4 text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                    Weekday peak
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pearl-border">
                {ROUTES.map((r) => (
                  <tr key={r.to}>
                    <td className="py-3.5 pr-4 text-sm text-charcoal">{r.to}</td>
                    <td className="py-3.5 px-4 text-sm text-charcoal-muted tabular-nums">
                      {r.mi}
                    </td>
                    <td className="py-3.5 px-4 text-sm text-charcoal-muted tabular-nums">
                      {r.normal}
                    </td>
                    <td className="py-3.5 pl-4 text-sm text-charcoal-muted tabular-nums">
                      {r.peak}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-charcoal-muted leading-relaxed mt-6 max-w-3xl">
            Peak is roughly 7&ndash;9am and 4&ndash;7pm on weekdays, when I-40 backs up
            in both commuter directions. Ranges are given because published figures for
            these routes vary widely depending on which point in the area is measured;
            we would rather show the spread than a single number that is wrong half the
            time.
          </p>
        </div>
      </section>

      {/* Departures */}
      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-4 mb-9">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
              When should the car collect you for a flight out?
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed">
              Arrivals and departures run on different clocks. An arrival is dispatched
              against your flight, so it looks after itself. A departure is your
              decision, and the drive is the smallest part of it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                h: 'A normal weekday, from downtown',
                p: 'Three hours before a domestic departure. Twenty minutes of driving and the rest at the airport, which is the right balance while Concourse A is out and the checkpoint carries more of the load.',
              },
              {
                h: 'During a convention week',
                p: 'Three and a half hours. When Music City Center is full the downtown hotels empty towards the airport in the same window, and the kerb and the checkpoint both feel it.',
              },
              {
                h: 'From Franklin or Brentwood',
                p: 'Add the extra drive and then some. Thirty minutes off-peak becomes an hour at 7am on I-65 north, so four hours before a morning departure is not over-cautious.',
              },
              {
                h: 'An international departure',
                p: 'Four hours. BNA has fewer international departures than its size suggests, and they cluster, so the checkpoint and the gate area are busier than a domestic morning.',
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

          <p className="text-sm text-ivory-muted leading-relaxed mt-8 max-w-3xl">
            The weeks worth planning around are on the{' '}
            <Link
              href="/tennessee/nashville"
              className="text-champagne hover:underline"
            >
              Nashville page
            </Link>
            , which lists the Music City Center calendar with expected attendance, so
            you can see which dates will be busy before you book.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold mb-8">
            Nashville airport car service FAQ
          </h2>
          <dl className="flex flex-col divide-y divide-pearl-border border-t border-pearl-border">
            {faqs.map((f) => (
              <div key={f.q} className="py-6 flex flex-col gap-2">
                <dt className="font-display text-xl font-semibold">{f.q}</dt>
                <dd className="text-base text-charcoal-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
