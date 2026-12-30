import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { guides } from '@/lib/guides';
import { imageSrc } from '@/lib/images';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Guides | What a Car Service Costs and How to Book One',
  description:
    'Four straight answers with the numbers attached: what an airport transfer costs, hourly limo rates, how we compare with Uber Black, and how far ahead to book.',
  alternates: { canonical: '/guides' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Guides' },
];

export default function GuidesPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />

      <Breadcrumb trail={trail} />

      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Straight answers
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              What it costs, and how booking works
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              Most pages answering these questions give you a range and a quote form. These
              give you the figure. Every number on them is generated from the same rate card
              and the same terms the booking uses, so nothing here can say one thing while
              the checkout says another.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-obsidian py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <ul className="grid gap-4 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="group flex h-full flex-col border border-obsidian-border hover:border-champagne rounded-xl overflow-hidden transition-colors"
                >
                  {/* Rendered only when the photograph exists, so the card is
                      never an empty frame waiting for one. */}
                  {imageSrc('guide', g.slug) && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={imageSrc('guide', g.slug)}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-44 object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  )}
                  <span className="flex flex-col gap-2 p-6">
                    <span className="font-display text-xl font-semibold text-ivory group-hover:text-champagne transition-colors">
                      {g.h1}
                    </span>
                    <span className="text-sm text-ivory-muted leading-relaxed">{g.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-pearl border-y border-pearl-border py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl font-semibold text-charcoal mb-3">
            Looking for a specific journey?
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            Each airport route we have measured has its own page with the fare, the road and
            the terminal pickup point.
          </p>
          <Link
            href="/routes"
            className="inline-block mt-5 bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
          >
            See the routes
          </Link>
        </div>
      </section>
    </>
  );
}
