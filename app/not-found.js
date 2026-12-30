import Link from 'next/link';
import { cityLinks } from '@/lib/cities';
import { serviceLinks } from '@/lib/site';

/* ============================================================================
   404 PAGE

   Next ships a bare default - white screen, one line of text, no header, no
   footer, no way back. Anyone who mistypes a URL or follows an old link ends
   up stranded there, and so does anyone Google sends to a page that has
   moved. This replaces it with the site's own shell and the links a lost
   visitor actually wants: the five cities, the services, and a quote.

   It renders inside app/layout.js, so the header and footer come with it.
   Next sets HTTP 404 on this page by itself; nothing here should change
   that, and nothing here should be added to the sitemap.
   ========================================================================= */

export const metadata = {
  title: 'Page Not Found | Bellcourt Limo',
  description:
    'That page does not exist. Find your city, browse the chauffeur services, or get a flat-rate quote for an airport transfer or hourly charter.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <section className="bg-obsidian py-16 lg:py-24 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
              404
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              That page doesn&rsquo;t exist
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">
              The address may have been mistyped, or the page may have moved. Everything the site
              has is below.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Get a flat rate
              </Link>
              <Link
                href="/"
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Back to the homepage
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian border-t border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">Cities we cover</h2>
            <ul className="flex flex-col gap-2">
              {cityLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-base text-ivory-muted hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-semibold text-ivory">Services</h2>
            <ul className="flex flex-col gap-2">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-base text-ivory-muted hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
