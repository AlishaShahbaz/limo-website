import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, faqSchema, blogPostingSchema } from '@/lib/schema';
import { site } from '@/lib/site';
import Updated from '@/components/Updated';

export const metadata = {
  title: 'What Is Black Car Service? Plain-English Rider Guide',
  description: 'Black car service is a pre-booked ride in a chauffeur-driven sedan or SUV. Here is what it includes, what it costs and how it differs from a taxi or Uber.',
  alternates: { canonical: '/blog/what-is-black-car-service' },
};

/* Written on this date and not edited since. Both are passed to the schema
   and shown on the page, so the markup and the byline cannot disagree, and
   neither can drift from the truth by being generated at build time. */
const PUBLISHED = '2026-12-20';
const MODIFIED = '2026-12-27';

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
  { name: 'What Is Black Car Service?' },
];

const faqs = [
  {
    q: 'Is black car service the same as a limo?',
    a: 'In most US cities, yes. Both describe a pre-booked chauffeured vehicle. Only a stretch limousine means something materially different.',
  },
  {
    q: 'Is it more expensive than Uber Black?',
    a: 'Sometimes at a quiet hour, rarely at a busy one. Black car pricing is fixed at booking, so the comparison depends entirely on whether you are travelling when demand pricing is running.',
  },
  {
    q: 'Do I tip the chauffeur?',
    a: 'In the US, gratuity is often already included in a pre-arranged fare. Check your confirmation before adding more, and ask at booking if it does not say.',
  },
  {
    q: 'Can I book one for right now?',
    a: 'Usually not. The model depends on a vehicle and chauffeur being assigned in advance. Same-day is often possible; same-minute is what ride apps are for.',
  },
];

export default function BlogWhatIsBlackCarServicePage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs), blogPostingSchema({
        headline: metadata.title,
        description: metadata.description,
        url: '/blog/what-is-black-car-service',
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
      }))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Guide</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">What Is Black Car Service?</h1>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ivory-muted">
        <span>By the {site.name} team</span>
        <span aria-hidden="true">·</span>
        <span>Published <time dateTime={PUBLISHED}>20 December 2026</time></span>
        <span aria-hidden="true">·</span>
        <Updated date={MODIFIED} />
      </div>
      <p className="text-base text-ivory-muted leading-relaxed">Black car service is a pre-booked ride in a professionally driven sedan, SUV or van, arranged in advance at an agreed price. The car is reserved for you, the chauffeur is assigned before you travel, and nothing about the fare changes with demand.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-5">
  <h2 className="font-display text-3xl font-semibold">Where the name comes from</h2>
  <p className="text-base text-charcoal-muted leading-relaxed">In US cities, licensed vehicles were colour-coded by what they were allowed to do. Yellow meant a taxi that could be hailed on the street. Black meant a livery vehicle that could only carry pre-arranged passengers. The colour was regulation, not styling, and the phrase outlived the rule.</p>
  <p className="text-base text-charcoal-muted leading-relaxed">The useful part of the distinction survives: a black car is pre-arranged. That single fact is what produces every other difference below.</p>
  <h2 className="font-display text-3xl font-semibold mt-4">What it includes</h2>
  <ul className="flex flex-col gap-2 text-base text-charcoal-muted leading-relaxed list-disc pl-6">
    <li>A named chauffeur assigned to your booking, not whoever happens to be nearby</li>
    <li>A price agreed before you travel, with no demand multiplier</li>
    <li>A vehicle held for your time slot, including if you are late</li>
    <li>Flight tracking on airport work, so the pickup follows the aircraft</li>
    <li>Commercial livery insurance and licensing, which a private-hire app driver may not carry at the same level</li>
  </ul>
  <h2 className="font-display text-3xl font-semibold mt-4">Black car, limousine, town car, chauffeur service</h2>
  <p className="text-base text-charcoal-muted leading-relaxed">In day-to-day American use these four phrases describe the same booking. "Town car" is a holdover from the Lincoln Town Car, which was the default vehicle for two decades and has not been built since 2011. "Limousine" in most US cities is a licensing category that covers an ordinary sedan, not a stretch. "Chauffeur service" is the term the rest of the English-speaking world uses.</p>
  <p className="text-base text-charcoal-muted leading-relaxed">Which word people reach for varies by city, which is why a search for one brings up companies advertising another. A stretch limousine is the only one of the four that reliably means something different, and even then only when it is described as a stretch.</p>
  <h2 className="font-display text-3xl font-semibold mt-4">When it is worth the money</h2>
  <p className="text-base text-charcoal-muted leading-relaxed">For a single passenger with one bag going somewhere well served by transit, it usually is not, and anyone who tells you otherwise is selling. It earns its cost when arriving on time has a real value attached: a flight, a client, a ceremony. It also earns it when a ride app would be unpredictable, which is late at night, in bad weather, and at the exact moment every flight lands at once.</p>
  <p className="text-base text-charcoal-muted leading-relaxed">The other case is luggage and group size. Two people with four cases, or a team of nine, is where app pricing stops being competitive and the maths turns.</p></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mb-8" id="faq">Common questions</h2><div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Is black car service the same as a limo?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">In most US cities, yes. Both describe a pre-booked chauffeured vehicle. Only a stretch limousine means something materially different.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Is it more expensive than Uber Black?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Sometimes at a quiet hour, rarely at a busy one. Black car pricing is fixed at booking, so the comparison depends entirely on whether you are travelling when demand pricing is running.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Do I tip the chauffeur?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">In the US, gratuity is often already included in a pre-arranged fare. Check your confirmation before adding more, and ask at booking if it does not say.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Can I book one for right now?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Usually not. The model depends on a vehicle and chauffeur being assigned in advance. Same-day is often possible; same-minute is what ride apps are for.</p></div></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><Link href="/services/airport-transfers" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Airport transfers</span><p className="text-sm text-ivory-muted mt-1">Flat-rate, flight-tracked airport runs.</p></Link><Link href="/services" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">All services</span><p className="text-sm text-ivory-muted mt-1">The five ways people book.</p></Link><Link href="/blog" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">More guides</span><p className="text-sm text-ivory-muted mt-1">Everything else we have written.</p></Link><Link href="/booking" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Get a flat rate</span><p className="text-sm text-ivory-muted mt-1">See what a journey costs.</p></Link></div></div></section>
    </>
  );
}
