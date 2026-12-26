import { rateCard, price } from '@/lib/rate-card';

/* Renders a figure from lib/rate-card.js, or a neutral placeholder while that
   file still holds placeholder numbers. Nothing invented reaches a visitor:
   set `ready: true` in the rate card and every figure on the site appears.

   Usage:
     <Rate vehicle="suv" field="perHour" />   a vehicle rate
     <Rate extra="meetAndGreet" />            an add-on
     <Rate total={['sedan', 'meetAndGreet']} /> a vehicle base plus add-ons
     <Rate vehicle="suv" field="minHours" plain />  a count, not money

   `plain` matters: minHours is a number of hours, not a price, and without
   it the formatter would render a four-hour minimum as "$4". A page that
   hard-codes the number instead is how the site came to publish a two-hour
   minimum while the engine billed four.
*/
export default function Rate({
  vehicle = 'sedan',
  field = 'base',
  extra,
  total,
  plain = false,
  fallback = 'On quote',
}) {
  let amount = null;

  if (total) {
    const [veh, ...extras] = total;
    const v = rateCard.vehicles[veh];
    if (v) {
      amount = extras.reduce((sum, k) => sum + (rateCard.extras[k] ?? 0), v.base);
    }
  } else if (extra) {
    amount = rateCard.extras[extra] ?? null;
  } else {
    const v = rateCard.vehicles[vehicle];
    amount = v ? v[field] : null;
  }

  if (plain) {
    return <span className="tabular-nums">{amount ?? fallback}</span>;
  }
  const shown = price(amount);
  return <span className="tabular-nums">{shown ?? fallback}</span>;
}
