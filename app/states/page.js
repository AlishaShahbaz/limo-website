import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { cities } from '@/lib/cities';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'States We Serve | Aurelia Limo',
  description: 'Browse Aurelia Limo city and airport service markets by state: Pennsylvania, Florida, Tennessee, North Carolina and Texas.',
  alternates: { canonical: '/states' },
};
const trail = [{ name: 'Home', href: '/' }, { name: 'States' }];

export default function StatesPage() {
  const states = [...new Map(cities.map((c) => [c.stateSlug, { slug: c.stateSlug, name: c.stateName, abbr: c.stateAbbr }])).values()];
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
      <Breadcrumb trail={trail} />
      <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5">
          <span className="text-xs font-bold uppercase tracking-widest text-champagne">Coverage by state</span>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Local destinations. One familiar standard.</h1>
          <p className="text-base text-ivory-muted leading-relaxed">Browse the five states currently represented in the Aurelia city directory. Each state card links to the city and airport information that is actually published for that market.</p>
        </div>
      </section>
      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {states.map((s) => {
              const stateCities = cities.filter((c) => c.stateSlug === s.slug);
              return (
                <article key={s.slug} className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-4">
                  <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">State service area</span><span className="text-sm font-bold text-charcoal">{s.abbr}</span></div>
                  <h2 className="font-display text-3xl font-semibold">{s.name}</h2>
                  <div className="flex flex-col gap-3">
                    {stateCities.map((c) => <div key={c.citySlug} className="border-t border-pearl-border pt-3"><p className="font-semibold text-charcoal">{c.cityName}</p><p className="text-xs text-charcoal-muted mt-1">{c.airport.name} ({c.airport.code})</p><div className="flex gap-4 mt-2 text-xs font-semibold"><Link href={`/${c.stateSlug}/${c.citySlug}`} className="hover:text-champagne">City guide →</Link><Link href={`/${c.stateSlug}/${c.citySlug}/airport-car-service`} className="hover:text-champagne">Airport guide →</Link></div></div>)}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="text-xs text-charcoal-muted mt-8 max-w-3xl">A state card does not mean every town or airport in that state is served. The published city and airport pages show the current documented markets; custom addresses require a separate coverage check.</p>
        </div>
      </section>
    </>
  );
}
