/* Places this site can price a trip between, and how the distance is found.

   There are two sources of distance, in order of preference:

   1. MEASURED. The pairs in ROAD_MILES below are real driving distances,
      taken from live routing in December 2026. These are exact.

   2. ESTIMATED. For every other pair, the straight-line distance between the
      two area centres multiplied by 1.41. That factor was calibrated against
      the ten measured routes, where the real ratio ran from 1.22 to 1.70 - so
      an estimated fare can be out by roughly 20% either way on the distance,
      and the quote says so.

   WHEN A GOOGLE MAPS KEY EXISTS: put it in GOOGLE_MAPS_API_KEY and call the
   Routes API from a server route. Then every pair becomes measured and the
   estimate path is only a fallback for when that call fails. Nothing else in
   the site needs to change - callers already read `estimated` off the result.

   Coordinates are area centres, good enough to price a transfer, not a
   street-level fix. */

export const places = [
  // Philadelphia
  { id: 'phl',        city: 'philadelphia', name: 'Philadelphia International Airport (PHL)', airport: true, lat: 39.8744, lng: -75.2424 },
  { id: 'phl-center', city: 'philadelphia', name: 'Center City, Philadelphia',   lat: 39.9526, lng: -75.1652 },
  { id: 'phl-univ',   city: 'philadelphia', name: 'University City, Philadelphia', lat: 39.9522, lng: -75.1932 },
  { id: 'phl-old',    city: 'philadelphia', name: 'Old City, Philadelphia',      lat: 39.9496, lng: -75.1446 },
  { id: 'phl-nolibs', city: 'philadelphia', name: 'Northern Liberties, Philadelphia', lat: 39.9646, lng: -75.1400 },
  { id: 'phl-fish',   city: 'philadelphia', name: 'Fishtown, Philadelphia',      lat: 39.9700, lng: -75.1300 },
  { id: 'phl-many',   city: 'philadelphia', name: 'Manayunk, Philadelphia',      lat: 40.0265, lng: -75.2232 },
  { id: 'phl-ard',    city: 'philadelphia', name: 'Ardmore and the Main Line',   lat: 40.0068, lng: -75.2902 },
  { id: 'phl-kop',    city: 'philadelphia', name: 'King of Prussia',             lat: 40.0893, lng: -75.3960 },

  // Nashville
  { id: 'bna',        city: 'nashville', name: 'Nashville International Airport (BNA)', airport: true, lat: 36.1263, lng: -86.6774 },
  { id: 'bna-down',   city: 'nashville', name: 'Downtown and Broadway, Nashville', lat: 36.1612, lng: -86.7775 },
  { id: 'bna-gulch',  city: 'nashville', name: 'The Gulch, Nashville',           lat: 36.1520, lng: -86.7880 },
  { id: 'bna-east',   city: 'nashville', name: 'East Nashville',                 lat: 36.1800, lng: -86.7400 },
  { id: 'bna-german', city: 'nashville', name: 'Germantown, Nashville',          lat: 36.1760, lng: -86.7900 },
  { id: 'bna-green',  city: 'nashville', name: 'Green Hills, Nashville',         lat: 36.1040, lng: -86.8150 },
  { id: 'bna-mcc',    city: 'nashville', name: 'Music City Center',              lat: 36.1580, lng: -86.7760 },
  { id: 'bna-brent',  city: 'nashville', name: 'Brentwood, TN',                  lat: 36.0331, lng: -86.7828 },
  { id: 'bna-frank',  city: 'nashville', name: 'Franklin, TN',                   lat: 35.9251, lng: -86.8689 },

  // Tampa
  { id: 'tpa',        city: 'tampa', name: 'Tampa International Airport (TPA)', airport: true, lat: 27.9755, lng: -82.5332 },
  { id: 'tpa-down',   city: 'tampa', name: 'Downtown Tampa',                     lat: 27.9506, lng: -82.4572 },
  { id: 'tpa-west',   city: 'tampa', name: 'Westshore business district, Tampa', lat: 27.9580, lng: -82.5260 },
  { id: 'tpa-ybor',   city: 'tampa', name: 'Ybor City, Tampa',                   lat: 27.9606, lng: -82.4370 },
  { id: 'tpa-harb',   city: 'tampa', name: 'Harbour Island, Tampa',              lat: 27.9397, lng: -82.4530 },
  { id: 'tpa-davis',  city: 'tampa', name: 'Davis Islands, Tampa',               lat: 27.9300, lng: -82.4530 },
  { id: 'tpa-clear',  city: 'tampa', name: 'Clearwater, FL',                     lat: 27.9659, lng: -82.8001 },
  { id: 'tpa-stpete', city: 'tampa', name: 'St Petersburg, FL',                  lat: 27.7676, lng: -82.6403 },

  // Charlotte
  { id: 'clt',        city: 'charlotte', name: 'Charlotte Douglas International Airport (CLT)', airport: true, lat: 35.2140, lng: -80.9431 },
  { id: 'clt-up',     city: 'charlotte', name: 'Uptown Charlotte',               lat: 35.2271, lng: -80.8431 },
  { id: 'clt-south',  city: 'charlotte', name: 'SouthPark, Charlotte',           lat: 35.1510, lng: -80.8310 },
  { id: 'clt-ball',   city: 'charlotte', name: 'Ballantyne, Charlotte',          lat: 35.0540, lng: -80.8490 },
  { id: 'clt-noda',   city: 'charlotte', name: 'NoDa, Charlotte',                lat: 35.2480, lng: -80.8080 },
  { id: 'clt-dil',    city: 'charlotte', name: 'Dilworth, Charlotte',            lat: 35.2050, lng: -80.8530 },
  { id: 'clt-matt',   city: 'charlotte', name: 'Matthews, NC',                   lat: 35.1168, lng: -80.7237 },
  { id: 'clt-hunt',   city: 'charlotte', name: 'Huntersville, NC',               lat: 35.4107, lng: -80.8428 },
  { id: 'clt-con',    city: 'charlotte', name: 'Concord, NC',                    lat: 35.4087, lng: -80.5795 },

  // Austin
  { id: 'aus',        city: 'austin', name: 'Austin-Bergstrom International Airport (AUS)', airport: true, lat: 30.1975, lng: -97.6664 },
  { id: 'aus-down',   city: 'austin', name: 'Downtown Austin',                   lat: 30.2672, lng: -97.7431 },
  { id: 'aus-dom',    city: 'austin', name: 'The Domain, Austin',                lat: 30.4010, lng: -97.7250 },
  { id: 'aus-rainey', city: 'austin', name: 'Rainey Street, Austin',             lat: 30.2590, lng: -97.7390 },
  { id: 'aus-socon',  city: 'austin', name: 'South Congress, Austin',            lat: 30.2490, lng: -97.7490 },
  { id: 'aus-east',   city: 'austin', name: 'East Austin',                       lat: 30.2640, lng: -97.7200 },
  { id: 'aus-round',  city: 'austin', name: 'Round Rock, TX',                    lat: 30.5083, lng: -97.6789 },
  { id: 'aus-cota',   city: 'austin', name: 'Circuit of the Americas, Austin',   lat: 30.1328, lng: -97.6411 },
];

