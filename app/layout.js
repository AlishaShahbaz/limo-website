/* Fonts are SELF-HOSTED, not pulled from fonts.googleapis.com.

   The <link rel="stylesheet"> to Google Fonts that used to sit in <head> was
   render-blocking: Lighthouse measured 650ms of element render delay against
   an LCP of 3.1s on mobile, while the hero image itself needed only 110ms to
   find, fetch and decode. The browser could not paint until a stylesheet on
   somebody else's domain had been resolved, connected to and parsed.

   These imports are the same two families, latin subset only, shipped as
   woff2 in the repo's own bundle and served from our own domain. Same design,
   no third-party round trip. Only the weights the site actually uses are
   imported - adding one here adds a file to the bundle. */
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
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
