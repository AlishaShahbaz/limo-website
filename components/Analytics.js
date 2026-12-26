import { site } from '@/lib/site';

/* GOOGLE ANALYTICS 4
   ------------------
   Renders nothing at all unless site.gaId is set AND we are in production.
   That second condition matters: without it every `next dev` page load would
   be counted as a real visit, and the first weeks of data - the weeks that
   tell us whether the SEO work is landing - would be mostly us.

   WHY PLAIN <script> AND NOT next/script. With next/script and
   strategy="afterInteractive" the inline gtag('config') call is injected by
   React after hydration, so it is absent from the server HTML - it works,
   but nothing we can check with curl proves it, and a hydration error would
   silently take analytics down. These two tags are Google's own snippet and
   are in the HTML of every page, verifiable from the command line.

   async on the loader means it never blocks rendering, and the inline block
   defines dataLayer during HTML parse, so dataLayer always exists by the
   time the async file executes - whichever order they finish in.

   Client-side route changes are counted by GA4 enhanced measurement, which
   fires a page_view on browser history events; it is on for this stream. */
export default function Analytics() {
  if (!site.gaId || process.env.NODE_ENV !== 'production') return null;

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${site.gaId}');`,
        }}
      />
    </>
  );
}
