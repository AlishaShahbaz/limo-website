import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

/* ============================================================================
   TERMS AND CANCELLATION POLICY

   The authorization step asks the visitor to agree to this page, so it has
   to exist and it has to say something real. Everything a customer could
   argue about later is a number, and every number lives in POLICY below, so
   there is one place to change them and no figure is buried in a sentence.

   TAMOOR: CHECK THESE FIGURES AGAINST WHAT YOUR OPERATORS WILL ACTUALLY
   HONOUR BEFORE LAUNCH. They are the common US ground-transport terms and
   they sit close to what competitors publish - Prestige Ride publishes 25
   minutes of complimentary wait and 60 minutes at airports - but a term you
   have not agreed with the operator is a term you cannot enforce.
   ========================================================================= */

const POLICY = {
  waitCurb: 15,            // free minutes at a kerbside or address pickup
  waitAirport: 60,         // free minutes at an airport, from landing
  waitFeeFrom: 'the hourly rate for that vehicle, billed in 15-minute blocks',
  cancelCar: 24,           // hours' notice, sedan / SUV / Sprinter
  cancelLimo: 7,           // days' notice, stretch limousine
  cancelCoach: 14,         // days' notice, mini and motor coach
  gratuity: 20,            // percent, already inside every quoted total
  airportFee: 20,          // dollars
};

export const metadata = {
  title: 'Terms and Cancellation Policy | Waiting Time and Refunds',
  description:
    'Booking terms in plain English: what the price includes, how much waiting time is free, how far ahead to cancel without a charge, and what a no-show costs you.',
  alternates: { canonical: '/terms' },
};

const trail = [{ name: 'Home', href: '/' }, { name: 'Terms' }];

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 flex flex-col gap-3">
      <h2 className="font-display text-2xl font-semibold text-charcoal">{title}</h2>
      {children}
    </section>
  );
}

const P = ({ children }) => (
  <p className="text-base text-charcoal-muted leading-relaxed">{children}</p>
);

export default function TermsPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
      <Breadcrumb trail={trail} />

      <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Terms</span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              Terms and Cancellation Policy
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              The whole of it, in plain English, on one page. If anything here is unclear, ask before
              you book rather than after &mdash; email{' '}
              <a href={`mailto:${site.email}`} className="text-champagne">{site.email}</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-12">

            <Section id="price" title="What the price includes">
              <P>
                The total you are quoted is the total you pay. It already contains the{' '}
                {POLICY.gratuity}% chauffeur gratuity, the airport fee where one end of the trip is an
                airport, and any add-ons you selected. Nothing is added at checkout, and there is no
                separate card-processing line.
              </P>
              <P>
                It does not include anything agreed after the trip starts: extra stops, waiting beyond
                the free allowance below, tolls on a route you ask for that was not quoted, or parking
                you direct the chauffeur into. Each of those is confirmed with you, as an amount,
                before it is charged.
              </P>
            </Section>

            <Section id="waiting" title="Waiting time">
              <P>
                Address pickups include {POLICY.waitCurb} minutes free. Airport pickups include{' '}
                {POLICY.waitAirport} minutes free, counted from the moment the aircraft lands rather
                than from the time you booked &mdash; we track the flight, so a delayed arrival does
                not cost you the car.
              </P>
              <P>
                Beyond that, waiting is billed at {POLICY.waitFeeFrom}.
              </P>
            </Section>

            <Section id="cancellation" title="Cancellation and refunds">
              <P>
                Cancel with at least the notice below and there is no charge; you are refunded in full
                to the card you paid with, usually within five working days.
              </P>
              <ul className="flex flex-col gap-2.5 text-base text-charcoal-muted">
                <li className="flex gap-3">
                  <span className="text-champagne-ink shrink-0" aria-hidden="true">&bull;</span>
                  <span><strong className="text-charcoal">Sedan, SUV and Sprinter:</strong> {POLICY.cancelCar} hours before pickup.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-champagne-ink shrink-0" aria-hidden="true">&bull;</span>
                  <span><strong className="text-charcoal">Stretch limousine:</strong> {POLICY.cancelLimo} days before pickup.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-champagne-ink shrink-0" aria-hidden="true">&bull;</span>
                  <span><strong className="text-charcoal">Mini coach and motor coach:</strong> {POLICY.cancelCoach} days before pickup.</span>
                </li>
              </ul>
              <P>
                Inside those windows the booking is charged in full, because the vehicle and the
                chauffeur have been held for you and cannot be resold at that notice. The longer
                windows on limousines and coaches are not arbitrary: those vehicles are booked out for
                a whole day at a time.
              </P>
            </Section>

            <Section id="no-show" title="No-shows">
              <P>
                If nobody appears and we cannot reach you on the number you gave, after the free
                waiting time above the chauffeur is released and the booking is charged in full.
                Your chauffeur&rsquo;s direct number is on your booking confirmation: message them
                as soon as you know you are running late. A chauffeur who knows you are ten minutes
                away will wait, and a booking we can rescue is cheaper for everyone than one we
                cannot.
              </P>
            </Section>

            <Section id="vehicle" title="The vehicle you get">
              <P>
                You book a class, not a registration plate. The cars come from licensed local
                operators and the fleet differs between cities, so we guarantee the class &mdash; the
                seats, the luggage capacity and the standard &mdash; rather than a particular make. If
                you need a specific vehicle, ask before booking and we will tell you honestly whether
                it is available on that date.
              </P>
              <P>
                If the class you booked becomes unavailable we supply the next class up at no extra
                cost, or cancel and refund you in full. We will not quietly send something smaller.
              </P>
            </Section>

            <Section id="conduct" title="Conduct and damage">
              <P>
                Passengers are responsible for damage caused to the vehicle during the hire, including
                cleaning beyond normal use. Smoking is not permitted in any vehicle. A chauffeur may
                end a trip where behaviour is unsafe or unlawful, and in that case the booking is
                charged in full.
              </P>
            </Section>

            <Section id="liability" title="Delays outside our control">
              <P>
                We plan around traffic and we track flights, and the great majority of trips run to
                time. We are not liable for losses caused by events nobody can control &mdash; weather,
                road closures, accidents, civil disruption. If a trip cannot run for a reason of that
                kind, you are refunded in full.
              </P>
            </Section>

            <Section id="data" title="Your details">
              <P>
                We collect what the trip needs: name, contact details, addresses, flight number where
                relevant. Card payments are handled by our payment provider; full card numbers never
                reach this website or its server.
              </P>
            </Section>

            <div className="border-t border-pearl-border pt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">
                Get a flat rate
              </Link>
              <Link href="/contact" className="border border-pearl-border hover:border-champagne text-charcoal font-semibold text-sm px-6 py-3 rounded-lg transition-colors">
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
