import { distanceBetween, getPlace } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';

/* The published fare for ONE journey, in every class that can be booked
   point to point.

   This is the reason the route pages exist. The map-pack check found that
   journey-phrased searches return an AI Overview that answers with a price,
   and the competitor pages that rank for those searches publish no price at
   all - Prestige Ride's ranking AUS route page runs 1,550 words without a
   single dollar figure. A real number, visible without a form, is the one
   thing on this site nobody else in these five metros is offering.

   Every figure is computed by lib/pricing.js from lib/rate-card.js, the same
   code the booking funnel runs, so this table and the checkout cannot
   disagree. Nothing is typed by hand.

   It renders nothing unless the distance is MEASURED. An estimated distance
   can be 20% out and a published fare has to be one we will honour. */

const CLASSES = ['sedan', 'suv', 'sprinter'];

export default function RouteFare({ route }) {
  const d = distanceBetween(route.fromId, route.toId);
  if (!d || d.estimated) return null;

  const from = getPlace(route.fromId);
  const to = getPlace(route.toId);
  if (!from || !to) return null;

  const fares = CLASSES.map((vehicle) => quote({ vehicle, miles: d.miles, airport: true }));
  if (fares.some((f) => !f || typeof f.total !== 'number')) return null;

  return (
    <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl flex flex-col gap-3 mb-8">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">
            What {route.code} to {route.destination} costs
          </h2>
          <p className="text-base text-ivory-muted leading-relaxed">
            Published, not on request. Each figure is the total you pay for the whole journey:
            the fare, the {Math.round(rateCard.gratuityRate * 100)}% chauffeur gratuity and the{' '}
            {rateCard.currency}{rateCard.airportFee} airport fee are already inside it. Nothing
            is added at checkout, and the number does not move with demand.
          </p>
        </div>

        <div className="overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0">
          <table className="w-full min-w-[30rem] text-left border-collapse">
            <caption className="sr-only">
              Flat-rate fares from {from.name} to {to.name} by vehicle class
            </caption>
            <thead>
              <tr className="border-b border-obsidian-border">
                <th scope="col" className="py-3 pr-4 text-xs font-bold uppercase tracking-widest text-ivory-muted">
                  Vehicle
                </th>
                <th scope="col" className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-ivory-muted">
                  Seats
                </th>
                <th scope="col" className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-ivory-muted">
                  Large bags
                </th>
                <th scope="col" className="py-3 px-4 text-xs font-bold uppercase tracking-widest text-ivory-muted whitespace-nowrap">
                  Total fare
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian-border">
              {fares.map((f) => (
                <tr key={f.vehicle}>
                  <th scope="row" className="py-3.5 pr-4 text-sm font-semibold text-ivory">
                    {f.name}
                  </th>
                  <td className="py-3.5 px-4 text-sm text-ivory-muted tabular-nums">
                    Up to {rateCard.vehicles[f.vehicle].pax}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-ivory-muted tabular-nums">
                    Up to {rateCard.vehicles[f.vehicle].bags}
                  </td>
                  <td className="py-3.5 px-4 text-base font-semibold text-champagne tabular-nums whitespace-nowrap">
                    {rateCard.currency}{f.total.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-ivory-muted leading-relaxed mt-6 max-w-3xl">
          One way, for the whole car rather than per passenger, over {d.miles} measured miles.
          A meet-and-greet inside the terminal adds {rateCard.currency}
          {rateCard.extras.meetAndGreet} and a child seat {rateCard.currency}
          {rateCard.extras.childSeat}. Stretch limousines and coaches are booked by the hour
          rather than point to point. Return journeys are quoted the same way.
        </p>
      </div>
    </section>
  );
}
