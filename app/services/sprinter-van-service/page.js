import Link from 'next/link';
import Img from '@/components/Img';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

export const metadata = {
  title: 'Sprinter Van Service | Group & Executive Transport',
  description: 'Sprinter vans for groups of 8 to 14. Executive seating, luggage space and a professional chauffeur for airport runs, roadshows and events, at one flat rate.',
  alternates: { canonical: '/services/sprinter-van-service' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Sprinter Van Service' },
];

const faqs = [
  {
    q: 'How many people fit in a Sprinter van?',
    a: 'Executive configurations usually seat 11 to 14. The exact number depends on the interior, and on how much luggage is travelling with the group.',
  },
  {
    q: "Will fourteen passengers' suitcases fit?",
    a: 'Not usually. Fourteen seats assumes hand luggage. Give dispatch the number of checked bags as well as the number of passengers and the right vehicle gets assigned.',
  },
  {
    q: 'Is one Sprinter cheaper than two SUVs?',
    a: 'Usually yes, because you are paying for one chauffeur rather than two. Ask for both quotes and compare them for your route.',
  },
  {
    q: 'Can a Sprinter collect from the airport kerb?',
    a: 'Yes. Vans use the same commercial pickup zone as sedans and limousines at most US airports.',
  },
  {
    q: 'Do you carry oversized items?',
    a: 'Tell us what they are when you book. Golf bags, skis and instrument cases all fit, but they change how many passengers the van can take.',
  },
  {
    q: 'Can we make stops along the way?',
    a: 'Yes, either as a point-to-point booking with named stops or as an hourly charter if the schedule is loose.',
  },
];

export default function ServicesSprinterVanServicePage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), serviceSchema({ name: 'Sprinter Van Service', description: 'Sprinter vans for groups of 8 to 14. Executive seating, luggage space and a professional chauffeur for airport runs, roadshows and events, at one flat rate.', url: '/services/sprinter-van-service' }), faqSchema(faqs))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"><div className="lg:col-span-6 flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Groups of 8 to 14</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Sprinter Van Service</h1>
      <p className="text-base text-ivory-muted leading-relaxed">A Sprinter van carries a group that will not fit an SUV without splitting it across two cars. One vehicle, one chauffeur, one arrival time, and everybody's luggage in the same boot.</p><p className="text-base text-ivory-muted leading-relaxed">It is the vehicle most people actually need for an airport run with a team, a wedding party moving between venues, or a site visit where eight people have to arrive together.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div><div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center"><Img src="/images/service-sprinter-van-service.webp" alt={'Executive Sprinter van with its side door open'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border animate-float-slow" ratio="" /><Img src="/images/sprinter-interior.webp" alt={'Executive Sprinter interior with facing leather seats'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border" ratio="" /></div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-3 mb-10">
      <h2 className="font-display text-3xl lg:text-4xl font-semibold ">What a Sprinter solves that two SUVs do not</h2>
      <p className="text-base text-charcoal-muted leading-relaxed">Splitting a group across two cars looks cheaper on a quote and rarely is.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">One arrival time</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Two vehicles arrive two to fifteen minutes apart. For a flight, a ceremony or a client meeting, that gap is the whole problem.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Luggage in one place</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Eight people with cases do not fit in two SUVs once the cases are counted. The Sprinter boot takes both.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">The group stays together</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Conversations continue. On a corporate day that is often the point of hiring the vehicle at all.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">One chauffeur to coordinate</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">One phone number, one person to tell about the delay, one set of instructions.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Standing room</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Executive Sprinters are tall enough to walk down the aisle, which matters on a run over an hour.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Often cheaper</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">One Sprinter against two SUVs with two chauffeurs is usually the lower number. Ask for both.</p></div></div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-4">
  <h2 className="font-display text-3xl lg:text-4xl font-semibold">Seats against luggage: the thing people get wrong</h2>
  <p className="text-base text-charcoal-muted leading-relaxed">A van rated for fourteen passengers does not carry fourteen passengers and fourteen large suitcases. Seats and luggage compete for the same space, and the published seat count assumes hand luggage only.</p>
  <p className="text-base text-charcoal-muted leading-relaxed">When you book, tell dispatch two numbers: how many people, and how many <em>checked</em> bags. If the second number is close to the first, the booking may need a larger van or a luggage trailer, and it is far better to find that out now than at the kerb.</p>
  <p className="text-base text-charcoal-muted leading-relaxed">Golf clubs, ski bags, instrument cases, pushchairs and wheelchairs each need to be mentioned by name. They do not count as a suitcase.</p></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mb-8" id="faq">Common questions</h2><div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">How many people fit in a Sprinter van?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Executive configurations usually seat 11 to 14. The exact number depends on the interior, and on how much luggage is travelling with the group.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Will fourteen passengers' suitcases fit?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Not usually. Fourteen seats assumes hand luggage. Give dispatch the number of checked bags as well as the number of passengers and the right vehicle gets assigned.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Is one Sprinter cheaper than two SUVs?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Usually yes, because you are paying for one chauffeur rather than two. Ask for both quotes and compare them for your route.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Can a Sprinter collect from the airport kerb?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Yes. Vans use the same commercial pickup zone as sedans and limousines at most US airports.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Do you carry oversized items?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Tell us what they are when you book. Golf bags, skis and instrument cases all fit, but they change how many passengers the van can take.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Can we make stops along the way?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Yes, either as a point-to-point booking with named stops or as an hourly charter if the schedule is loose.</p></div></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><Link href="/services/corporate-car-service" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Corporate car service</span><p className="text-sm text-ivory-muted mt-1">Roadshows and team movements.</p></Link><Link href="/services/wedding-limo-service" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Wedding limo service</span><p className="text-sm text-ivory-muted mt-1">Moving the wedding party between venues.</p></Link><Link href="/fleet" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">The fleet</span><p className="text-sm text-ivory-muted mt-1">Seats and luggage capacity by vehicle.</p></Link><Link href="/booking" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Get a flat rate</span><p className="text-sm text-ivory-muted mt-1">Quote a van before you book.</p></Link></div></div></section>
    </>
  );
}
