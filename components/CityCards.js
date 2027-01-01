import Link from 'next/link';
import { cities } from '@/lib/cities';

/* City cards from the approved design: photo on top, then state, city and a
   prompt, on a dark card.

   Each photograph was checked against a landmark that only that city has
   before it went in: City Hall and William Penn for Philadelphia, the round
   Rivergate tower for Tampa, the AT&T building and Lower Broadway for
   Nashville, the Duke Energy Center crown for Charlotte, and the Frost Bank
   Tower for Austin. One supplied image was left out because it held
   Charlotte's Duke Energy Center and Austin's Frost Bank Tower in the same
   frame, which no real photograph can.

   Each is 760px wide, which covers a card at twice its largest rendered
   size, and lazy-loaded, since the row sits below the fold.

   TO ADD OR REPLACE ONE: save it as public/images/city-<slug>.webp, around
   1.3:1 with the landmark centred - the card crops to roughly square on a
   desktop and wide on a phone - then list the slug in HAS_PHOTO below. */
const HAS_PHOTO = new Set(['philadelphia', 'tampa', 'nashville', 'charlotte', 'austin']);

function CityMedia({ city }) {
  const slug = city.citySlug;
  if (HAS_PHOTO.has(slug)) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={`/images/city-${slug}.webp`}
        alt={`${city.cityName}, ${city.stateName}`}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        className="w-full h-[212px] object-cover transition-transform duration-700 group-hover:scale-[1.035]"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${city.cityName}, ${city.stateName}`}
      className="relative w-full h-[212px] overflow-hidden bg-obsidian-elevated"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            'radial-gradient(120% 90% at 65% 15%, #C9A657 0%, transparent 62%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, #F6F3EC 0 1px, transparent 1px 12px)',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-5xl text-champagne/70 tracking-tight">
          {city.airport.code}
        </span>
      </div>
    </div>
  );
}

export default function CityCards() {
  return (
    <section id="cities" className="bg-obsidian py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-champagne">
              Our service areas
            </p>
            <h2 className="font-display text-[2.25rem] leading-tight font-semibold text-ivory mt-3">
              Five metros. One familiar standard.
            </h2>
            <p className="text-[11px] leading-relaxed text-ivory-muted mt-1.5 max-w-md">
              Each with its own airport, routes and flat rates.
            </p>
          </div>
          <Link
            href="/cities"
            className="shrink-0 inline-flex items-center justify-center gap-2 h-[42px] px-5 bg-champagne text-obsidian text-[9px] font-bold uppercase tracking-[0.1em] hover:brightness-110 transition"
          >
            View all cities <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {cities.map((c) => (
            <Link
              key={`${c.stateSlug}/${c.citySlug}`}
              href={`/${c.stateSlug}/${c.citySlug}`}
              className="group flex flex-col bg-obsidian-card overflow-hidden hover:ring-1 hover:ring-champagne/45 transition"
            >
              <CityMedia city={c} />
              <div className="flex-1 px-4 pt-3.5 pb-4">
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-champagne">
                  {c.stateName}
                </p>
                <h3 className="font-display text-[19px] leading-6 font-semibold text-ivory mt-1.5">
                  {c.cityName}, {c.stateAbbr}
                </h3>
                <span className="inline-block mt-2 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne">
                  Explore &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
