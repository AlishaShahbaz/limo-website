import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Chauffeur Service Guides | Booking Advice and Answers',
  description: 'Plain-English guides to booking a chauffeur: what black car service is, what it costs, car seats and airport meet-and-greet, answered without the sales pitch.',
  alternates: { canonical: '/blog' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Blog' },
];

export default function BlogPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Blog</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Guides</h1>
      <p className="text-base text-ivory-muted leading-relaxed">Plain answers to the questions people actually ask before booking a chauffeur, written so you can act on them without calling anybody.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="grid grid-cols-1 md:grid-cols-2 gap-5"><Link href="/blog/what-is-black-car-service" className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-3">
  <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">Guide</span>
  <h2 className="font-display text-2xl font-semibold">What Is Black Car Service?</h2>
  <p className="text-sm text-charcoal-muted leading-relaxed">Where the name comes from, what the booking actually includes, and the four phrases that all mean the same thing.</p>
  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-1">Read &rarr;</span></Link></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-4">
  <h2 className="font-display text-3xl font-semibold text-ivory">Being written next</h2>
  <ul className="flex flex-col gap-2 mt-2"><li className="flex gap-2 text-sm text-ivory-muted"><span className="text-champagne" aria-hidden="true">&bull;</span>How much does a black car service cost?</li><li className="flex gap-2 text-sm text-ivory-muted"><span className="text-champagne" aria-hidden="true">&bull;</span>Do you tip a chauffeur?</li><li className="flex gap-2 text-sm text-ivory-muted"><span className="text-champagne" aria-hidden="true">&bull;</span>Black car service vs Uber</li><li className="flex gap-2 text-sm text-ivory-muted"><span className="text-champagne" aria-hidden="true">&bull;</span>Car service with a car seat</li><li className="flex gap-2 text-sm text-ivory-muted"><span className="text-champagne" aria-hidden="true">&bull;</span>Limo vs party bus</li><li className="flex gap-2 text-sm text-ivory-muted"><span className="text-champagne" aria-hidden="true">&bull;</span>Meet and greet airport service, explained</li><li className="flex gap-2 text-sm text-ivory-muted"><span className="text-champagne" aria-hidden="true">&bull;</span>How early should you book an airport car service?</li></ul>
  <p className="text-sm text-ivory-muted leading-relaxed mt-2">If there is something you wanted answered before booking and it is not here, <Link href="/contact" className="text-champagne hover:underline">tell us</Link> and it goes to the top of the list.</p></div></div></section>
    </>
  );
}
