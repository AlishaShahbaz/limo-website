/* ============================================================================
   RATE CARD  —  EVERY NUMBER BELOW IS A PLACEHOLDER

   Nothing on the site shows a price while `ready` is false, so no invented
   figure can reach a visitor.

   BEFORE THIS SITE GOES LIVE:
     1. Get the real cost per vehicle from the operator partner.
     2. Add the margin on top.
     3. Replace every number in this file.
     4. Set  ready: true  below.
   ========================================================================= */

export const rateCard = {
  ready: false,
  currency: '$',
  vehicles: {
    sedan:    { name: 'Premium Sedan',      pax: 3,  bags: 3,  base: 95,  perMile: 3.0,  perHour: 95 },
    suv:      { name: 'Premium SUV',        pax: 6,  bags: 8,  base: 135, perMile: 3.75, perHour: 125 },
    sprinter: { name: 'Executive Sprinter', pax: 14, bags: 15, base: 240, perMile: 5.0,  perHour: 185 },
    limo:     { name: 'Stretch Limousine',  pax: 16, bags: 6,  base: 295, perMile: 5.5,  perHour: 220 },
  },
  extras: { meetAndGreet: 35, childSeat: 20 },
  roundTripDiscount: 0.1,
  commercialInsuranceMillions: 5,
};

/* Returns a formatted price, or null while the card is not ready. Callers
   render "Quoted on booking" when they get null. */
export function price(amount) {
  if (!rateCard.ready || typeof amount !== 'number') return null;
  return `${rateCard.currency}${amount}`;
}

export function hourlyRate(key) {
  const v = rateCard.vehicles[key];
  return v ? price(v.perHour) : null;
}
