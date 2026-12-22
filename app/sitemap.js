import { site } from '@/lib/site';
import { cities } from '@/lib/cities';

/* Generated from the routes that actually exist. Adding a city to
   lib/cities.js adds it here with nothing else to edit. */
export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/services/airport-transfers', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/services/corporate-car-service', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/services/hourly-charter', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services/sprinter-van-service', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services/wedding-limo-service', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services/events-nights-out', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services/group-shuttles', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services/city-to-city', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/airports', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/cities', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/fleet', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/booking', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/blog', priority: 0.6, changeFrequency: 'weekly' },
    { path: '/blog/what-is-black-car-service', priority: 0.6, changeFrequency: 'yearly' },
  ];

  const cityRoutes = cities.flatMap((c) => {
    const base = `/${c.stateSlug}/${c.citySlug}`;
    const rows = [{ path: base, priority: 0.9, changeFrequency: 'monthly' }];
    if (c.airport.hasPage) {
      rows.push({
        path: `${base}/airport-car-service`,
        priority: 0.8,
        changeFrequency: 'monthly',
      });
    }
    return rows;
  });

  return [...staticRoutes, ...cityRoutes].map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
