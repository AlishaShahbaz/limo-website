# Limo website

Black car and chauffeur booking site. Built from a Google Stitch design draft
("Aurelia Chauffeur"), with the fabricated content stripped out.

**Status:** design draft. Not ready to publish — see *Before launch* below.

---

## What is here

```
index.html                  Homepage — booking widget, fare calculator, services,
                            fleet, how it works, cities, FAQ
pages/airport-transfers.html
pages/booking.html          Checkout and confirmation flow
pages/cities.html           City and airport directory
pages/corporate-events.html Corporate roadshows and weddings
pages/fleet.html            Fleet and cabin showcase
pages/ride-tracking.html    Live ride tracking and chauffeur profile
assets/js/rate-card.js      ⚠️ Every price on the site comes from this one file
docs/design-system.md       Colours, type scale, spacing, components
```

Styling is Tailwind via CDN. Fonts are Cormorant Garamond (display) and
Plus Jakarta Sans (UI), loaded from Google Fonts. No build step — open
`index.html` in a browser.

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
All of it has been taken out or replaced:

| Removed | Why |
|---|---|
| "Rated 4.9 / 5 · Verified Reviews" badges | There are no reviews yet. Publishing a rating you do not have is a fake review claim. |
| Live dispatch ticker (`JFK → MIDTOWN · FLIGHT UA842 TRACKED`) | Fabricated live telemetry. No rides are running. Replaced with a static strip of true statements. |
| "25+ metro hubs", "25+ major cities" | The real number is three. |
| "Every chauffeur passes FBI fingerprinting, commercial DOT checks, and diplomatic protocol training" | Unverifiable claim about vetting that has not happened. Replaced with what an operator can actually stand behind. |
| Chauffeur "Marcus Vance", plate `AUR-580` | A named person and plate presented as a real assignment. Now a clearly generic example. |
| Phone number `(571) 578-0000` | **This is Genius Limo's real published number**, copied into the draft by Stitch. Replaced with a placeholder. |
| All prices (`$95`, `$240`, `$295`, `+$35` …) | Invented by the design tool. Moved into `assets/js/rate-card.js` as clearly flagged placeholders. |

---

## Before launch

Work through these. The first four are blockers.

1. **Replace every rate.** Open `assets/js/rate-card.js`, get real costs from
   your operator partner, add your margin, then set `ready: true`. Nothing
   else needs editing — every price on every page reads from that file.

2. **Replace the images.** All photography currently points at
   `lh3.googleusercontent.com/aida/…`, which are Stitch's generated images on
   Google's CDN. Those URLs will stop working and their commercial licensing is
   not established. Shoot or license your own, put them in `assets/img/`, and
   repoint every `<img src>`.

3. **Replace the brand.** The draft is branded "Aurelia Limo". Swap the name,
   logo mark and `booking@aurelialimo.com` once the real name is registered.

4. **Replace the phone number.** `(615) 555-0100` is a placeholder in the
   reserved-for-fiction `555-01xx` range. Use a real line that is answered 24/7.

5. Confirm the commercial insurance figure in `rate-card.js` against your
   operator's certificate of insurance.

6. Add the policy pages the footer links to: cancellation, terms, privacy,
   operator insurance.

7. Add `Organization` and `Service` schema. Do **not** add `LocalBusiness`
   schema or `AggregateRating` until there is a real address and real reviews.

---

## Notes

- There is an unused private repo on this account called
  `limo-website-test-delete-me`, created while checking access. It can be
  deleted from GitHub.
- Tailwind is loaded from a CDN, which is fine for a draft. Compile it before
  launch so the site is not depending on a third-party script at runtime.
