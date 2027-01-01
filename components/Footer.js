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
  Pinterest:
    'M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.17-.11-.95-.2-2.41.04-3.45.22-.94 1.4-5.96 1.4-5.96s-.36-.72-.36-1.78c0-1.67.97-2.91 2.17-2.91 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 4-.28 1.19.6 2.16 1.77 2.16 2.12 0 3.76-2.24 3.76-5.47 0-2.86-2.06-4.86-5-4.86-3.41 0-5.41 2.56-5.41 5.2 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34-.09.38-.29 1.19-.33 1.35-.05.22-.17.27-.4.16-1.5-.7-2.43-2.89-2.43-4.65 0-3.78 2.75-7.26 7.92-7.26 4.16 0 7.39 2.96 7.39 6.92 0 4.13-2.6 7.45-6.22 7.45-1.21 0-2.35-.63-2.74-1.38l-.75 2.84c-.27 1.04-1 2.35-1.49 3.15 1.12.35 2.31.53 3.55.53 6.63 0 12-5.37 12-12S18.63 0 12 0Z',
  LinkedIn:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
  YouTube:
    'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z',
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
