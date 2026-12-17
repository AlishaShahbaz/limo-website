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
    telephone: site.phone,
    email: site.email,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phone,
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
export function graph(...nodes) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean),
  };
}