/* Real driving distances, measured on live routing in December 2026. */
const ROAD_MILES = {
  'phl|phl-center': 9.4,
  'phl|phl-kop': 25.8,
  'bna|bna-down': 9.1,
  'bna|bna-frank': 22.5,
  'tpa|tpa-down': 7.3,
  'tpa|tpa-clear': 20.1,
  'clt|clt-up': 8.1,
  'clt|clt-con': 29.9,
  'aus|aus-down': 11.3,
  'aus|aus-round': 28.6,
};

const ROAD_FACTOR = 1.41;

export function getPlace(id) {
  return places.find((p) => p.id === id) || null;
}

export function placesByCity() {
  const out = {};
  for (const p of places) (out[p.city] ||= []).push(p);
  return out;
}

export function distanceBetween(fromId, toId) {
  const a = getPlace(fromId);
  const b = getPlace(toId);
  if (!a || !b || a.id === b.id) return null;

  const measured = ROAD_MILES[`${a.id}|${b.id}`] ?? ROAD_MILES[`${b.id}|${a.id}`];
  if (measured != null) return { miles: measured, estimated: false };

  const miles = haversine(a, b) * ROAD_FACTOR;
  return { miles: Math.round(miles * 10) / 10, estimated: true };
}

export function isAirportTrip(fromId, toId) {
  return Boolean(getPlace(fromId)?.airport || getPlace(toId)?.airport);
}

function haversine(a, b) {
  const R = 3958.8;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
