import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Schema from '@/components/Schema';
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
    default: `${site.name} — Premier Black Car & Limo Service`,
  },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Organization and WebSite sit in the layout, so they are on every
            page and cannot be dropped by a page rewrite. */}
        <Schema data={graph(organizationSchema(), webSiteSchema())} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
