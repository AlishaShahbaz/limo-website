/* ============================================================================
   SITE CONFIG  —  THE ONLY PLACE THESE VALUES ARE WRITTEN

   Change a value here and it updates across every page, the schema, the
   sitemap and robots.txt at once.

   BEFORE LAUNCH, replace each PLACEHOLDER below:
   ========================================================================= */

export const site = {
  /* THE CANONICAL DOMAIN, no trailing slash. The sitemap, robots.txt, every
     canonical tag, every schema block and the vercel.app redirect in
     next.config.mjs are all built from this one line.

     WHY www AND NOT THE BARE DOMAIN. Google treats the two as equal - asked
     directly which is better, John Mueller answered "neither, they are both
     the same for Google" - so this came down to hosting. Vercel recommends
     www as the primary domain because it runs on a CNAME, which lets them
     route traffic freely, where an apex domain needs an A record pinned to a
     fixed IP. It is also what the site was already serving, so choosing it
     meant no DNS change and no risk. Chrome hides the www in the address bar
     anyway.

     What matters far more than which one: only one of them is ever named.
     The bare domain 301s to this one, and nothing on the site should ever
     print the other. */
  url: 'https://www.bellcourtlimo.com',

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

  /* OFFICIAL PROFILES ELSEWHERE — these feed schema.org sameAs, which is how
     Google and the AI assistants tie this domain to the same brand on other
     sites. Only add a URL after opening it and seeing the live profile: a
     sameAs pointing at a page that does not exist is a fabricated claim in
     the machine-readable layer, which is the worst place to put one. */
  profiles: [
    { name: 'Facebook', href: 'https://www.facebook.com/bellcourtlimo' },
    { name: 'Instagram', href: 'https://www.instagram.com/bellcourtlimo' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/bellcourtlimo' },
    { name: 'YouTube', href: 'https://www.youtube.com/@thebellcourtlimo' },
    { name: 'Pinterest', href: 'https://www.pinterest.com/bellcourtlimo' },
  ],

  /* GOOGLE ANALYTICS 4 — the Measurement ID of the "Bellcourt Limo Website"
     web stream (property "Bellcourt Limo", account alishahgill123@gmail.com).

     Set to null to take analytics off the whole site: the script stops being
     rendered and nothing else needs editing. Nothing is loaded in local
     development either, so dev page views never pollute the reports. */
  gaId: 'G-RLWCXX7BFY',
};

/* Navigation — edit once, both the header and the footer follow. */
export const primaryNav = [
  { href: '/services', label: 'Services' },
  { href: '/cities', label: 'Cities' },
  { href: '/all-airports', label: 'Airports' },
  { href: '/routes', label: 'Routes' },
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
  { href: '/guides', label: 'Guides' },
  { href: '/contact', label: 'Contact' },
  { href: '/fleet', label: 'Fleet' },
  { href: '/terms', label: 'Terms' },
];
