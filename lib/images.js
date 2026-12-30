import fs from 'node:fs';
import path from 'node:path';

/* ============================================================================
   WHICH PICTURES ACTUALLY EXIST

   Tamoor supplies the photographs; this file is how the site finds out which
   ones have arrived. It reads public/images once at build time, so dropping a
   correctly named file into that folder is the whole job - no code change, no
   list to keep in step.

   The rule it enforces: a block never renders an empty frame. If the file is
   not there the picture is simply left out and the layout closes up, rather
   than showing a grey box or a broken image.

   NAMING, so a file is picked up automatically:
     guide-<guide slug>.webp        e.g. guide-limo-cost-per-hour.webp
     route-<route slug>.webp        e.g. route-clt-to-concord.webp
     service-<service slug>.webp    e.g. service-hourly-charter.webp
     airport-<code>.webp            e.g. airport-phl.webp
     city-<city slug>.webp          card photograph, already in place
     city-<city slug>-hero.webp     full-width hero, already in place
   ========================================================================= */

const DIR = path.join(process.cwd(), 'public', 'images');

let available;
try {
  available = new Set(fs.readdirSync(DIR));
} catch {
  available = new Set();
}

/** True when public/images holds this file, e.g. has('guide-x.webp'). */
export function has(file) {
  return available.has(file);
}

/**
 * The src for a picture, or null when it has not been supplied yet.
 * Callers render nothing at all when this is null.
 */
export function imageSrc(kind, slug, ext = 'webp') {
  const file = `${kind}-${slug}.${ext}`;
  return available.has(file) ? `/images/${file}` : null;
}

/** Every slug of a kind that is still missing, for the build-time report. */
export function missing(kind, slugs, ext = 'webp') {
  return slugs.filter((s) => !available.has(`${kind}-${s}.${ext}`));
}
