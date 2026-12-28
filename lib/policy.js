/* ============================================================================
   BOOKING POLICY FIGURES

   Every number a customer could argue about later lives here, once. The
   terms page and the route pages both read from it, so a change made here
   reaches both and they can never state different figures.

   These are industry-standard placeholders chosen to be defensible, NOT
   figures agreed with any operator. Confirm each one before leaning on it
   in a dispute, and change it here when you do.
   ========================================================================= */

export const POLICY = {
  waitCurb: 15,            // free minutes at a kerbside or address pickup
  waitAirport: 60,         // free minutes at an airport, from landing
  waitFeeFrom: 'the hourly rate for that vehicle, billed in 15-minute blocks',
  cancelCar: 24,           // hours' notice, sedan / SUV / Sprinter
  cancelLimo: 7,           // days' notice, stretch limousine
  cancelCoach: 14,         // days' notice, mini and motor coach
  gratuity: 20,            // percent, already inside every quoted total
  airportFee: 20,          // dollars
};
