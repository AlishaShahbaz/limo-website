import { site } from '@/lib/site';
import { cities } from '@/lib/cities';
import { routes } from '@/lib/routes';
import { guides } from '@/lib/guides';

/* Generated from the routes that actually exist. Adding a city to
   lib/cities.js adds it here with nothing else to edit. */
/* lastModified is a real per-page date, not the build time. Google uses
   lastmod only while the dates are consistently accurate, and a sitemap that
   stamps every URL with today on every deploy tells it nothing. When a page's
   main content genuinely changes, change its date here (or, for a route, its
   `updated` field in lib/routes.js). A header, footer or styling change is
   not a content change and should not move a date. */
export default function sitemap() {
  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' , updated: '2026-12-28' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/services/airport-transfers', priority: 0.9, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/services/corporate-car-service', priority: 0.9, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/services/hourly-charter', priority: 0.8, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/services/sprinter-van-service', priority: 0.8, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/services/wedding-limo-service', priority: 0.8, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/cities', priority: 0.8, changeFrequency: 'monthly' , updated: '2026-12-26' },
    { path: '/routes', priority: 0.8, changeFrequency: 'monthly' , updated: '2026-12-30' },
    { path: '/all-airports', priority: 0.8, changeFrequency: 'monthly' , updated: '2026-12-31' },
    { path: '/guides', priority: 0.8, changeFrequency: 'monthly', updated: '2026-12-30' },
    { path: '/fleet', priority: 0.7, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/booking', priority: 0.7, changeFrequency: 'monthly' , updated: '2026-12-27' },
    { path: '/about', priority: 0.6, changeFrequency: 'yearly' , updated: '2026-12-27' },
    { path: '/contact', priority: 0.6, changeFrequency: 'yearly' , updated: '2026-12-27' },
    { path: '/blog', priority: 0.6, changeFrequency: 'weekly' , updated: '2026-12-26' },
    { path: '/blog/what-is-black-car-service', priority: 0.6, changeFrequency: 'yearly' , updated: '2026-12-26' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' , updated: '2026-12-29' },
  ];

  const cityRoutes = cities.flatMap((c) => {
    const base = `/${c.stateSlug}/${c.citySlug}`;
    const rows = [{ path: base, priority: 0.9, changeFrequency: 'monthly', updated: '2026-12-30' }];
    if (c.airport.hasPage) {
      rows.push({
        path: `${base}/airport-car-service`,
        priority: 0.8,
        changeFrequency: 'monthly',
        updated: '2026-12-27',
      });
    }
    return rows;
  });

  /* One entry per measured route. Adding a route to lib/routes.js adds it
     here with nothing else to edit. */
  const routePages = routes.map((r) => ({
    path: `/routes/${r.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: r.updated,
  }));

  /* One entry per guide. Adding a guide to lib/guides.js adds it here. */
  const guidePages = guides.map((g) => ({
    path: `/guides/${g.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly',
    updated: g.updated,
  }));

  return [...staticRoutes, ...cityRoutes, ...routePages, ...guidePages].map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: new Date(`${r.updated}T12:00:00Z`),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
