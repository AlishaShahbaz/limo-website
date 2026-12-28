import Link from 'next/link';
import { site, serviceLinks, companyLinks } from '@/lib/site';
import { cityLinks } from '@/lib/cities';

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
