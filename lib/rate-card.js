/* ============================================================================
   RATE CARD

   Every figure here was set against real quotes collected from three
   competitors on the same route (Nashville airport to downtown, 9.1 miles,
   December 2026):

     Genius Limo   sedan $182.16   SUV $207.00   Sprinter $472.79
     Blacklane     sedan $154.01   SUV $198.81
     Prestige Ride sedan $148.00   SUV $162.80   Sprinter $384.80

   The card below puts this site about $10-25 under Genius Limo on comparable
   trips. It still sits above Prestige Ride and Blacklane on that route - that
   was a deliberate choice, not an oversight.

   HOW A FARE IS BUILT (lib/pricing.js does the arithmetic):
     base   = the larger of the vehicle minimum, or miles x the band rate
     total  = base + 20% gratuity on the base + airport fee + extras

   No card-processing percentage is added on top. Blacklane shows "all fees
   included" and Prestige Ride shows "gratuity included"; a separate 3.5%
   line at checkout reads as a surprise charge, so it is priced in instead.

   WHEN THE OPERATOR COST IS KNOWN: check the 46+ mile band first. At
   $2.50/mile a 57-mile run bills about $192, and that trip takes a driver
   close to two hours each way.
   ========================================================================= */

export const rateCard = {
  ready: true,
  currency: '$',

  /* The smallest base fare for each class. Short city trips land here.

     The two coaches carry no rate. Charter coach pricing turns on the day,
     the hours, the driver's overnight and the deadhead to the depot, and no
     competitor we measured publishes a number for them either - Genius Limo
     lists both as quote-only. A made-up figure here would be a figure we
     could not honour, so these two are quoted by hand. */
  /* A note on the SUV hourly rate. It was first set at $112, derived from
     Genius Limo's $120, which puts their SUV BELOW their sedan by the hour.
     That is their real pricing, but on a published rate card it reads as a
     mistake and invites a customer to ask why the bigger car is cheaper.
     Tamoor set it to $165 on 27 Dec 2026, above the sedan, which is what a
     visitor expects and what the extra seats and fuel actually cost.

     THE SPRINTER HOURLY RATE had the same fault for the same reason: $155,
     below the SUV's $165, so the 14-seat van looked cheaper by the hour than
     the 6-seat SUV. Tamoor asked for it to go above the SUV on 27 Dec 2026.

     $185 is not a guess. Published hourly rates for a 13-14 passenger
     executive Sprinter in Nashville, read 27 Dec 2026:

       First Class Limo      $175 (Sprinter) / $195 (Executive Sprinter)
       My Nashville Driver   $195 (Passenger) / $225 (Executive)
       Nashville Limo Svc    $175, four-hour minimum
       Prime Limo            from $180
       LuxNashRide           $175-$300 range

     The market band is $175-$225 and $195 is the figure that recurs. $185
     sits just under it, which is where the rest of this card sits relative
     to the operators it was measured against, and it is $20 above the SUV.

     The point-to-point side of the Sprinter was already right and is
     untouched: the $300 minimum and the mileage brackets below were set
     against Genius Limo's $472.79 and Prestige Ride's $384.80.

     THE TWO STRETCHES were raised on 27 Dec 2026 for the same reason, and
     at Tamoor's instruction they were done together so the ladder does not
     have to be revisited a third time. The Stretch Limousine was $165, the
     same by the hour as the 6-seat SUV and, after the Sprinter went to $185,
     below a van as well. Published 2026 hourly rates, read 27 Dec 2026:

       Stretch limousine, 8-12 pax
         Operator pricing guide    $125-$275   (3-5 hr minimum)
         Philadelphia average      $75-$150    (6-10 pax)
         Fash national             $95-$165    (8-10 pax)
         price4limo Philadelphia   $140-$395+  (stretch sedans)
         Philadelphia Stretch Limo $95         (Lincoln, 10 pax)

       Stretch SUV, 14-20 pax
         Operator pricing guide    $150-$350   (4-5 hr minimum)
         Fash national             $140-$275
         Philadelphia average      $100-$250   (10-14 pax)
         price4limo Philadelphia   $190-$455+
         LimoHive                  $150-$275   (up to 14 pax)

     The operator guide is the one written for operators from cost, rather
     than a consumer average, so its midpoints are the reference: about $200
     for a stretch and about $250 for a stretch SUV.

     The stretch was first set at $195, just under its midpoint, which is
     where this card sits generally. Tamoor moved it to $200 on 27 Dec 2026:
     $195 left only $10 over the Sprinter where every other step was $20-25.
     $200 is the midpoint itself rather than a shade under it, so it is if
     anything the better-supported figure, and a round number reads more
     cleanly on a published table. The stretch SUV stayed at $245.

       Sedan 3 pax $140 < SUV 6 $165 < Sprinter 14 $185
         < Stretch 9 $200 < Stretch SUV 16 $245

     THE GAPS ARE NOT MEANT TO BE EQUAL and should not be evened out. $25,
     $20, $15, $45. The $45 at the top is the one that matters: a 16-seat
     Hummer or Escalade stretch is a different product from a 9-seat Lincoln
     stretch, not a slightly larger one, and the market prices it that way -
     $95-$165 against $140-$275 at consumer level, $125-$275 against
     $150-$350 in the operator guide. Closing that gap to match the others
     would push the stretch SUV below its own market.

     A stretch costing more per hour than a larger Sprinter is not an error:
     a stretch is a specialty vehicle booked for weddings and proms, sits
     idle between them, and every source above prices it that way. */
  vehicles: {
    sedan:      { name: 'Premium Sedan',      pax: 3,  bags: 3,  minimum: 125, perHour: 140, minHours: 4 },
    suv:        { name: 'Premium SUV',        pax: 6,  bags: 8,  minimum: 145, perHour: 165, minHours: 4 },
    sprinter:   { name: 'Executive Sprinter', pax: 14, bags: 15, minimum: 300, perHour: 185, minHours: 4 },
    stretch9:   { name: 'Stretch Limousine',  pax: 9,  bags: 6,  perHour: 200, minHours: 5 },
    stretch16:  { name: 'Stretch SUV Limousine', pax: 16, bags: 8, perHour: 245, minHours: 5 },
    minicoach:  { name: 'Mini Coach',         pax: 38, bags: 38, quoteOnly: true },
    motorcoach: { name: 'Motor Coach',        pax: 55, bags: 55, quoteOnly: true },
  },

  /* Mileage brackets, charged the way income tax is: the first miles at the
     first rate, the next miles at the next rate, and so on. The minimum fare
     covers the first 10 miles.

     This is deliberately different from how Genius Limo prices. They apply
     one rate to the whole distance, and because that rate drops at each
     band their fare can go DOWN as the trip gets longer - a 22.5 mile run to
     Franklin quotes $207.93 while a 25.8 mile run to King of Prussia quotes
     $182.16. Brackets cannot do that: every extra mile adds something, so
     the price only ever rises with distance.

     The trade: on long trips this card is dearer than theirs. Their 57-mile
     sedan fare is $207.67, which is about $3.60 a mile all in, for a job that
     ties up a driver for the best part of four hours there and back. */
  brackets: [
    { upTo: 10,       sedan: 0,    suv: 0,    sprinter: 0   },  // inside the minimum
    { upTo: 25,       sedan: 2.40, suv: 2.80, sprinter: 8.0 },
    { upTo: 45,       sedan: 1.90, suv: 2.20, sprinter: 6.0 },
    { upTo: Infinity, sedan: 1.50, suv: 1.75, sprinter: 5.0 },
  ],

  gratuityRate: 0.20,          // charged on the base fare only, never on fees
  airportFee: 20,              // applies once when either end is an airport
  extras: { meetAndGreet: 25, childSeat: 30 },

  /* Stretch limousines are hourly only, with a 5-hour minimum. Both
     competitors that carry them price them the same way. */
  hourlyOnly: ['stretch9', 'stretch16'],
};

export function vehicleList() {
  return Object.entries(rateCard.vehicles).map(([key, v]) => ({ key, ...v }));
}

/* Formats a number as a price, or returns null while the card is not ready
   so callers can fall back to "On quote". */
export function price(amount) {
  if (!rateCard.ready || typeof amount !== 'number' || Number.isNaN(amount)) return null;
  return `${rateCard.currency}${amount.toFixed(2).replace(/\.00$/, '')}`;
}
