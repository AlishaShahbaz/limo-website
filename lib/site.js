/* ============================================================================
   SITE CONFIG  —  THE ONLY PLACE THESE VALUES ARE WRITTEN

   Change a value here and it updates across every page, the schema, the
   sitemap and robots.txt at once.

   BEFORE LAUNCH, replace each PLACEHOLDER below:
   ========================================================================= */

export const site = {
  // PLACEHOLDER — the real domain, no trailing slash
  url: 'https://example.com',

  // PLACEHOLDER — the real trading name
  name: 'Aurelia Limo',
  tagline: 'Premier Chauffeur',

  // PLACEHOLDER — the real reservations number
  phone: '(615) 555-0100',
  phoneHref: 'tel:+16155550100',

  // PLACEHOLDER — the real reservations inbox
  email: 'booking@aurelialimo.com',

  description:
    'Private black car and chauffeur service in Philadelphia, Tampa, Nashville, Charlotte and Austin. Flat rates agreed before you book, flight-tracked airport runs.',
};

/* Navigation — edit once, both the header and the footer follow. */
export const primaryNav = [
  { href: '/services', label: 'Services' },
  { href: '/cities', label: 'Cities' },
  { href: '/airports', label: 'Airports' },
  { href: '/fleet', label: 'Fleet' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const serviceLinks = [
  { href: '/services/airport-transfers', label: 'Airport Transfers' },
  { href: '/services/corporate-car-service', label: 'Corporate Car Service' },
  { href: '/services/hourly-charter', label: 'Hourly Charter' },
  { href: '/services/sprinter-van-service', label: 'Sprinter Van Service' },
  { href: '/services/wedding-limo-service', label: 'Wedding Limo Service' },
  { href: '/services/events-nights-out', label: 'Events & Nights Out' },
  { href: '/services/group-shuttles', label: 'Group Shuttles' },
  { href: '/services/city-to-city', label: 'City-to-City Rides' },
];

export const companyLinks = [
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/fleet', label: 'Fleet' },
];
