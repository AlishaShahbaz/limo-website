# Images: what to get, and where to put it

Every photo on this site currently loads from `lh3.googleusercontent.com`. That is Google
Stitch's temporary CDN from the original draft. Those URLs are not ours and will stop
working without warning. Every one of them has to be replaced.

Nothing here is a design opinion. It is the list of files to obtain and the exact markup
to paste once you have them.

## 1. What makes a competitor's vehicle image look expensive

It is not the photograph. It is four steps:

1. A photo of the car, shot or licensed.
2. The background **cut out**, saved as a transparent PNG, then converted to WebP.
3. Placed on the dark page background.
4. A soft elliptical glow underneath it, drawn in CSS, not baked into the image.

Step 4 is already built on this site. Use the `vehicle-stage` class and it is done.

## 2. Where the files may legitimately come from

In order of preference:

1. **Your own photos of the operator's actual vehicles.** Best outcome, and the only
   option that lets you say "our fleet" without qualifying it. A phone camera in
   open shade is enough; the background gets removed anyway.
2. **A licensed stock cut-out.** Car cut-out PNGs are sold cheaply on the usual stock
   sites. This is standard practice for brokers and is honest as long as the page says
   the vehicle class ("S-Class or similar"), not "this is our car".
3. **Free-licence photo libraries** (Unsplash, Pexels, Pixabay) allow commercial use.
   The photos are not pre-cut, so you remove the background yourself.

Do **not** take a manufacturer press image, and do not hotlink or copy an image from a
competitor's site. Both carry licence terms, and the second is visible to anyone who
looks at the page source.

## 3. File specification

| | Hero vehicle | Card / thumbnail | Diagram |
|---|---|---|---|
| Format | WebP, transparent | WebP, transparent | SVG |
| Width | 1600 px | 800 px | n/a, scales |
| Target weight | under 150 KB | under 60 KB | under 20 KB |
| Background | removed | removed | n/a |

Save everything under `assets/img/`. Name files by what they are, in lower case with
hyphens: `sedan-s-class.webp`, `suv-escalade.webp`, `sprinter-van.webp`.

## 4. The markup to paste

```html
<div class="vehicle-stage">
  <picture>
    <source srcset="../assets/img/sedan-s-class.webp" type="image/webp">
    <img src="../assets/img/sedan-s-class.png"
         alt="Black Mercedes-Benz S-Class saloon, side view"
         width="1600" height="900" loading="lazy" decoding="async"
         class="w-full h-auto object-contain">
  </picture>
</div>
```

The `alt` text describes the vehicle, not the mood. "Black Mercedes-Benz S-Class saloon,
side view" is useful to a screen reader and to Google. "Luxury travel experience" is not.

`width` and `height` must be the real pixel dimensions of the file. They stop the page
jumping as the image loads, which is what the CLS score in Core Web Vitals measures.

## 5. What is already drawn, and needs no photo

- `assets/img/phl-zones.svg` — the PHL pickup-zone diagram, used on the Philadelphia
  airport page. Original, ours, and no competitor has one.

Diagrams beat photographs for anything that explains something: zone layouts, distance
comparisons, luggage capacity, who sits where in a Sprinter. They are also a fraction of
the file size and stay sharp on every screen.

## 6. Replacement checklist

- [ ] index.html — 5 images
- [ ] pages/airport-transfers.html — 1
- [ ] pages/booking.html — 1 image, 1 CSS background
- [ ] pages/corporate-events.html — 2
- [ ] pages/fleet.html — 1, plus the `fleetData` image URLs in the inline script
- [ ] pages/ride-tracking.html — 1
- [ ] index.html — the `fleetData` image URLs in the inline script
