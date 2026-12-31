import Link from 'next/link';
import Img from '@/components/Img';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

export const metadata = {
  title: 'Hourly Car Service | As-Directed Chauffeur Charter',
  description: 'Keep a car and chauffeur as directed, by the hour. For multi-stop days, client visits and events. Published hourly rates, four-hour minimum, agreed up front.',
  alternates: { canonical: '/services/hourly-charter' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Hourly Charter' },
];

const faqs = [
  {
    q: 'What is the minimum booking for hourly car service?',
    a: 'Four hours for a sedan, SUV or Sprinter; five for either stretch limousine. The minimum covers the chauffeur travelling to the pickup and back afterwards, which is time the car cannot be used for anything else.',
  },
  {
    q: 'Can the chauffeur wait while I am inside?',
    a: 'Yes. That is the point of hourly hire. The car stays with you, and the chauffeur waits nearby for the whole block.',
  },
  {
    q: 'What happens if I need longer than I booked?',
    a: 'Tell dispatch as early as you can and the block is extended at the same rate. The only risk in leaving it late is that the chauffeur has another booking behind yours.',
  },
  {
    q: 'Is hourly cheaper than booking several separate trips?',
    a: 'Usually, once you have three or more stops. Below that, point-to-point is normally cheaper. Ask for both quotes and compare.',
  },
  {
    q: 'Can I change the route during the day?',
    a: 'Yes. Hourly hire is as-directed, so the itinerary is yours to change while the block runs.',
  },
  {
    q: 'Are tolls and parking extra?',
    a: 'No, not inside the service area. They are in the quote you agree before booking.',
  },
];

export default function ServicesHourlyCharterPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), serviceSchema({ name: 'Hourly Car Service', description: 'Keep a car and chauffeur as directed, by the hour. For multi-stop days, client visits and events. Published hourly rates, four-hour minimum, agreed up front.', url: '/services/hourly-charter' }), faqSchema(faqs))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"><div className="lg:col-span-6 flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">By the hour</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Hourly Car Service & As-Directed Charter</h1>
      <p className="text-base text-ivory-muted leading-relaxed">Hourly car service means the car and the chauffeur stay with you. You are not buying a journey from A to B; you are buying a block of time in which the car waits wherever you need it, for as long as the block runs.</p><p className="text-base text-ivory-muted leading-relaxed">It suits days with more than two stops, days where the schedule is likely to slip, and days where walking out of a building to a car that is already there is worth more than the difference in price.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div><div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center"><Img src="/images/service-hourly-charter.webp" alt={'Chauffeur holding the door of a black sedan for a passenger'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border animate-float-slow" ratio="" /><Img src="/images/fleet-premium-suv.webp" alt={'Black premium SUV waiting outside a lit building'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border" ratio="" /></div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-3 mb-10">
      <h2 className="font-display text-3xl lg:text-4xl font-semibold ">When hourly beats a point-to-point booking</h2>
      <p className="text-base text-charcoal-muted leading-relaxed">Point-to-point is cheaper for a single trip with a known start and end. Hourly wins the moment either of those stops being true.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">More than two stops</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Three separate point-to-point bookings cost more than three hours as-directed, and each one risks a gap where you are standing on a pavement.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">A schedule that may slip</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">A meeting that overruns does not cost you the car. The block simply continues.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Client or guest in the car</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">You decide when to leave, not a driver watching the next job. Nobody is asked to wait outside.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Roadshows and site visits</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Several addresses in a day, bags staying in the boot between them.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Evenings out</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Dinner, a venue, then home, with the same chauffeur and no surge pricing at midnight.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Waiting on a flight</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">When someone is landing at an uncertain time and you would rather hold the car than rebook.</p></div></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-4">
  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">How the hours are counted</h2>
  <p className="text-base text-ivory-muted leading-relaxed">The clock starts at your scheduled pickup time, not when you get in, and runs until the final drop-off. A four-hour minimum applies to a sedan, SUV or Sprinter, and five hours to either stretch limousine. It covers the chauffeur travelling to you and back, which is time the car cannot be sold to anybody else.</p>
  <p className="text-base text-ivory-muted leading-relaxed">If the day runs long, the extra time is charged in the same increment as the block rather than a penalty rate. Tell dispatch when you know, so the chauffeur is not double-booked behind you.</p>
  <p className="text-base text-ivory-muted leading-relaxed">Fuel, tolls and parking inside the service area are included in the quote. Anything outside it is agreed before the booking is confirmed, never added afterwards.</p></div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-3xl lg:text-4xl font-semibold  mb-8" id="faq">Common questions</h2><div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">What is the minimum booking for hourly car service?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Four hours for a sedan, SUV or Sprinter; five for either stretch limousine. The minimum covers the chauffeur travelling to the pickup and back afterwards, which is time the car cannot be used for anything else.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">Can the chauffeur wait while I am inside?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Yes. That is the point of hourly hire. The car stays with you, and the chauffeur waits nearby for the whole block.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">What happens if I need longer than I booked?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Tell dispatch as early as you can and the block is extended at the same rate. The only risk in leaving it late is that the chauffeur has another booking behind yours.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">Is hourly cheaper than booking several separate trips?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Usually, once you have three or more stops. Below that, point-to-point is normally cheaper. Ask for both quotes and compare.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">Can I change the route during the day?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Yes. Hourly hire is as-directed, so the itinerary is yours to change while the block runs.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">Are tolls and parking extra?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">No, not inside the service area. They are in the quote you agree before booking.</p></div></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><Link href="/services/corporate-car-service" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Corporate car service</span><p className="text-sm text-ivory-muted mt-1">Roadshows, client collection and central billing.</p></Link><Link href="/services/sprinter-van-service" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Sprinter van service</span><p className="text-sm text-ivory-muted mt-1">When the group is larger than an SUV.</p></Link><Link href="/services/airport-transfers" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Airport transfers</span><p className="text-sm text-ivory-muted mt-1">Flat-rate, flight-tracked airport runs.</p></Link><Link href="/booking" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Get a flat rate</span><p className="text-sm text-ivory-muted mt-1">Quote an hourly block before you book.</p></Link></div></div></section>
    </>
  );
}
