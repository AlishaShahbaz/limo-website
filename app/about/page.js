import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'About Bellcourt Limo | How Our Chauffeur Service Works',
  description: 'How Bellcourt Limo works: a chauffeur booking service using licensed local operators in five US metros, with flat rates agreed before booking and 24-hr dispatch.',
  alternates: { canonical: '/about' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'About' },
];

export default function AboutPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">About</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">How Bellcourt Limo Works</h1>
      <p className="text-base text-ivory-muted leading-relaxed">Bellcourt Limo is a chauffeur booking service. You book with us; the car and the chauffeur come from a licensed, insured ground transport operator in the city you are travelling in.</p><p className="text-base text-ivory-muted leading-relaxed">That model is worth stating plainly, because a lot of this industry does not. It is how most national chauffeur brands operate, and it is what lets one company quote a flat rate in five metros without pretending to garage vehicles in all of them.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-3 mb-10">
      <h2 className="font-display text-3xl lg:text-4xl font-semibold ">What that means in practice</h2>
      <p className="text-base text-charcoal-muted leading-relaxed">The honest version of the trade-off, in both directions.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">The chauffeur is local</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">The person driving you knows which exit avoids the Schuylkill at 8am, because they drive it every day. A national fleet cannot buy that.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">One standard, enforced by us</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Operators are selected on licensing, insurance and vehicle age. If a ride goes wrong, you deal with us, not with a subcontractor you have never heard of.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">One rate, agreed first</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">You get a flat quote before booking. What the operator is paid is our problem, not something that appears on your invoice later.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">We do not own the cars</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">If you need to see the exact vehicle before you book, say so and we will arrange it. We will not show you a stock photograph and call it your car.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Coverage is deliberate</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Five metros, chosen because we have operators we trust in them. We would rather decline a city than take a booking we cannot stand behind.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Dispatch is ours</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">The phone, the flight tracking and the schedule are run by us, around the clock, and do not change because an operator's office is closed.</p></div></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-4">
  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">What we will not do</h2>
  <p className="text-base text-ivory-muted leading-relaxed">We do not surge. A flat rate agreed at booking is the rate you pay, whether your flight lands at 2pm or at 2am after a four-hour delay.</p>
  <p className="text-base text-ivory-muted leading-relaxed">We do not publish review scores we cannot evidence, or a fleet count that includes vehicles we have never seen. Where this site says something specific, it is because it is true, and where we do not yet have the number we leave the claim out.</p>
  <p className="text-base text-ivory-muted leading-relaxed">And we will tell you when a car is the wrong answer. On a few routes a train gets you there faster and cheaper, and saying so costs us one booking and earns the next three.</p></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><Link href="/services" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Services</span><p className="text-sm text-ivory-muted mt-1">The five ways people book.</p></Link><Link href="/cities" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Cities</span><p className="text-sm text-ivory-muted mt-1">Where we operate.</p></Link><Link href="/fleet" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Fleet</span><p className="text-sm text-ivory-muted mt-1">Vehicle classes and capacity.</p></Link><Link href="/contact" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Contact</span><p className="text-sm text-ivory-muted mt-1">Reach dispatch.</p></Link></div></div></section>
    </>
  );
}
