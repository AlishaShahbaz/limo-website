import { site } from '@/lib/site';

/* robots.txt, written by hand rather than through Next's `robots.js` export.

   The typed object that `app/robots.js` returns can only emit the directives
   Next knows about - user-agent, allow, disallow, crawl-delay, sitemap, host.
   It has no way to emit `Content-Signal`, which is why this is a route
   handler returning plain text instead. Everything it needs still comes from
   lib/site.js, so the domain is still written in exactly one place.

   WHAT IS DELIBERATE HERE, AND MUST NOT BE "TIDIED":

   1. One permissive `User-agent: *` group, and no named groups at all.
      A named group REPLACES the wildcard rules for that crawler rather than
      adding to them, so the moment somebody adds `User-agent: GPTBot` with a
      single Disallow, that bot stops reading the rules above it. An
      allowlist of good bots is the same trap from the other side: every
      crawler nobody thought of falls outside it. Leave this as one group.

   2. No AI crawler is blocked. The search-discovery bots - OAI-SearchBot,
      PerplexityBot, Claude-SearchBot, Googlebot, Bingbot and the rest - are
      how the site appears in AI answers at all. Blocking one is not privacy,
      it is invisibility.

   3. Content-Signal is a STATED PREFERENCE, not an access control. Crawlers
      that honour it will; the others are not stopped by a text file. Nothing
      private should ever be protected this way - that needs authentication.
      Tamoor chose these three values on 2 Jan 2027:
        search=yes    - appear in search results
        ai-input=yes  - may be read to answer someone's question, which is
                        what earns a citation and sends a visitor back
        ai-train=no   - may not be kept to train a model, which returns
                        nothing to the business
      Note that ai-train=no costs no visibility whatsoever. If he ever
      changes his mind, this file is the only place to edit. */

const BODY = `# ${site.name} - ${site.url}
#
# Content-Signal below states how this site's content may be used.
# search and ai-input are allowed: both send people back here.
# ai-train is not: it returns nothing to the business.
# This is a stated preference, not an access control.

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${site.url}/sitemap.xml
Host: ${site.url}
`;

export function GET() {
  return new Response(BODY, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
