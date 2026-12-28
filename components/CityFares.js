import { distanceBetween, getPlace } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';
import Link from 'next/link';
import { routesForCity } from '@/lib/routes';

/* A real price table for one city: the airport to four places people
   actually go, in the three classes that can be booked point to point.

   WHY THIS EXISTS. Published rates are the one thing a visitor cannot get
   from a competitor without filling in a form, and a table of them is what
   gets quoted in an AI answer and linked to from elsewhere. Every other
   limo site in these five metros makes you start a booking to see a number.

   The figures are computed by lib/pricing.js from lib/rate-card.js - the
   same code the booking funnel runs - so the table and the checkout can
   never disagree. Nothing here is typed by hand.

   A row is only drawn where the distance between the two places is one we
   have measured on a real route, not estimated from coordinates, because a
   published price has to be one we will honour. */

const CLASSES = ['sedan', 'suv', 'sprinter'];

export default function CityFares({ city, routes, heading, stateSlug, citySlug }) {
  const airport = getPlace(routes.airportId);
  if (!airport) return null;

  /* Place names already carry the code, as "Nashville International Airport
     (BNA)", so it is read from there rather than stored twice and left to
     drift. Falling back to the full name keeps this safe for any airport
     whose name is written without one. */
  const code = airport.name.match(/\(([A-Z]{3})\)/)?.[1] ?? airport.name;

  const rows = routes.to
    .map((toId) => {
      const to = getPlace(toId);
      const d = distanceBetween(routes.airportId, toId);
      if (!to || !d || d.estimated) return null;      // measured routes only
      const fares = CLASSES.map((vehicle) =>
        quote({ vehicle, miles: d.miles, airport: true }),
      );
      if (fares.some((f) => !f || typeof f.total !== 'number')) return null;
      return { to, miles: d.miles, fares };
    })
    .filter(Boolean);

  if (rows.length === 0) return null;

  const cityRoutes = stateSlug && citySlug ? routesForCity(stateSlug, citySlug) : [];

  return (
    <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl flex flex-col gap-3 mb-8">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
            {heading ?? `${city} flat rates from ${code}`}
          </h2>
          <p className="text-base text-ivory-muted leading-relaxed">
            Published, not on request. Every figure below is the total you pay: the fare,
            the {Math.round(rateCard.gratuityRate * 100)}% chauffeur gratuity and the{' '}
            {rateCard.currency}{rateCard.airportFee} airport fee are already inside it, and
            nothing is added at checkout.
          </p>
        </div>

        <div className="overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0">
          <table className="w-full min-w-[34rem] text-left border-collapse">
            <caption className="sr-only">
              Flat-rate fares from {airport.name} to places around {city}, by vehicle class
            </caption>
            <thead>
              <tr className="border-b border-obsidian-border">
                <th scope="col" className="py-3 pr-4 text-xs font-bold uppercase tracking-widest text-ivory-muted">
                  To
                </th>
                <th scope="col" className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-ivory-muted">
                  Miles
                </th>
                {CLASSES.map((k) => (
                  <th key={k} scope="col" className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-ivory-muted whitespace-nowrap">
                    {rateCard.vehicles[k].name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian-border">
              {rows.map((r) => (
                <tr key={r.to.id}>
                  <th scope="row" className="py-3.5 pr-4 text-sm font-semibold text-ivory">
                    {r.to.name}
                  </th>
                  <td className="py-3.5 px-4 text-sm text-ivory-muted tabular-nums">{r.miles}</td>
                  {r.fares.map((f) => (
                    <td key={f.vehicle} className="py-3.5 px-4 text-sm text-champagne tabular-nums whitespace-nowrap">
                      {rateCard.currency}{f.total.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 pt-8 border-t border-obsidian-border max-w-3xl">
          <h3 className="font-display text-xl font-semibold text-ivory mb-2">By the hour</h3>
          <p className="text-sm text-ivory-muted leading-relaxed mb-4">
            For a day with several stops, or a wait between them. The gratuity is inside the
            hourly rate, so there is no separate line for it.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {Object.entries(rateCard.vehicles)
              .filter(([, v]) => v.perHour)
              .map(([k, v]) => (
                <li key={k} className="flex justify-between gap-4 text-sm border-b border-obsidian-border py-2">
                  <span className="text-ivory-muted">{v.name}</span>
                  <span className="text-champagne tabular-nums shrink-0">
                    {rateCard.currency}{v.perHour}/hr
                    <span className="text-ivory-muted"> · {v.minHours} hr min</span>
                  </span>
                </li>
              ))}
          </ul>
        </div>

        {cityRoutes.length > 0 && (
          <div className="mt-8 pt-8 border-t border-obsidian-border max-w-3xl">
            <h3 className="font-display text-xl font-semibold text-ivory mb-2">
              Each of these has its own page
            </h3>
            <p className="text-sm text-ivory-muted leading-relaxed mb-4">
              The road it runs on, how long it really takes, where the car waits at the
              terminal, and the same fare in every class.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {cityRoutes.map((r) => (
                <li key={r.slug}>
                  <Link href={`/routes/${r.slug}`} className="text-sm text-champagne hover:underline">
                    {r.code} to {r.destination}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-xs text-ivory-muted leading-relaxed mt-5 max-w-3xl">
          One-way, up to the seat and luggage limit of each class. A meet-and-greet inside the
          terminal adds {rateCard.currency}{rateCard.extras.meetAndGreet} and a child seat{' '}
          {rateCard.currency}{rateCard.extras.childSeat}. Stretch limousines and coaches are
          booked by the hour rather than point to point. Any address not in this table is
          quoted the same way, before you book.
        </p>
      </div>
    </section>
  );
}
