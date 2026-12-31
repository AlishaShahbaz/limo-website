import Link from 'next/link';
import { site, serviceLinks, companyLinks } from '@/lib/site';
import { cityLinks } from '@/lib/cities';

/* The brand's profiles elsewhere. The same list drives schema.org sameAs in
   lib/schema.js, so a profile is never shown here without also being declared
   to search engines, and never declared without being visible to a reader.
   Glyphs are inline because Icon.js carries UI icons, not brand marks, and
   these two are the only ones the site needs. */
const MARKS = {
  Facebook:
    'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z',
  Instagram:
    'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07Zm0 5.68a4.16 4.16 0 1 0 0 8.32 4.16 4.16 0 0 0 0-8.32Zm0 6.86a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Zm5.3-7.02a.97.97 0 1 1-1.94 0 .97.97 0 0 1 1.94 0Z',
};

function Profiles() {
  if (!site.profiles?.length) return null;
  return (
    <div className="flex items-center gap-3 pt-1">
      {site.profiles.map((p) => (
        <a
          key={p.href}
          href={p.href}
          target="_blank"
          rel="noopener"
          aria-label={`${site.name} on ${p.name}`}
          title={`${site.name} on ${p.name}`}
          className="text-ivory-muted hover:text-champagne transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            <path d={MARKS[p.name]} />
          </svg>
        </a>
      ))}
    </div>
  );
}

function LinkColumn({ heading, links }) {
  return (
    <div className="flex flex-col gap-2 text-xs text-ivory-muted">
      <span className="font-bold uppercase tracking-wider text-ivory mb-1">{heading}</span>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="hover:text-ivory transition-colors">
          {l.label}
        </Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-obsidian-border py-14 text-ivory mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 pb-10 border-b border-obsidian-border">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
            {/* Same logo as the header - the footer sits on the same
                #090C11. self-start matters: the parent is a flex column,
                which defaults to align-items:stretch and would otherwise
                pull the image to the full column width and squash it. */}
            <img
              src="/images/logo.png"
              alt={site.name}
              width={727}
              height={220}
              className="h-11 w-auto self-start"
            />
            <p className="text-xs text-ivory-muted leading-relaxed">
              Reservations and dispatch, 24 hours.
            </p>
            <span className="text-xs text-ivory-muted">Licensed &amp; insured operators</span>
            <Profiles />
          </div>

          <LinkColumn heading="Services" links={serviceLinks} />
          <LinkColumn heading="Cities" links={cityLinks} />
          <LinkColumn heading="Company" links={companyLinks} />

          <div className="flex flex-col gap-2 text-xs text-ivory-muted">
            <span className="font-bold uppercase tracking-wider text-ivory mb-1">Reservations</span>
            {site.phone && (
              <a
                href={site.phoneHref}
                className="text-ivory font-semibold tabular-nums hover:text-champagne"
              >
                {site.phone}
              </a>
            )}
            <a href={`mailto:${site.email}`} className="hover:text-ivory">
              {site.email}
            </a>
          </div>
        </div>

        <div className="pt-8 text-xs text-ivory-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
