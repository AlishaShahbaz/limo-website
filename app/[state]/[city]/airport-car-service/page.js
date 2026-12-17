import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

/* Only cities whose entry sets airport.hasPage get this sub-page. Add a city
   here once its airport page has real, city-specific content. */
export function generateStaticParams() {
  return [{ state: 'pennsylvania', city: 'philadelphia' }];
}

export const metadata = {
  title: 'PHL Airport Car Service | Philadelphia Transfers 24/7',
  description: 'Philadelphia airport car service to and from PHL. Flight tracking, free wait time, zone pickup guidance and flat rates to Center City and the Main Line.',
  alternates: { canonical: '/pennsylvania/philadelphia/airport-car-service' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Philadelphia', href: '/cities' },
  { name: 'PHL Airport Car Service' },
];

/* Mirrors the questions rendered on this page. */
const faqs = [
  { q: 'How far in advance should I book a car service to Philadelphia airport?', a: 'Twenty-four hours is comfortable for a sedan or SUV on a normal weekday. Book several days ahead for a Sunday evening departure, a group needing a van, a child seat, or any trip over the Thanksgiving and December holidays, when the regional fleet is fully committed.' },
  { q: 'What happens if my flight into PHL is delayed?', a: 'Nothing you need to manage. We track the flight number on your booking, so the chauffeur is dispatched against the actual landing time rather than the scheduled one. A delay does not change the flat rate you agreed.' },
  { q: 'Is Philadelphia airport limo service the same as airport car service?', a: 'At PHL, yes. Travellers in Philadelphia use "limo" for a pre-booked chauffeured ride of any kind, and the airport groups sedans, limousines and vans into one pickup zone. Whichever word you search, you are booking the same chauffeured vehicle.' },
  { q: 'Can the chauffeur meet me inside baggage claim?', a: 'Yes, that is the meet-and-greet option. Your chauffeur parks, comes into the baggage hall with a name board and handles the luggage out to the car. Add it at booking so the parking time is built into the quote.' },
  { q: 'How long does PHL to Center City take?', a: 'About 8 miles, which is 15 to 25 minutes outside rush hour and 25 to 45 minutes during it. A weekday evening game at the South Philadelphia sports complex can push it past that, which is why we pull those pickups forward.' },
  { q: 'Do you take long-distance trips from PHL, like to New York?', a: 'Yes, and they are quoted as a flat rate rather than hourly. Philadelphia to Manhattan is roughly 95 miles and two to two and three-quarter hours; Newark, JFK, Atlantic City, Baltimore and Washington DC are all regular runs.' },
];

export default function PhiladelphiaAirportCarServicePage() {
  return (
    <>
      <Schema
        data={graph(
          breadcrumbSchema(trail),
          serviceSchema({
            name: 'PHL airport car service',
            description: 'Philadelphia airport car service to and from PHL. Flight tracking, free wait time, zone pickup guidance and flat rates to Center City and the Main Line.',
            areaServed: {
              '@type': 'City',
              name: 'Philadelphia',
              containedInPlace: { '@type': 'State', name: 'Pennsylvania' },
            },
            url: '/pennsylvania/philadelphia/airport-car-service',
          }),
          faqSchema(faqs)
        )}
      />


  <Breadcrumb trail={trail} />

  {/* HERO */}
  <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-obsidian-card border border-obsidian-border">
          <span className="w-2 h-2 rounded-full bg-emerald-status"></span>
          <span className="text-xs font-medium text-ivory-muted uppercase tracking-wider">Zone 6 &middot; Commercial Transportation Roadway</span>
        </div>
        <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">PHL Philadelphia Airport Car Service</h1>
        <p className="text-base text-ivory-muted leading-relaxed">
          Pre-booked car service to Philadelphia airport and back, with a professional chauffeur, a flat rate agreed before you travel and your flight tracked from wheels-up. Whether you call it a black car, an airport limo or a town car, it is the same ride: a clean sedan, SUV or van, a driver who knows which PHL zone to wait in, and no surge pricing when your flight lands late.
        </p>
        <p className="text-base text-ivory-muted leading-relaxed">
          Most PHL car service pages stop there. This one carries the practical detail they leave out: which pickup zone PHL assigns to hired cars, how far each neighbourhood actually is, how long the drive really takes at 8am versus 11pm, and when the train would serve you better than we would.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
          <a href="#zones" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Find my pickup zone</a>
        </div>
      </div>

      {/* ANSWER-FIRST BLOCK */}
      <div className="lg:col-span-5">
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-7 flex flex-col gap-3">
          <h2 className="font-display text-2xl font-semibold text-ivory">Where does a car service pick up at Philadelphia airport?</h2>
          <p className="text-sm text-ivory-muted leading-relaxed">
            Philadelphia International Airport sends sedan, limousine and van services to <strong className="text-champagne">Zone 6 on the Commercial Transportation Roadway</strong>, behind the baggage claims. Taxis use Zone 5 and ride apps use Zone 7, so following the loudest signs will take you to the wrong curb. Exit baggage claim and follow the Ground Transportation signs for Zone 6.
          </p>
          <p className="text-xs text-ivory-muted/80 leading-relaxed border-t border-obsidian-border pt-3">
            Zone assignments are published by PHL and can change. Your booking confirmation carries the current meeting point, and airport signage is always the final word.
          </p>
        </div>
      </div>
    </div>
  </section>

  {/* ZONES */}
  <section id="zones" className="bg-pearl text-charcoal py-14 lg:py-20">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
      <div className="max-w-3xl flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted">Ground transportation</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold">PHL assigns every kind of ride its own numbered zone</h2>
        <p className="text-base text-charcoal-muted leading-relaxed">
          All of these sit outside the baggage claims, most on the South Commercial Road. The single most common mistake at PHL is walking to the ride-app curb out of habit while a booked car waits two zones away.
        </p>
      </div>
      <figure className="rounded-2xl overflow-hidden border border-pearl-border bg-obsidian">
        <svg viewBox="0 0 1180 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="phlZoneTitle phlZoneDesc" className="w-full h-auto">
        <title id="phlZoneTitle">Philadelphia International Airport pickup zones</title>
        <desc id="phlZoneDesc">Diagram of PHL. Seven terminals lead down to baggage claim and out to the Commercial Transportation Roadway, where eight numbered zones serve different kinds of ride. Zone 6 is for sedans, limousines and vans.</desc>
        <rect width="1180" height="560" rx="18" fill="#0C0E12" />
        <text x="40" y="44" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="600" letterSpacing="2">TERMINALS</text>
        <rect x="40" y="64" width="145" height="74" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="112" y="100" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle">A-West</text>
        <text x="112" y="121" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" textAnchor="middle">International arrivals</text>
        <path d="M 112 142 L 112 170" stroke="#272D3B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="199" y="64" width="145" height="74" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="271" y="107" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle">A-East</text>
        <path d="M 271 142 L 271 170" stroke="#272D3B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="358" y="64" width="145" height="74" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="430" y="107" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle">B</text>
        <path d="M 430 142 L 430 170" stroke="#272D3B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="517" y="64" width="145" height="74" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="589" y="107" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle">C</text>
        <path d="M 589 142 L 589 170" stroke="#272D3B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="676" y="64" width="145" height="74" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="748" y="107" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle">D</text>
        <path d="M 748 142 L 748 170" stroke="#272D3B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="835" y="64" width="145" height="74" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="907" y="107" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle">E</text>
        <path d="M 907 142 L 907 170" stroke="#272D3B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="994" y="64" width="145" height="74" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="1066" y="107" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="700" textAnchor="middle">F</text>
        <path d="M 1066 142 L 1066 170" stroke="#272D3B" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="40" y="176" width="1099" height="46" rx="10" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="589" y="205" fill="#F5F3EE" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="600" textAnchor="middle">Baggage claim &#8594; take the lift or stairs to the Ground Floor</text>
        <path d="M 589 222 L 589 252" stroke="#D4AF37" strokeWidth="2.5" />
        <path d="M 583 246 L 589 254 L 595 246" fill="none" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="258" width="1099" height="54" rx="10" fill="#141820" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="60" y1="285" x2="1119" y2="285" stroke="#272D3B" strokeWidth="2" strokeDasharray="14 12" />
        <text x="589" y="291" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="600" letterSpacing="1.5" textAnchor="middle"><tspan fill="#0C0E12" stroke="#0C0E12" strokeWidth="8" paintOrder="stroke">COMMERCIAL TRANSPORTATION ROADWAY</tspan></text>
        <text x="589" y="291" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="600" letterSpacing="1.5" textAnchor="middle">COMMERCIAL TRANSPORTATION ROADWAY</text>
        <path d="M 100 312 L 100 338" stroke="#272D3B" strokeWidth="1.5" />
        <rect x="38" y="338" width="125" height="96" rx="12" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="100" y="378" fill="#F5F3EE" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">1</text>
        <text x="100" y="398" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">SEPTA bus</text>
        <path d="M 240 312 L 240 338" stroke="#272D3B" strokeWidth="1.5" />
        <rect x="178" y="338" width="125" height="96" rx="12" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="240" y="378" fill="#F5F3EE" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">2</text>
        <text x="240" y="398" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">Rental car</text>
        <text x="240" y="413" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">shuttles</text>
        <path d="M 380 312 L 380 338" stroke="#272D3B" strokeWidth="1.5" />
        <rect x="318" y="338" width="125" height="96" rx="12" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="380" y="378" fill="#F5F3EE" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">3</text>
        <text x="380" y="398" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">Parking shuttles</text>
        <path d="M 520 312 L 520 338" stroke="#272D3B" strokeWidth="1.5" />
        <rect x="458" y="338" width="125" height="96" rx="12" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="520" y="378" fill="#F5F3EE" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">4</text>
        <text x="520" y="398" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">Hotel shuttles</text>
        <path d="M 660 312 L 660 338" stroke="#272D3B" strokeWidth="1.5" />
        <rect x="598" y="338" width="125" height="96" rx="12" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="660" y="378" fill="#F5F3EE" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">5</text>
        <text x="660" y="398" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">Taxis</text>
        <path d="M 800 312 L 800 338" stroke="#D4AF37" strokeWidth="2.5" />
        <rect x="738" y="338" width="125" height="96" rx="12" fill="#D4AF37" stroke="#D4AF37" strokeWidth="2.5" />
        <text x="800" y="378" fill="#0C0E12" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">6</text>
        <text x="800" y="398" fill="#0C0E12" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700" textAnchor="middle">Sedans, limos</text>
        <text x="800" y="413" fill="#0C0E12" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700" textAnchor="middle">&amp; vans</text>
        <path d="M 940 312 L 940 338" stroke="#272D3B" strokeWidth="1.5" />
        <rect x="878" y="338" width="125" height="96" rx="12" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="940" y="378" fill="#F5F3EE" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">7</text>
        <text x="940" y="398" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">Ride apps</text>
        <path d="M 1080 312 L 1080 338" stroke="#272D3B" strokeWidth="1.5" />
        <rect x="1018" y="338" width="125" height="96" rx="12" fill="#141820" stroke="#272D3B" strokeWidth="1.5" />
        <text x="1080" y="378" fill="#F5F3EE" fontFamily="Cormorant Garamond, serif" fontSize="40" fontWeight="700" textAnchor="middle">8</text>
        <text x="1080" y="398" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="500" textAnchor="middle">Charter buses</text>
        <path d="M 800 446 L 800 470" stroke="#D4AF37" strokeWidth="2.5" />
        <rect x="630" y="470" width="340" height="46" rx="10" fill="#D4AF37" fillOpacity="0.12" stroke="#D4AF37" strokeWidth="1.5" />
        <text x="800" y="499" fill="#D4AF37" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="700" textAnchor="middle">Your pre-booked car waits here</text>
        <text x="40" y="540" fill="#A8ADB8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12">Zones as published by Philadelphia International Airport. Follow current airport signage on the day.</text>
        </svg>
        <figcaption className="sr-only">Diagram of the pickup zones on the Commercial Transportation Roadway at Philadelphia International Airport, with Zone 6 marked for sedans, limousines and vans.</figcaption>
      </figure>

      <div className="overflow-x-auto rounded-2xl border border-pearl-border bg-pearl-card">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Philadelphia International Airport ground transportation pickup zones</caption>
          <thead className="bg-pearl border-b border-pearl-border">
            <tr>
              <th scope="col" className="px-5 py-4 font-semibold">Zone</th>
              <th scope="col" className="px-5 py-4 font-semibold">What picks up there</th>
              <th scope="col" className="px-5 py-4 font-semibold">Who this is for</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pearl-border">
            <tr className="bg-champagne/10">
              <th scope="row" className="px-5 py-4 font-bold tabular-nums text-charcoal">Zone 6</th>
              <td className="px-5 py-4 font-semibold">Sedans, limousines and vans</td>
              <td className="px-5 py-4 text-charcoal-muted">Your pre-booked car. This is the one you want.</td>
            </tr>
            <tr><th scope="row" className="px-5 py-4 font-semibold tabular-nums">Zone 1</th><td className="px-5 py-4">SEPTA bus and CCT Connect</td><td className="px-5 py-4 text-charcoal-muted">Public bus riders</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-semibold tabular-nums">Zone 2</th><td className="px-5 py-4">Rental car agency shuttles</td><td className="px-5 py-4 text-charcoal-muted">Anyone collecting a hire car</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-semibold tabular-nums">Zone 3</th><td className="px-5 py-4">Off-airport parking shuttles</td><td className="px-5 py-4 text-charcoal-muted">Passengers returning to a parked car</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-semibold tabular-nums">Zone 4</th><td className="px-5 py-4">Hotel courtesy shuttles</td><td className="px-5 py-4 text-charcoal-muted">Guests of airport-area hotels</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-semibold tabular-nums">Zone 5</th><td className="px-5 py-4">Taxicabs</td><td className="px-5 py-4 text-charcoal-muted">Metered street taxis</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-semibold tabular-nums">Zone 7</th><td className="px-5 py-4">Ride app pickup (Uber, Lyft)</td><td className="px-5 py-4 text-charcoal-muted">App users, in the surge queue</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-semibold tabular-nums">Zone 8</th><td className="px-5 py-4">Charter buses and couriers</td><td className="px-5 py-4 text-charcoal-muted">Large groups and freight</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-charcoal-muted">Zones as published by Philadelphia International Airport. Follow current airport signage on the day.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-2">
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift">
          <h3 className="font-display text-xl font-semibold mb-2">Landing at Terminal A-West?</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">A-West handles international arrivals. After immigration and baggage, take the elevators down to the ground floor, then follow the Ground Transportation signs. Your chauffeur plans for the extra 20 to 45 minutes customs usually adds.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift">
          <h3 className="font-display text-xl font-semibold mb-2">Seven terminals, one roadway</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">PHL runs Terminals A-West, A-East, B, C, D, E and F. They connect airside, and the commercial roadway runs behind all of their baggage claims, so the zone number matters more than the terminal letter.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift">
          <h3 className="font-display text-xl font-semibold mb-2">Nobody should approach you inside</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">PHL advises against accepting a ride from anyone who approaches you in the terminal. A chauffeur you booked will be at the arranged zone or holding a name board in baggage claim, never soliciting in a concourse.</p>
        </div>
      </div>
    </div>
  </section>

  {/* DISTANCES */}
  <section id="distances" className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
      <div className="max-w-3xl flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Distances and drive times</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">How far is PHL from where you are actually going?</h2>
        <p className="text-base text-ivory-muted leading-relaxed">
          PHL sits in the south-west corner of the city, on the Delaware River. That puts Center City closer than most arrivals expect and the northern suburbs further. Distances below are to the centre of each area and will vary with your exact address. Times assume a clear run; the peak column is what a normal weekday rush hour does to the same trip.
        </p>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-obsidian-border bg-obsidian-elevated">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Approximate distance and drive time from Philadelphia International Airport</caption>
          <thead className="bg-obsidian-card border-b border-obsidian-border text-ivory">
            <tr>
              <th scope="col" className="px-5 py-4 font-semibold">Destination</th>
              <th scope="col" className="px-5 py-4 font-semibold">Distance</th>
              <th scope="col" className="px-5 py-4 font-semibold">Off-peak</th>
              <th scope="col" className="px-5 py-4 font-semibold">Weekday peak</th>
              <th scope="col" className="px-5 py-4 font-semibold hidden md:table-cell">Usual route</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian-border text-ivory-muted">
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">South Philadelphia &amp; the stadiums</th><td className="px-5 py-4 tabular-nums">5 mi / 8 km</td><td className="px-5 py-4 tabular-nums">10&ndash;20 min</td><td className="px-5 py-4 tabular-nums">20&ndash;35 min</td><td className="px-5 py-4 hidden md:table-cell">I-95 N</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">University City</th><td className="px-5 py-4 tabular-nums">7 mi / 11 km</td><td className="px-5 py-4 tabular-nums">15&ndash;25 min</td><td className="px-5 py-4 tabular-nums">25&ndash;40 min</td><td className="px-5 py-4 hidden md:table-cell">I-76 E</td></tr>
            <tr className="bg-champagne/5"><th scope="row" className="px-5 py-4 font-medium text-ivory">Center City</th><td className="px-5 py-4 tabular-nums">8 mi / 13 km</td><td className="px-5 py-4 tabular-nums">15&ndash;25 min</td><td className="px-5 py-4 tabular-nums">25&ndash;45 min</td><td className="px-5 py-4 hidden md:table-cell">I-95 N or PA-291 to I-76</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">Cherry Hill, NJ</th><td className="px-5 py-4 tabular-nums">15 mi / 24 km</td><td className="px-5 py-4 tabular-nums">20&ndash;35 min</td><td className="px-5 py-4 tabular-nums">35&ndash;55 min</td><td className="px-5 py-4 hidden md:table-cell">Walt Whitman Bridge</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">Main Line &ndash; Ardmore, Bryn Mawr, Villanova</th><td className="px-5 py-4 tabular-nums">17 mi / 27 km</td><td className="px-5 py-4 tabular-nums">25&ndash;40 min</td><td className="px-5 py-4 tabular-nums">40&ndash;60 min</td><td className="px-5 py-4 hidden md:table-cell">I-476 N</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">King of Prussia</th><td className="px-5 py-4 tabular-nums">22 mi / 35 km</td><td className="px-5 py-4 tabular-nums">30&ndash;45 min</td><td className="px-5 py-4 tabular-nums">45&ndash;70 min</td><td className="px-5 py-4 hidden md:table-cell">I-476 N to I-76 W</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">Wilmington, DE</th><td className="px-5 py-4 tabular-nums">27 mi / 43 km</td><td className="px-5 py-4 tabular-nums">30&ndash;45 min</td><td className="px-5 py-4 tabular-nums">45&ndash;65 min</td><td className="px-5 py-4 hidden md:table-cell">I-95 S</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">Doylestown &amp; central Bucks County</th><td className="px-5 py-4 tabular-nums">45 mi / 72 km</td><td className="px-5 py-4 tabular-nums">60&ndash;80 min</td><td className="px-5 py-4 tabular-nums">80&ndash;110 min</td><td className="px-5 py-4 hidden md:table-cell">I-476 N to PA-611</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">Princeton, NJ</th><td className="px-5 py-4 tabular-nums">50 mi / 80 km</td><td className="px-5 py-4 tabular-nums">60&ndash;80 min</td><td className="px-5 py-4 tabular-nums">80&ndash;110 min</td><td className="px-5 py-4 hidden md:table-cell">I-95 N / NJ Turnpike</td></tr>
            <tr><th scope="row" className="px-5 py-4 font-medium text-ivory">Lancaster, PA</th><td className="px-5 py-4 tabular-nums">70 mi / 113 km</td><td className="px-5 py-4 tabular-nums">80&ndash;100 min</td><td className="px-5 py-4 tabular-nums">100&ndash;130 min</td><td className="px-5 py-4 hidden md:table-cell">I-76 W to US-222</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ivory-muted/70">Approximate. Distances are road distances to the centre of each area; your door-to-door figure depends on the exact address. Times exclude time spent in the terminal.</p>
    </div>
  </section>

  {/* LONG DISTANCE */}
  <section id="long-distance" className="bg-pearl text-charcoal py-14 lg:py-20">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
      <div className="max-w-3xl flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted">Beyond the metro</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold">Long-distance runs from Philadelphia airport</h2>
        <p className="text-base text-charcoal-muted leading-relaxed">
          A missed connection at PHL does not have to mean an overnight. These are the runs we are asked for most, usually when a flight to New York cancels and the meeting is at nine the next morning. On routes this long the flat rate matters more than the hourly, because a traffic jam on the New Jersey Turnpike should be our problem, not yours.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">PHL to Manhattan</h3>
          <p className="text-sm tabular-nums text-charcoal-muted">95 mi / 153 km &middot; 2 h&ndash;2 h 45</p>
          <p className="text-sm text-charcoal-muted leading-relaxed">I-95 and the New Jersey Turnpike. The variable is the Holland or Lincoln Tunnel at the end, which can add 40 minutes on a weekday evening.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">PHL to Newark Airport (EWR)</h3>
          <p className="text-sm tabular-nums text-charcoal-muted">85 mi / 137 km &middot; 1 h 45&ndash;2 h 30</p>
          <p className="text-sm text-charcoal-muted leading-relaxed">The standard rescue run when a connection breaks. Straight up the Turnpike, and it avoids the tunnels entirely.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">PHL to JFK</h3>
          <p className="text-sm tabular-nums text-charcoal-muted">105 mi / 169 km &middot; 2 h 15&ndash;3 h</p>
          <p className="text-sm text-charcoal-muted leading-relaxed">Longer than it looks, because the last 15 miles are through Brooklyn or Queens. Build in a full extra hour if you are checking a bag.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">PHL to Atlantic City</h3>
          <p className="text-sm tabular-nums text-charcoal-muted">65 mi / 105 km &middot; 70&ndash;90 min</p>
          <p className="text-sm text-charcoal-muted leading-relaxed">The Atlantic City Expressway runs clear most of the year. Summer Friday afternoons are the exception and can add an hour.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">PHL to Baltimore</h3>
          <p className="text-sm tabular-nums text-charcoal-muted">105 mi / 169 km &middot; 1 h 50&ndash;2 h 30</p>
          <p className="text-sm text-charcoal-muted leading-relaxed">I-95 south the whole way. The Fort McHenry Tunnel at the Baltimore end is the only reliable delay.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">PHL to Washington DC</h3>
          <p className="text-sm tabular-nums text-charcoal-muted">140 mi / 225 km &middot; 2 h 30&ndash;3 h 30</p>
          <p className="text-sm text-charcoal-muted leading-relaxed">Worth it when the last shuttle has gone. Avoid arriving into DC between 4pm and 7pm if the schedule allows any choice.</p>
        </div>
      </div>
    </div>
  </section>

  {/* TIMING */}
  <section className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5 flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Timing</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">When should the car collect you for a flight out of PHL?</h2>
        <p className="text-base text-ivory-muted leading-relaxed">
          The honest answer is that the drive is rarely the problem at PHL &mdash; the security line is. Our usual guidance is to be at the terminal two hours before a domestic departure and three before international, then work backwards using the peak column in the table above.
        </p>
        <p className="text-base text-ivory-muted leading-relaxed">
          Tell us the flight number rather than a pickup time, and we will set the pickup ourselves and move it if the aircraft moves.
        </p>
      </div>
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6">
          <h3 className="font-display text-xl font-semibold text-ivory mb-2">The Schuylkill at rush hour</h3>
          <p className="text-sm text-ivory-muted leading-relaxed">I-76 through Philadelphia is slow eastbound in the morning and westbound in the evening, and it is the default route to the Main Line and King of Prussia. For a 7am to 9.30am or 4pm to 6.30pm run, assume the peak column, not the off-peak one.</p>
        </div>
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6">
          <h3 className="font-display text-xl font-semibold text-ivory mb-2">Game days in South Philadelphia</h3>
          <p className="text-sm text-ivory-muted leading-relaxed">The sports complex sits between Center City and the airport. An Eagles, Phillies, Flyers or Sixers game, or a concert at the arena, puts traffic directly across the I-95 approach. If your flight falls on a game day, we pull the pickup forward by 30 minutes as standard.</p>
        </div>
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6">
          <h3 className="font-display text-xl font-semibold text-ivory mb-2">The Walt Whitman and Ben Franklin bridges</h3>
          <p className="text-sm text-ivory-muted leading-relaxed">Everything from South Jersey crosses one of them. The Walt Whitman is the airport bridge and the shorter route from Cherry Hill, but a single incident on it has no alternative that is not a long detour.</p>
        </div>
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6">
          <h3 className="font-display text-xl font-semibold text-ivory mb-2">Late arrivals</h3>
          <p className="text-sm text-ivory-muted leading-relaxed">After about 9pm the roads around PHL clear completely and a Center City run drops to the low end of the off-peak range. Dispatch runs through the night, so a 2am landing is an ordinary booking, not a special request.</p>
        </div>
      </div>
    </div>
  </section>

  {/* ARRIVALS VS DEPARTURES */}
  <section className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
      <div className="max-w-3xl flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Before you book</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">Arrivals and departures are booked against different clocks</h2>
        <p className="text-base text-ivory-muted leading-relaxed">
          People use one phrase for both directions, but the two bookings behave differently and get the timing wrong in opposite ways. It is worth thirty seconds to say which one you need.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-7 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-ivory-muted">Arriving</span>
          <h3 className="font-display text-2xl font-semibold text-ivory">Car service from Philadelphia airport</h3>
          <p className="text-sm text-ivory-muted leading-relaxed">
            Booked against your <strong className="text-ivory">flight number</strong>, never a clock time. We watch the aircraft, so the chauffeur is moving when you are actually on the ground. What we need from you: flight number, number of passengers, number of checked bags, and whether you want curbside at Zone 6 or a meet-and-greet in baggage claim.
          </p>
          <p className="text-sm text-ivory-muted leading-relaxed">
            The common mistake here is booking a pickup time instead of a flight. If the aircraft is 90 minutes late, a clock-time booking has already been and gone.
          </p>
        </div>
        <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-7 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-ivory-muted">Departing</span>
          <h3 className="font-display text-2xl font-semibold text-ivory">Limo to Philadelphia airport</h3>
          <p className="text-sm text-ivory-muted leading-relaxed">
            Booked backwards from your <strong className="text-ivory">departure time</strong>. Take two hours before a domestic flight or three before an international one, add the peak drive time from the table above, and that is your pickup. We would rather you waited in the lounge than on the Schuylkill.
          </p>
          <p className="text-sm text-ivory-muted leading-relaxed">
            The common mistake here is using an off-peak drive time for a 7am pickup. The roads at 5.30am are empty; the roads at 7.45am are not.
          </p>
        </div>
      </div>
    </div>
  </section>

  {/* HOW PICKUP WORKS */}
  <section className="bg-pearl text-charcoal py-14 lg:py-20">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
      <div className="max-w-3xl flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted">On arrival</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold">How the pickup actually works</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted">Option one</span>
          <h3 className="font-display text-2xl font-semibold">Curbside at Zone 6</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">You collect your bags, text or call the number on your confirmation, and walk out to Zone 6 on the Commercial Transportation Roadway. The car pulls up as you reach the curb. This is the faster option and the one most business travellers prefer.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted">Option two</span>
          <h3 className="font-display text-2xl font-semibold">Meet and greet in baggage claim</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">Your chauffeur parks, walks in, and waits at your baggage carousel with a name board, then carries the bags out. Worth the extra charge on an international arrival, a first visit to PHL, or any trip with children, heavy luggage or a passenger who needs assistance.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
          <h3 className="font-semibold mb-2">Flight tracking</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">Give us the flight number at booking. If you land 40 minutes early or two hours late, the pickup moves with it and the rate does not change.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
          <h3 className="font-semibold mb-2">Included wait time</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">Wait time is counted from when your aircraft actually lands, not from your scheduled time. Your confirmation states exactly how long is included for a domestic and an international arrival.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
          <h3 className="font-semibold mb-2">A flat rate, agreed first</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">You see the full figure before you confirm. No surge multiplier at 5pm, no meter running at the Walt Whitman toll plaza, no end-of-ride surprise.</p>
        </div>
      </div>
    </div>
  </section>

  {/* HONEST COMPARISON */}
  <section className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-6 flex flex-col gap-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Straight answer</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">When you should take the train instead</h2>
        <p className="text-base text-ivory-muted leading-relaxed">
          SEPTA's Airport Line runs from the terminals into Center City in roughly 25 minutes for a few dollars. If you are travelling alone, carrying one bag, going to a hotel near a station, and nobody is waiting on you, the train is the better decision and we will say so.
        </p>
        <p className="text-base text-ivory-muted leading-relaxed">
          A car earns its cost in the cases the train handles badly: more than one passenger, more than one suitcase, a child seat, a late-night arrival, a suburban address nowhere near a station, a client in the back seat, or a schedule where arriving on time is worth more than the fare.
        </p>
      </div>
      <div className="lg:col-span-6 bg-obsidian-elevated border border-obsidian-border rounded-2xl p-6 lg:p-8">
        <h3 className="font-display text-2xl font-semibold text-ivory mb-4">Philadelphia County and the counties around it</h3>
        <p className="text-sm text-ivory-muted leading-relaxed mb-4">
          Airport limo and car service from PHL across the whole region, not only the city line:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-ivory-muted">
          <li className="flex gap-2"><span className="text-champagne">&bull;</span> Philadelphia County &mdash; Center City, University City, Old City, Northern Liberties, Fishtown, Manayunk, Chestnut Hill</li>
          <li className="flex gap-2"><span className="text-champagne">&bull;</span> Delaware County &mdash; Media, Swarthmore, Springfield, Chester</li>
          <li className="flex gap-2"><span className="text-champagne">&bull;</span> Montgomery County &mdash; King of Prussia, Conshohocken, Norristown, Ardmore</li>
          <li className="flex gap-2"><span className="text-champagne">&bull;</span> Chester County &mdash; West Chester, Malvern, Exton</li>
          <li className="flex gap-2"><span className="text-champagne">&bull;</span> Bucks County &mdash; Newtown, Doylestown, Yardley</li>
          <li className="flex gap-2"><span className="text-champagne">&bull;</span> South Jersey &mdash; Cherry Hill, Haddonfield, Moorestown, Mount Laurel</li>
          <li className="flex gap-2"><span className="text-champagne">&bull;</span> New Castle County, DE &mdash; Wilmington, Newark</li>
        </ul>
      </div>
    </div>
  </section>

  {/* FAQ */}
  <section id="faq" className="bg-pearl text-charcoal py-14 lg:py-20">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
      <div className="max-w-3xl flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted">Questions</span>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold">Philadelphia airport car service FAQ</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">How far in advance should I book a car service to Philadelphia airport?</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">Twenty-four hours is comfortable for a sedan or SUV on a normal weekday. Book several days ahead for a Sunday evening departure, a group needing a van, a child seat, or any trip over the Thanksgiving and December holidays, when the regional fleet is fully committed.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">What happens if my flight into PHL is delayed?</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">Nothing you need to manage. We track the flight number on your booking, so the chauffeur is dispatched against the actual landing time rather than the scheduled one. A delay does not change the flat rate you agreed.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">Is Philadelphia airport limo service the same as airport car service?</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">At PHL, yes. Travellers in Philadelphia use "limo" for a pre-booked chauffeured ride of any kind, and the airport groups sedans, limousines and vans into one pickup zone. Whichever word you search, you are booking the same chauffeured vehicle.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">Can the chauffeur meet me inside baggage claim?</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">Yes, that is the meet-and-greet option. Your chauffeur parks, comes into the baggage hall with a name board and handles the luggage out to the car. Add it at booking so the parking time is built into the quote.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">How long does PHL to Center City take?</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">About 8 miles, which is 15 to 25 minutes outside rush hour and 25 to 45 minutes during it. A weekday evening game at the South Philadelphia sports complex can push it past that, which is why we pull those pickups forward.</p>
        </div>
        <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 flex flex-col gap-2">
          <h3 className="font-display text-xl font-semibold">Do you take long-distance trips from PHL, like to New York?</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">Yes, and they are quoted as a flat rate rather than hourly. Philadelphia to Manhattan is roughly 95 miles and two to two and three-quarter hours; Newark, JFK, Atlantic City, Baltimore and Washington DC are all regular runs.</p>
        </div>
      </div>
    </div>
  </section>

  {/* NEXT */}
  <section className="bg-obsidian py-14 lg:py-16">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-6">
      <h2 className="font-display text-2xl font-semibold text-ivory">Related</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/services/airport-transfers" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift"><span className="font-semibold text-ivory">Airport transfers</span><p className="text-sm text-ivory-muted mt-1">How flat-rate airport service works across every city we cover.</p></Link>
        <Link href="/fleet" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift"><span className="font-semibold text-ivory">The fleet</span><p className="text-sm text-ivory-muted mt-1">Sedan, SUV and Sprinter van &mdash; seats and luggage capacity.</p></Link>
        <Link href="/services/corporate-car-service" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift"><span className="font-semibold text-ivory">Corporate travel</span><p className="text-sm text-ivory-muted mt-1">Roadshows, client collection and central billing.</p></Link>
        <Link href="/booking" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift"><span className="font-semibold text-ivory">Get a flat rate</span><p className="text-sm text-ivory-muted mt-1">Quote your PHL transfer before you book.</p></Link>
      </div>
    </div>
  </section>
    </>
  );
}
