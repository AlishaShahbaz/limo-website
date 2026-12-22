import Link from 'next/link';

/* Renders its own full-width band in the header's colour, so the trail reads
   as part of the site header rather than a stray light strip between the
   header and a dark hero.

   The matching BreadcrumbList schema is generated from the same `trail` array
   in lib/schema.js, so the two can never drift apart. */
export default function Breadcrumb({ trail }) {
  if (!trail || trail.length === 0) return null;

  return (
    <div className="bg-obsidian border-b border-obsidian-border">
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-6 lg:px-12 py-3 text-xs"
      >
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={item.name} className="flex items-center gap-2">
                {item.href && !last ? (
                  <Link
                    href={item.href}
                    className="text-ivory-muted hover:text-champagne transition-colors"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span
                    className={last ? 'text-ivory' : 'text-ivory-muted'}
                    aria-current={last ? 'page' : undefined}
                  >
                    {item.name}
                  </span>
                )}
                {!last && (
                  <span className="text-obsidian-border select-none" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
