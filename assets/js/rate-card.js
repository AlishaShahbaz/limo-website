/* ============================================================================
   RATE CARD  —  EVERY NUMBER BELOW IS A PLACEHOLDER
   ----------------------------------------------------------------------------
   These are NOT real prices. They came from the AI design draft and exist only
   so the fare calculator has something to show while the site is being built.

   BEFORE THIS SITE GOES LIVE:
     1. Get the real cost per vehicle from your operator partner.
     2. Add your margin on top.
     3. Replace every number in this file.
     4. Set  ready: true  below.

   Every price shown anywhere on the site is calculated from this one file,
   so this is the only place you need to edit.
   ========================================================================== */

window.RATE_CARD = {
  ready: false,            // <-- set to true once the numbers are real
  currency: '$',

  vehicles: {
    sedan:    { name: 'Premium Sedan',      pax: 3,  bags: 3,  base: 95,  perMile: 3.00, perHour: 95  },
    suv:      { name: 'Premium SUV',        pax: 6,  bags: 8,  base: 135, perMile: 3.75, perHour: 125 },
    sprinter: { name: 'Executive Sprinter', pax: 14, bags: 15, base: 240, perMile: 5.00, perHour: 185 },
    limo:     { name: 'Stretch Limousine',  pax: 16, bags: 6,  base: 295, perMile: 5.50, perHour: 220 }
  },

  extras: {
    meetAndGreet: 35,      // chauffeur waits inside with a name sign
    childSeat: 20
  },

  roundTripDiscount: 0.10, // 10% off the doubled one-way fare

  // Shown in the trust strip. Confirm the real figure with your operator's
  // certificate of insurance before publishing.
  commercialInsuranceMillions: 5
};

/* --------------------------------------------------------------------------
   Fills any element carrying a data-rate attribute, e.g.
     <span data-rate="sedan.base"></span>
     <span data-rate="extras.meetAndGreet"></span>
     <span data-rate="insurance"></span>
   -------------------------------------------------------------------------- */
window.applyRateCard = function () {
  var rc = window.RATE_CARD;
  document.querySelectorAll('[data-rate]').forEach(function (el) {
    var key = el.getAttribute('data-rate');
    var value;

    if (key === 'insurance') {
      value = rc.commercialInsuranceMillions;
    } else if (key.indexOf('extras.') === 0) {
      value = rc.extras[key.split('.')[1]];
    } else {
      var parts = key.split('.');
      var veh = rc.vehicles[parts[0]];
      value = veh ? veh[parts[1]] : null;
    }

    if (value === null || value === undefined) return;
    el.textContent = rc.currency + value;
  });

  if (!rc.ready) {
    console.warn('[rate-card] Placeholder rates are in use. Edit assets/js/rate-card.js before launch.');
  }
};

document.addEventListener('DOMContentLoaded', window.applyRateCard);
