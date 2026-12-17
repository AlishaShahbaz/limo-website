import Link from 'next/link';

/* Renders the visible trail and nothing else. The matching BreadcrumbList
   schema is generated from the same `trail` array in lib/schema.js, so the
   two can never drift apart. */
export default function Breadcrumb({ trail }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-charcoal-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map((item, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={item.name} className="flex items-center gap-2">
              {item.href && !last ? (
                <Link href={item.href} className="hover:text-charcoal transition-colors">
                  {item.name}
                </Link>
              ) : (
                <span className={last ? 'text-charcoal' : undefined} aria-current={last ? 'page' : undefined}>
                  {item.name}
                </span>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
