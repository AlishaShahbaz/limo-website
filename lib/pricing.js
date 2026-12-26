import { rateCard } from '@/lib/rate-card';

/* The fare calculator.

   One place does this arithmetic, so a price shown on the vehicle step, in
   the summary and on the review page can never disagree.

   Order matters, and it is the order every operator we measured uses:
     1. base   = max(vehicle minimum, miles x the rate for that distance band)
     2. gratuity = 20% of the base, not of the fees
     3. fees   = airport, meet and greet, child seats
     4. total  = the sum

   Hourly work is priced differently: hours x the hourly rate, never below
   the vehicle's minimum hours, and the gratuity is already inside that rate.
   That is why an hourly quote has no separate gratuity line. */

/* Walks the brackets, charging each slice of the journey at its own rate,
   so the fare can never fall as the distance grows. */
function distanceCharge(miles, vehicleKey) {
  let remaining = miles;
  let from = 0;
  let total = 0;
  for (const b of rateCard.brackets) {
    const slice = Math.min(remaining, b.upTo - from);
    if (slice <= 0) break;
    total += slice * (b[vehicleKey] ?? 0);
    remaining -= slice;
    from = b.upTo;
    if (remaining <= 0) break;
  }
  return total;
}

export function quote({
  vehicle,
  miles = null,
  hours = null,
  hourly = false,
  airport = false,
  meetAndGreet = false,
  childSeats = 0,
}) {
  const v = rateCard.vehicles[vehicle];
  if (!v) return null;

  /* The coaches are quoted by hand. There is no rate to run, so this returns
     a marker rather than a number, and every caller shows "On request"
     instead of inventing one. */
  if (v.quoteOnly) {
    return { vehicle, name: v.name, pax: v.pax, bags: v.bags, quoteOnly: true };
  }

  // A stretch limousine cannot be booked point to point.
  if (!hourly && rateCard.hourlyOnly.includes(vehicle)) {
    return { vehicle, name: v.name, unavailable: true, reason: 'hourlyOnly', minHours: v.minHours };
  }

  const lines = [];
  let base;

  if (hourly) {
    const billable = Math.max(v.minHours, Math.ceil(hours || 0));
    base = billable * v.perHour;
    lines.push({ key: 'fare', label: `${billable} hours at ${rateCard.currency}${v.perHour} an hour`, amount: base });
    if (billable > (hours || 0)) {
      lines.push({ key: 'note', label: `${v.minHours}-hour minimum applies`, amount: 0, note: true });
    }
  } else {
    if (miles == null) return { vehicle, needsDistance: true };
    const over = distanceCharge(miles, vehicle);
    base = v.minimum + over;
    lines.push({
      key: 'fare',
      label: over > 0
        ? `${v.name}, ${miles.toFixed(1)} miles`
        : `${v.name}, minimum fare`,
      amount: base,
    });
  }

  // Gratuity is inside the hourly rate, so it is only added on distance work.
  let gratuity = 0;
  if (!hourly) {
    gratuity = base * rateCard.gratuityRate;
    lines.push({ key: 'gratuity', label: 'Gratuity 20%', amount: gratuity });
  }

  let fees = 0;
  if (airport) {
    fees += rateCard.airportFee;
    lines.push({ key: 'airport', label: 'Airport fee', amount: rateCard.airportFee });
  }
  if (meetAndGreet) {
    fees += rateCard.extras.meetAndGreet;
    lines.push({ key: 'meet', label: 'Meet and greet', amount: rateCard.extras.meetAndGreet });
  }
  if (childSeats > 0) {
    const amt = childSeats * rateCard.extras.childSeat;
    fees += amt;
    lines.push({ key: 'seats', label: `Child seats x${childSeats}`, amount: amt });
  }

  const total = round(base + gratuity + fees);
  return {
    vehicle,
    name: v.name,
    pax: v.pax,
    bags: v.bags,
    base: round(base),
    gratuity: round(gratuity),
    fees: round(fees),
    total,
    hourly,
    lines: lines.map((l) => ({ ...l, amount: round(l.amount) })),
  };
}

/* Every class for one trip, so the vehicle step can list them together. */
export function quoteAll(trip) {
  return Object.keys(rateCard.vehicles).map((vehicle) => quote({ ...trip, vehicle }));
}

function round(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
