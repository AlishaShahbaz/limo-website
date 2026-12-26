import { site } from './site';

/* ============================================================================
   STRUCTURED DATA

   Deliberately NOT used here:
     - LocalBusiness  — needs a real street address in the service area.
     - AggregateRating — needs real, collected reviews. Inventing either is a
       manual-action risk, not a shortcut.
   ========================================================================= */

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: site.description,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/opengraph-image.png`,
      width: 1200,
      height: 630,
    },
    /* sameAs is deliberately absent. It links the brand to its profiles
       elsewhere, and there are none yet. Listing a profile that does not
       exist would be a fabricated claim, so this goes in the day the first
       real LinkedIn, Trustpilot or directory page is live. */
    /* telephone is spread in only when one exists. An empty or placeholder
       phone in structured data is a wrong fact published in the machine-
       readable layer, which is the worst place to put one. */
    ...(site.phone ? { telephone: site.phone } : {}),
    email: site.email,
    contactPoint: {
      '@type': 'ContactPoint',
      ...(site.phone ? { telephone: site.phone } : {}),
      email: site.email,
      contactType: 'Reservations',
      availableLanguage: ['English'],
    },
  };
}

export function webSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { '@id': `${site.url}/#organization` },
  };
}

/* `trail` is the same array the visible Breadcrumb renders. */
export function breadcrumbSchema(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: `${site.url}${item.href}` } : {}),
    })),
  };
}

export function serviceSchema({ name, description, areaServed, url }) {
  return {
    '@type': 'Service',
    name,
    description,
    serviceType: 'Chauffeur service',
    provider: { '@id': `${site.url}/#organization` },
    ...(areaServed ? { areaServed } : {}),
    ...(url ? { url: `${site.url}${url}` } : {}),
  };
}

/* Built only from question/answer pairs that are genuinely on the page.
   FAQ rich results ended in 2026; this stays for answer engines. */
export function faqSchema(faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/* Wraps whatever a page passes into one @graph, so each page emits exactly
   one JSON-LD block. */
/* BlogPosting for an article.

   datePublished and dateModified are passed in from the article's own data
   rather than generated, so the site cannot claim a freshness it does not
   have. The author is the organization, which is honest while no named
   writer is credited on the page - and the moment one is, this should
   become a Person. */
export function blogPostingSchema({ headline, description, url, datePublished, dateModified, image }) {
  return {
    '@type': 'BlogPosting',
    '@id': `${site.url}${url}#article`,
    headline,
    description,
    url: `${site.url}${url}`,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${site.url}${url}` },
    ...(image ? { image: `${site.url}${image}` } : {}),
  };
}

export function graph(...nodes) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean),
  };
}
