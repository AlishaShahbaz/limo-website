import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { guides } from '@/lib/guides';
import { graph, breadcrumbSchema } from '@/lib/schema';

/* The title and H1 used to be "Guides", which is what /guides is called.
   Two pages competing for one word helps neither, so this is the blog and
   /guides keeps the guides. */
export const metadata = {
  title: 'Blog | Chauffeur and Black Car Service, Explained',
  description:
    'Articles on how chauffeured travel actually works: what black car service means, how booking runs, and the terms worth knowing before you pay for one.',
  alternates: { canonical: '/blog' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Blog' },
];

const posts = [
  {
    href: '/blog/what-is-black-car-service',
    kicker: 'Explainer',
    title: 'What Is Black Car Service?',
    blurb:
      'Where the name comes from, what the booking actually includes, and the four phrases that all mean the same thing.',
  },
];

/* These were listed as "being written next" while three of them were already
   live in /guides. Anything written now links to the page instead. */
const answeredInGuides = [
  { q: 'How much does an airport car service cost?', slug: 'airport-car-service-cost' },
  { q: 'How much does a limo cost per hour?', slug: 'limo-cost-per-hour' },
  { q: 'Black car service or Uber Black?', slug: 'black-car-service-vs-uber-black' },
  { q: 'How far in advance should you book?', slug: 'how-far-in-advance-to-book' },
];

const stillToWrite = [
  'Do you tip a chauffeur, when the gratuity is already in the fare?',
  'Car service with a child seat',
  'Limousine or party bus, for the same group',
  'Meet and greet at an airport, explained',
];

export default function BlogPage() {
  const guideTitle = (slug) => {
    const g = guides.find((x) => x.slug === slug);
    return g ? g.h1 : slug;
  };

  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
      <Breadcrumb trail={trail} />

      <section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Blog
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              Chauffeured travel, explained
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              Plain answers to the questions people actually ask before booking a chauffeur,
              written so you can act on them without calling anybody. Anything with a number
              in the answer lives in the{' '}
              <Link href="/guides" className="text-champagne hover:underline">
                guides
              </Link>
              , where the figures are generated from the same rate card the booking uses.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Get a flat rate
              </Link>
              <Link
                href="/contact"
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-charcoal mb-6">Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {posts.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="bg-pearl-card border border-pearl-border rounded-2xl p-7 card-hover-lift flex flex-col gap-3"
              >
                <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">
                  {p.kicker}
                </span>
                <span className="font-display text-2xl font-semibold">{p.title}</span>
                <span className="text-sm text-charcoal-muted leading-relaxed">{p.blurb}</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mt-1">
                  Read &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold text-ivory mb-3">
                Already answered, with the numbers
              </h2>
              <p className="text-base text-ivory-muted leading-relaxed mb-5">
                These four come up most often, and each has a page of its own rather than a
                paragraph here.
              </p>
              <ul className="flex flex-col gap-3">
                {answeredInGuides.map((a) => (
                  <li key={a.slug} className="border-l-2 border-champagne pl-4">
                    <Link
                      href={`/guides/${a.slug}`}
                      className="block font-semibold text-ivory hover:text-champagne transition-colors text-sm"
                    >
                      {a.q}
                    </Link>
                    <span className="block text-sm text-ivory-muted leading-relaxed mt-0.5">
                      {guideTitle(a.slug)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-3xl font-semibold text-ivory mb-3">
                Being written next
              </h2>
              <p className="text-base text-ivory-muted leading-relaxed mb-5">
                Four that are not covered anywhere on the site yet. They go up as they are
                written, not as placeholders.
              </p>
              <ul className="flex flex-col gap-2">
                {stillToWrite.map((t) => (
                  <li key={t} className="flex gap-2 text-sm text-ivory-muted leading-relaxed">
                    <span className="text-champagne shrink-0" aria-hidden="true">
                      &bull;
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-ivory-muted leading-relaxed mt-5">
                If there is something you wanted answered before booking and it is not here,{' '}
                <Link href="/contact" className="text-champagne hover:underline">
                  tell us
                </Link>{' '}
                and it goes to the top of the list.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
