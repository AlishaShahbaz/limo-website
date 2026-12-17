# URL structure

Decided 17 December 2026. Every city page lives under its state, as agreed.

```
/                                   Home
/about                              About
/contact                            Contact
/blog                               Guides index
/blog/<post-slug>                   Guide
/services                           Services index
/services/airport-transfers
/services/corporate-car-service
/services/hourly-charter
/services/sprinter-van-service
/services/wedding-limo-service
/fleet                              Fleet
/booking                            Quote and booking
/cities                             All cities
/<state>                            State hub
/<state>/<city>                     City hub  (e.g. /pennsylvania/philadelphia)
/<state>/<city>/<page>              City sub-page (e.g. .../airport-car-service)
```

## Rules

1. **State first, always.** `/pennsylvania/philadelphia`, never `/philadelphia`.
   States are spelled out and hyphenated: `/north-carolina/charlotte`.
2. **No `.html` in any link.** `vercel.json` sets `cleanUrls`, so a file at
   `services/hourly-charter.html` is served at `/services/hourly-charter`.
3. **Every link is root-relative.** `/services/airport-transfers`, never
   `../services/airport-transfers.html`. Relative paths are what broke every
   link on this site once already.
4. **A city hub is `index.html` inside the city folder.** Sub-pages sit beside it.
5. **No trailing slash.** `vercel.json` sets `trailingSlash: false`.

## Live pages

| URL | File |
|---|---|
| /pennsylvania/philadelphia | pennsylvania/philadelphia/index.html |
| /pennsylvania/philadelphia/airport-car-service | pennsylvania/philadelphia/airport-car-service.html |
| /florida/tampa | florida/tampa/index.html |
| /tennessee/nashville | tennessee/nashville/index.html |
| /north-carolina/charlotte | north-carolina/charlotte/index.html |
| /texas/austin | texas/austin/index.html |

## Still to build

City sub-pages, one per cluster in the keyword plan: `airport-car-service`,
`limo-service`, `routes`, `weddings`, `venues-and-areas`. Only Philadelphia's
airport page exists so far.

## Before launch

`https://example.com` is still the placeholder domain in every canonical tag,
in `sitemap.xml` and in `robots.txt`. All three have to be changed to the real
domain in one pass.
