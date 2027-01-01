import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Schema from '@/components/Schema';
import Analytics from '@/components/Analytics';
import { site } from '@/lib/site';
import { graph, organizationSchema, webSiteSchema } from '@/lib/schema';

export const metadata = {
  metadataBase: new URL(site.url),
  /* No title template. Page titles are written complete, 42-54 characters,
     which is where Google stops showing them. A template appending the brand
     pushed every page past 65, and the brand is the first thing truncated —
     so it cost keywords and showed nothing. Two pages also carried the brand
     already and ended up saying it twice. */
  title: {
    default: `${site.name} | Premier Black Car & Chauffeur Service`,
  },
  description: site.description,
  /* NO alternates.canonical HERE.

     A canonical set on the layout is inherited by every page that does not
     set its own - so the five booking funnel steps and the 404, none of
     which declare one, were all telling Google their canonical was the
     homepage while ALSO carrying noindex. Google warns against exactly that
     pairing: a noindex page that canonicalises to another URL can push the
     noindex onto the target, and the target here was the homepage.

     The homepage sets its own canonical in app/page.js, so nothing is lost.
     A page with no canonical is safe; a page with the wrong one is not. */
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
  /* Site-verification tags. Each one proves to a platform that we control
     this domain; they render as <meta> in the head of every page and must
     not be removed, or the claim is revoked on the next re-check.
       p:domain_verify — Pinterest, claimed 1 Jan 2027. */
  other: {
    'p:domain_verify': '5ac7b97ab25bbf5d73cff0addd7cf4ef',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Organization and WebSite sit in the layout, so they are on every
            page and cannot be dropped by a page rewrite. */}
        <Schema data={graph(organizationSchema(), webSiteSchema())} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
