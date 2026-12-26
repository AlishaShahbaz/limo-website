# Limo website

Black car and chauffeur booking site, trading as **Bellcourt Limo**. Built
from a Google Stitch design draft (which carried the placeholder name "Aurelia
Chauffeur"), rebuilt on Next.js with the fabricated content stripped out.

The trading name lives in one place, `lib/site.js`. Change it there and the
header mark, every page title, the footer, the schema and the booking funnel
all follow.

**Status:** pre-launch. Not ready to publish — see *Before launch* below.

---

## Stack

| | |
|---|---|
| Framework | Next.js 15, App Router, plain JavaScript |
| Styling | Tailwind CSS 3, compiled (no CDN) |
| Rendering | Every page prerendered to static HTML at build time |
| Hosting | Vercel (detects Next.js automatically — no `vercel.json` needed) |

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; prints the route table
```

---

## Where things live

```
lib/site.js            Brand, domain, phone, email, nav. ⚠️ Change these ONCE here.
lib/cities.js          One entry per city. Adding a city = adding an object.
lib/rate-card.js       ⚠️ Every price on the site comes from this one file.
lib/schema.js          JSON-LD builders. No LocalBusiness, no AggregateRating.

components/Header.js   Site header + mobile menu
components/Footer.js   Footer, links read from lib/site.js and lib/cities.js
components/Breadcrumb.js
components/Faq.js      Renders the questions that feed FAQPage schema
components/Schema.js   Emits one JSON-LD block per page

app/layout.js          Fonts, header, footer, Organization + WebSite schema
app/page.js            Homepage
app/[state]/[city]/    City pages, generated from lib/cities.js
app/services/…         Five service pages
app/sitemap.js         Sitemap, generated from real routes
app/robots.js          robots.txt, generated

docs/design-system.md  Colours, type scale, spacing, components
docs/url-structure.md  URL conventions
docs/parked-*.html     Archived draft sections, not served
```

### Why this shape

The previous version repeated the header, footer, Tailwind config and schema
in all 21 HTML files. One restructure silently dropped the JSON-LD from every
page and left five pages with no breadcrumb, because each file had to be
edited by hand. The chrome and the schema now come from one place each, so
that class of bug cannot recur.

---

## URL structure

City pages are state-first: `/pennsylvania/philadelphia`, `/florida/tampa`.
There are deliberately **no** `/pennsylvania` hub pages — a hub for a single
city would be a near-duplicate of that city's page. Add hubs once a state has
three or four cities.

---

## Design system, in short

| | |
|---|---|
| Ground | Obsidian `#0C0E12` |
| Elevated surface | `#1A1F29` |
| Accent | Champagne gold `#D4AF37` |
| Light sections | Warm pearl `#F8F7F4` |
| Display type | Cormorant Garamond |
| UI type | Plus Jakarta Sans |
| Corners | 8–16px, pills for badges |

---

## What was removed from the Stitch draft, and why

The draft looked finished but contained claims that cannot go on a live site.

| Removed | Why |
|---|---|
| "Rated 4.9 / 5 · Verified Reviews" badges | There are no reviews yet. Publishing a rating you do not have is a fake review claim. |
| Live dispatch ticker (`JFK → MIDTOWN · FLIGHT UA842 TRACKED`) | Fabricated live telemetry. No rides are running. |
| "25+ metro hubs", "25+ major cities" | The real number is five. |
| "Every chauffeur passes FBI fingerprinting, commercial DOT checks, and diplomatic protocol training" | Unverifiable claim about vetting that has not happened. |
| Chauffeur "Marcus Vance", plate `AUR-580` | A named person and plate presented as a real assignment. |
| Phone number `(571) 578-0000` | **This is Genius Limo's real published number**, copied into the draft by Stitch. Replaced with a placeholder. |
| All prices (`$95`, `$240`, `$295`, `+$35` …) | Invented by the design tool. Moved into `lib/rate-card.js` as flagged placeholders. |
| Coverage of Los Angeles, Miami, Chicago, San Francisco, New York, Washington DC | Eleven cities claimed, five actually planned. Found during the Next.js migration. |
| Six "confirmed flat-rate corridors" (JFK→Manhattan, LAX→Beverly Hills, …) | Routes in cities with no operator and no page. |
| "Direct ramp-side coordination with Signature, Atlantic, or Jet Aviation FBOs" | Named real aviation companies as partners. No such arrangement exists. |
| `Washington Dulles (BNA)` | Factually wrong: BNA is Nashville, Dulles is IAD. Appeared in four files. |

## Interactive parts the rebuild left dead, and the fixes

The Stitch draft's interactivity lived in inline scripts. Moving to Next.js
dropped them, and the markup they drove kept looking functional.

| What looked fine | What it actually did | Fix |
|---|---|---|
| "Calculate instant fare" — the homepage's main call to action | Linked to `#rate-calculator`, an anchor that does not exist anywhere on the site. Clicking it did nothing. | Now a real submit button |
| Both quote forms | Carried `onsubmit="return false"`, which React does not recognise, so submitting reloaded the page and lost everything typed | `components/QuoteForm.js` |
| Guests and bags steppers | `+` and `−` were wired to the removed script; the number never changed | `components/Stepper.js` |
| City search on `/cities` | Wired to the removed script; typing did nothing and the empty state never showed | `components/CityFinder.js` |
| City cards on `/cities` | All five linked to `/pennsylvania/philadelphia` and read "Philadelphia car service" | Driven by `lib/cities.js` |
| 21 price placeholders | Filled by the removed rate-card script, so they rendered a bare dash forever | `components/Rate.js` |

The lesson for future checks: verifying that links resolve is not the same as
verifying they point at the right page, and markup that renders is not the
same as markup that works.

---

## Before launch

Blockers first.

1. **Buy the domain and set the real contact details.** `lib/site.js` still
   holds `https://example.com`, `(615) 555-0100` (the reserved-for-fiction
   `555-01xx` range) and `booking@bellcourtlimo.com`, which is a guess at the
   domain rather than a mailbox that exists. The sitemap, robots.txt and every
   schema block read the URL from that file.

2. **Give each city page its own content.** The five city pages still share one
   template with the city name swapped. Google treats swap-the-name pages as
   scaled content. Each needs its own routes, drive times, events and local
   detail before the site is pushed in search. Philadelphia and Nashville have
   researched material to work from; Austin, Tampa and Charlotte do not.

3. **Check the figures on `/terms`.** Waiting times, the three cancellation
   windows and the no-show rule are in one `POLICY` object at the top of
   `app/terms/page.js`. They are the common US ground-transport terms and sit
   close to what competitors publish, but a term the operator has not agreed to
   is a term that cannot be enforced. The authorization step asks people to
   accept this page, so it has to be true.

4. **Connect Stripe when ready.** Two environment variables in Vercel, no code
   change: `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`. Until
   both are set, `/booking/payment` says card payment is not switched on and
   sends the booking as a request. See `app/api/payment-intent/route.js`.

Done already, for the record: the rate card carries real prices benchmarked
against three competitors (`lib/rate-card.js`, `ready: true`), and the Stitch
images on Google's CDN have all been replaced with supplied photography in
`public/images/`.

5. Confirm the commercial insurance figure in `lib/rate-card.js` against the
   operator's certificate of insurance.

6. Confirm or remove the wait-time promises (30 min domestic, 60 min
   international) — these depend on the operator agreement.

7. Add the policy pages the footer links to: cancellation, terms, privacy,
   operator insurance.

8. **Build the booking backend.** There isn't one. The quote forms on the
   homepage and the corporate page now explain that on submit and give the
   phone and email, which is honest but is not a booking system. When a
   backend exists, post the form data in `components/QuoteForm.js` and replace
   the notice with a real confirmation.

---

## Notes

- There is an unused private repo on this account called
  `limo-website-test-delete-me`, created while checking access. It can be
  deleted from GitHub.
- Fonts load from Google Fonts via `<link>`. Switching to `next/font` would
  self-host them and remove a render-blocking request; point the
  `--font-display` / `--font-sans` variables in `app/globals.css` at it.
