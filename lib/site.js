/* ============================================================================
   SITE CONFIG  —  THE ONLY PLACE THESE VALUES ARE WRITTEN

   Change a value here and it updates across every page, the schema, the
   sitemap and robots.txt at once.

   BEFORE LAUNCH, replace each PLACEHOLDER below:
   ========================================================================= */

export const site = {
  // The canonical domain, no trailing slash. The sitemap, robots.txt, every
  // canonical tag and every schema block are built from this one line.
  url: 'https://bellcourtlimo.com',

  name: 'Bellcourt Limo',
  tagline: 'Premier Chauffeur',

  /* NO PHONE NUMBER YET.

     The site carried (615) 555-0100, which is inside the 555-01xx range
     reserved for fiction — it can never connect to anybody. Rather than
     advertise a number that does not ring, the whole site drops the phone
     while this is null: the header and footer hide their call links, the
     schema omits telephone, and everything that offered a call now offers
     email instead.

     TO BRING IT BACK: set both lines to the real number and nothing else
     needs editing. Every call link, button and schema field reappears.
       phone: '(615) 555-0100',
       phoneHref: 'tel:+16155550100', */
  phone: null,
  phoneHref: null,

  // PLACEHOLDER — the mailbox has to exist before this is advertised.
  email: 'booking@bellcourtlimo.com',

  description:
    'Private black car and chauffeur service in Philadelphia, Tampa, Nashville, Charlotte and Austin. Flat rates agreed before you book, flight-tracked airport runs.',
};

/* Navigation — edit once, both the header and the footer follow. */
export const primaryNav = [
  { href: '/services', label: 'Services' },
  { href: '/cities', label: 'Cities' },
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
];

export const companyLinks = [
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/fleet', label: 'Fleet' },
  { href: '/terms', label: 'Terms' },
];
