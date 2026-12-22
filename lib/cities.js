/* ============================================================================
   CITY DATA  —  one entry per city page

   Adding a city is adding an object here. The page template, the city index,
   the footer links, the sitemap and the schema all read from this file, so
   nothing has to be edited in six places again.

   NOTE ON CONTENT: the pages these drive are currently close to identical
   apart from the city name and the neighbourhood list. Google treats
   swap-the-city-name pages as scaled content. Each city needs genuinely
   different material — its own airport detail, its own routes and drive
   times, its own events — before this site is pushed hard in search.
   ========================================================================= */

export const cities = [
  {
    stateSlug: "pennsylvania",
    stateName: "Pennsylvania",
    stateAbbr: "PA",
    citySlug: "philadelphia",
    cityName: "Philadelphia",
    title: "Philadelphia Car Service | Black Car & Chauffeur Hire",
    description: "Private car service in Philadelphia with professional chauffeurs. Black SUVs and sedans for PHL airport runs, Center City meetings and long-distance trips.",
    h1: "Philadelphia Car Service",
    intro: "Private car service across Philadelphia and the region around it, with a professional chauffeur and a flat rate agreed before you travel. Sedans, SUVs and Sprinter vans, booked for airport runs, corporate travel, events and long-distance trips.",
    neighbourhoods: [
      "Center City",
      "University City",
      "Old City",
      "Northern Liberties",
      "Fishtown",
      "Manayunk",
      "The Main Line \u2014 Ardmore, Bryn Mawr, Villanova",
      "King of Prussia",
      "Media and Delaware County",
      "Cherry Hill and South Jersey",
      "Wilmington, DE"
    ],
    faqs: [
      {
        q: "How far in advance should I book a car in Philadelphia?",
        a: "Twenty-four hours is comfortable for a sedan or SUV on an ordinary weekday. Book days ahead for a van, a child seat, a holiday weekend or any date when the city has a major event on."
      },
      {
        q: "What happens if my flight is delayed?",
        a: "Nothing you need to manage. We track the flight number on the booking, so the chauffeur is dispatched against the actual landing time and the flat rate does not change."
      },
      {
        q: "Is limo service and car service the same thing in Philadelphia?",
        a: "Yes. Both describe a pre-booked chauffeured vehicle. Which word people use varies by city, and only a stretch limousine means something materially different."
      },
      {
        q: "Do you cover long-distance trips out of the city?",
        a: "Yes, quoted as a flat rate rather than hourly, so traffic on the way is our problem and not a line on your invoice."
      }
    ],
    airport: {
      code: "PHL",
      name: "Philadelphia International Airport",
      pickup: "Zone 6 on the Arrivals level \u2014 sedans, limousines and vans. Zone 5 is taxis, Zone 7 is ride-hailing apps and Zone 8 is charter coaches.",
      hasPage: true
    }
  },

  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "tampa",
    cityName: "Tampa",
    title: "Tampa Car Service | Black Car & Chauffeur Hire in FL",
    description: "Private car service in Tampa with professional chauffeurs. Black SUVs and sedans for TPA airport runs, Westshore business travel and cruise port transfers.",
    h1: "Tampa Car Service",
    intro: "Private car service across Tampa and the region around it, with a professional chauffeur and a flat rate agreed before you travel. Sedans, SUVs and Sprinter vans, booked for airport runs, corporate travel, events and long-distance trips.",
    neighbourhoods: [
      "Downtown Tampa",
      "Westshore business district",
      "Ybor City",
      "Harbour Island",
      "Davis Islands",
      "Clearwater",
      "St Petersburg",
      "Port Tampa Bay"
    ],
    faqs: [
      {
        q: "How far in advance should I book a car in Tampa?",
        a: "Twenty-four hours is comfortable for a sedan or SUV on an ordinary weekday. Book days ahead for a van, a child seat, a holiday weekend or any date when the city has a major event on."
      },
      {
        q: "What happens if my flight is delayed?",
        a: "Nothing you need to manage. We track the flight number on the booking, so the chauffeur is dispatched against the actual landing time and the flat rate does not change."
      },
      {
        q: "Is limo service and car service the same thing in Tampa?",
        a: "Yes. Both describe a pre-booked chauffeured vehicle. Which word people use varies by city, and only a stretch limousine means something materially different."
      },
      {
        q: "Do you cover long-distance trips out of the city?",
        a: "Yes, quoted as a flat rate rather than hourly, so traffic on the way is our problem and not a line on your invoice."
      }
    ],
    airport: {
      code: "TPA",
      name: "Tampa International Airport",
      pickup: "Ground Transportation Centers Red 1 and Blue 2, both on Level 1 of the main terminal.",
      hasPage: false
    }
  },

  {
    stateSlug: "tennessee",
    stateName: "Tennessee",
    stateAbbr: "TN",
    citySlug: "nashville",
    cityName: "Nashville",
    title: "Nashville Car Service | Black Car & Chauffeur Hire",
    description: "Private car service in Nashville with professional chauffeurs. Black SUVs and sedans for BNA airport runs, business travel and nights out on Broadway.",
    h1: "Nashville Car Service",
    intro: "Private car service across Nashville and the region around it, with a professional chauffeur and a flat rate agreed before you travel. Sedans, SUVs and Sprinter vans, booked for airport runs, corporate travel, events and long-distance trips.",
    neighbourhoods: [
      "Downtown and Broadway",
      "The Gulch",
      "East Nashville",
      "Germantown",
      "Green Hills",
      "Franklin",
      "Brentwood",
      "Music City Center",
      "Bridgestone Arena"
    ],
    faqs: [
      {
        q: "How far in advance should I book a car in Nashville?",
        a: "Twenty-four hours is comfortable for a sedan or SUV on an ordinary weekday. Book days ahead for a van, a child seat, a holiday weekend or any date when the city has a major event on."
      },
      {
        q: "What happens if my flight is delayed?",
        a: "Nothing you need to manage. We track the flight number on the booking, so the chauffeur is dispatched against the actual landing time and the flat rate does not change."
      },
      {
        q: "Is limo service and car service the same thing in Nashville?",
        a: "Yes. Both describe a pre-booked chauffeured vehicle. Which word people use varies by city, and only a stretch limousine means something materially different."
      },
      {
        q: "Do you cover long-distance trips out of the city?",
        a: "Yes, quoted as a flat rate rather than hourly, so traffic on the way is our problem and not a line on your invoice."
      }
    ],
    airport: {
      code: "BNA",
      name: "Nashville International Airport",
      pickup: "The South Wing Pick-Up Area of the Ground Transportation Center, on Level 1 of Terminal Garage 2 \u2014 follow the covered sidewalk signed LIMO - TAXI.",
      hasPage: true
    }
  },

  {
    stateSlug: "north-carolina",
    stateName: "North Carolina",
    stateAbbr: "NC",
    citySlug: "charlotte",
    cityName: "Charlotte",
    title: "Charlotte Car Service NC | Black Car & Chauffeur Hire",
    description: "Private car service in Charlotte, NC. Black SUVs and sedans for CLT airport runs, Uptown banking meetings and corporate travel. Flat rates and 24/7 dispatch.",
    h1: "Charlotte Car Service",
    intro: "Private car service across Charlotte and the region around it, with a professional chauffeur and a flat rate agreed before you travel. Sedans, SUVs and Sprinter vans, booked for airport runs, corporate travel, events and long-distance trips.",
    neighbourhoods: [
      "Uptown",
      "SouthPark",
      "Ballantyne",
      "NoDa",
      "Dilworth",
      "Concord",
      "Matthews",
      "Huntersville"
    ],
    faqs: [
      {
        q: "How far in advance should I book a car in Charlotte?",
        a: "Twenty-four hours is comfortable for a sedan or SUV on an ordinary weekday. Book days ahead for a van, a child seat, a holiday weekend or any date when the city has a major event on."
      },
      {
        q: "What happens if my flight is delayed?",
        a: "Nothing you need to manage. We track the flight number on the booking, so the chauffeur is dispatched against the actual landing time and the flat rate does not change."
      },
      {
        q: "Is limo service and car service the same thing in Charlotte?",
        a: "Yes. Both describe a pre-booked chauffeured vehicle. Which word people use varies by city, and only a stretch limousine means something materially different."
      },
      {
        q: "Do you cover long-distance trips out of the city?",
        a: "Yes, quoted as a flat rate rather than hourly, so traffic on the way is our problem and not a line on your invoice."
      }
    ],
    airport: {
      code: "CLT",
      name: "Charlotte Douglas International Airport",
      pickup: "One of the three inside commercial lanes on the Arrivals level, reopened under the Terminal Curb Front project.",
      hasPage: false
    }
  },

  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "austin",
    cityName: "Austin",
    title: "Austin Car Service | Black Car & Chauffeur Hire, TX",
    description: "Private car service in Austin with professional chauffeurs. Black SUVs and sedans for AUS airport runs, The Domain business travel and downtown events.",
    h1: "Austin Car Service",
    intro: "Private car service across Austin and the region around it, with a professional chauffeur and a flat rate agreed before you travel. Sedans, SUVs and Sprinter vans, booked for airport runs, corporate travel, events and long-distance trips.",
    neighbourhoods: [
      "Downtown Austin",
      "The Domain",
      "Rainey Street",
      "South Congress",
      "East Austin",
      "Round Rock",
      "Circuit of the Americas"
    ],
    faqs: [
      {
        q: "How far in advance should I book a car in Austin?",
        a: "Twenty-four hours is comfortable for a sedan or SUV on an ordinary weekday. Book days ahead for a van, a child seat, a holiday weekend or any date when the city has a major event on."
      },
      {
        q: "What happens if my flight is delayed?",
        a: "Nothing you need to manage. We track the flight number on the booking, so the chauffeur is dispatched against the actual landing time and the flat rate does not change."
      },
      {
        q: "Is limo service and car service the same thing in Austin?",
        a: "Yes. Both describe a pre-booked chauffeured vehicle. Which word people use varies by city, and only a stretch limousine means something materially different."
      },
      {
        q: "Do you cover long-distance trips out of the city?",
        a: "Yes, quoted as a flat rate rather than hourly, so traffic on the way is our problem and not a line on your invoice."
      }
    ],
    airport: {
      code: "AUS",
      name: "Austin-Bergstrom International Airport",
      pickup: "The Barbara Jordan Terminal, where chauffeurs are permitted to meet you inside at baggage claim. The South Terminal closed on 1 April 2026.",
      hasPage: false
    }
  },
];

export function getCity(stateSlug, citySlug) {
  return cities.find((c) => c.stateSlug === stateSlug && c.citySlug === citySlug);
}

/* Used by the footer and the city index. */
export const cityLinks = cities.map((c) => ({
  href: `/${c.stateSlug}/${c.citySlug}`,
  label: `${c.cityName}, ${c.stateAbbr}`,
}));
