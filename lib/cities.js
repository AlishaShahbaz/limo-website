/* ============================================================================
   CITY DATA  —  one entry per city page

   Adding a city is adding an object here. The page template, the city index,
   the footer links, the sitemap and the schema all read from this file, so
   nothing else needs editing.

   WHY EVERY FIELD BELOW IS WRITTEN PER CITY
   The first version of this file shared one intro sentence and one set of
   four FAQs across all five cities, with the city name swapped in. Measured
   with the city name removed, any two city pages were 56 to 74 percent
   identical - that is the swap test, and Google treats pages that fail it as
   scaled content. So intro, airportLead, pickupLead, bookedMost, local and
   faqs are now all written for the city they belong to.

   THE FACTS IN `local` AND `faqs` CAME FROM NAMED SOURCES, researched on
   26 December 2026. None of them are invented. Some are operational details
   that change - Nashville's Broadway closure hours, Charlotte's event-day
   pattern, Tampa's South Selmon construction. Check those once or twice a
   year, because a page that states last year's closure time confidently is
   worse than one that says nothing.
   ========================================================================= */

export const cities = [
  {
    "stateSlug": "pennsylvania",
    "citySlug": "philadelphia",
    "updated": "2026-12-26",
    "fares": { "airportId": "phl", "to": ["phl-center","phl-kop"] },
    "cityName": "Philadelphia",
    "stateName": "Pennsylvania",
    "stateAbbr": "PA",
    "title": "Philadelphia Car Service | Black Car & Chauffeur Hire",
    "description": "Private car service in Philadelphia with professional chauffeurs. Black SUVs and sedans for PHL airport runs, Center City meetings and long-distance trips.",
    "h1": "Philadelphia Car Service",
    "intro": "Chauffeured travel across Philadelphia and the counties around it, at a flat rate agreed before the car moves. The city runs on two things a driver has to plan around: the Schuylkill, and whatever is on at the Sports Complex that night.",
    "airportLead": "PHL sits eight miles from Center City, which sounds close and is not on a weekday evening. Give us the flight number instead of a pickup time and the chauffeur is dispatched against the aircraft, so a delay costs you nothing and changes no rate.",
    "pickupLead": "Door to door across the city, the Main Line, Delaware County and into South Jersey. Anywhere further out, send us the pickup address and we price it before you commit.",
    "localTitle": "What a chauffeur plans around in Philadelphia",
    "local": [
      "The Schuylkill Expressway is the problem and everybody knows it. I-76 between City Avenue and Roosevelt Boulevard, and I-676 on its approach to the I-76 interchange, both rank among the worst highway bottlenecks in the country. The known bad windows on I-76 at US-1 are 8 to 9 in the morning and 3 to 5 in the afternoon, and 4 to 6 is the worst of it for both I-76 and the Blue Route.",
      "The road with the city's worst traffic is not actually I-76. By INRIX's measurement it is North Broad Street, which catches people out because it looks like the simple way through.",
      "The South Philadelphia Sports Complex puts more than eight million people through 378 events in a year, and the state is spending $30 million on the congestion around it, including AI-controlled signals and a new ramp onto I-76. Until that lands, a game night is planned for rather than driven into. PennDOT schedules its own I-76 weekend closures around the Phillies and Eagles fixture list, which tells you how seriously the city takes it."
    ],
    "bookedMost": [
      "PHL transfers, flight-tracked, Center City and the Main Line",
      "Pharma and life-sciences visits out to King of Prussia and Conshohocken",
      "Hourly charter on game and concert nights at the Sports Complex",
      "Amtrak connections at 30th Street Station",
      "Wedding and event cars across the city and the suburbs"
    ],
    "neighbourhoods": [
      "Center City",
      "University City",
      "Old City",
      "Northern Liberties",
      "Fishtown",
      "Manayunk",
      "The Main Line — Ardmore, Bryn Mawr, Villanova",
      "King of Prussia",
      "Media and Delaware County",
      "Cherry Hill and South Jersey",
      "Wilmington, DE"
    ],
    "faqs": [
      {
        "q": "How much extra time should I allow on the Schuylkill Expressway?",
        "a": "On a weekday ask for the car an hour earlier than the map suggests. I-76 at US-1 backs up from 8 to 9 in the morning and again from 3 to 5, and 4 to 6 is the worst stretch for both I-76 and the Blue Route. We build that in when we quote rather than discovering it on the day."
      },
      {
        "q": "Is there a better route into Center City than I-76?",
        "a": "Often, yes, and it depends on the hour. Chauffeurs here work the river crossings and the surface routes as alternatives. One thing worth knowing: North Broad Street is not the escape it looks like — by INRIX's count it carries the worst traffic of any road in the city."
      },
      {
        "q": "Can you collect from a Phillies or Eagles game?",
        "a": "Yes, and it is worth booking it as hourly rather than a single pickup. The Sports Complex runs over 300 events a year and the roads around it empty slowly. An hourly booking lets the chauffeur hold a sensible spot and wait rather than circling a closed block."
      },
      {
        "q": "Do you cover the Main Line, King of Prussia and South Jersey?",
        "a": "Yes. The metro here runs well past the city line, and most corporate work we do in Philadelphia ends up in Conshohocken, King of Prussia or across the bridges. All of it is quoted as a flat rate before you book."
      }
    ],
    "airport": {
      "code": "PHL",
      "name": "Philadelphia International Airport",
      "pickup": "Zone 6 on the Arrivals level — sedans, limousines and vans. Zone 5 is taxis, Zone 7 is ride-hailing apps and Zone 8 is charter coaches.",
      "hasPage": true
    }
  },
  {
    "stateSlug": "florida",
    "citySlug": "tampa",
    "updated": "2026-12-26",
    "fares": { "airportId": "tpa", "to": ["tpa-down","tpa-clear"] },
    "cityName": "Tampa",
    "stateName": "Florida",
    "stateAbbr": "FL",
    "title": "Tampa Car Service | Black Car & Chauffeur Hire in FL",
    "description": "Private car service in Tampa with professional chauffeurs. Black SUVs and sedans for TPA airport runs, Westshore business travel and cruise port transfers.",
    "h1": "Tampa Car Service",
    "intro": "Chauffeured cars across Tampa, St. Petersburg and Clearwater, quoted flat before you travel. This is a bay metro rather than a single city, so the honest question on any booking here is which bridge, and at what time.",
    "airportLead": "TPA is close to downtown and consistently rated one of the easier large airports in the country to get out of. Give us the flight number rather than a pickup time and the chauffeur is dispatched against the aircraft.",
    "pickupLead": "Door to door across Hillsborough and Pinellas, both sides of the bay. Cruise pickups and runs beyond the two counties are quoted one by one; tell us the sailing or the address and we come back with a figure.",
    "localTitle": "What a chauffeur plans around in Tampa",
    "local": [
      "The Howard Frankland carries an average of 250,000 vehicles a day, which makes it by far the most travelled bridge in the region and the single biggest variable in any Tampa-to-St. Petersburg quote. A new span opened in 2025, which helped; it did not remove the question.",
      "The Lee Roy Selmon Expressway is the fast way across the city and runs along the northern edge of the cruise port. Traffic on it has risen by more than 80 percent in a decade, and a two-year traffic pattern change for the South Selmon expansion began in October 2026, so downtown routes are not what they were last year.",
      "Cruise work is its own thing here. The terminals sit on Channelside Drive beside Ybor City, and the common mistake is booking a Tampa pickup for a Port Canaveral sailing — that is roughly 85 miles and about an hour and a half away on I-4, and it is a different quote entirely."
    ],
    "bookedMost": [
      "TPA transfers, flight-tracked, both sides of the bay",
      "Cruise terminal runs at Channelside and Port Tampa Bay",
      "Corporate travel between downtown Tampa and St. Petersburg",
      "Beach transfers to Clearwater and St. Pete Beach",
      "Long-distance runs to Orlando and Port Canaveral"
    ],
    "neighbourhoods": [
      "Downtown Tampa",
      "Westshore business district",
      "Ybor City",
      "Harbour Island",
      "Davis Islands",
      "Clearwater",
      "St Petersburg",
      "Port Tampa Bay"
    ],
    "faqs": [
      {
        "q": "How long does it take to cross the bay to St. Petersburg?",
        "a": "It depends entirely on the Howard Frankland, which carries about 250,000 vehicles a day and is the most travelled bridge in the region. We quote the crossing against the time of day you are actually travelling, not an off-peak average, so the figure you are given is the one you pay."
      },
      {
        "q": "Can you collect from the cruise terminals?",
        "a": "Yes. The terminals are on Channelside Drive next to Ybor City, with the Selmon Expressway running along the northern edge of the port. Disembarkation releases several thousand people in a short window, so we book these against the ship rather than against a clock time."
      },
      {
        "q": "Is Tampa the right pickup for a Port Canaveral cruise?",
        "a": "Usually not, and it is worth checking before you book. Port Canaveral is roughly 85 miles from Tampa, about an hour and a half on I-4. It is a long-distance transfer rather than a local one, and we quote it as a flat rate so the traffic on the day is our problem."
      },
      {
        "q": "Has downtown construction changed the routes?",
        "a": "Yes. A two-year traffic pattern change for the South Selmon capacity project started in October 2026, and Selmon traffic is up more than 80 percent over the past decade. Chauffeurs working here adjust for it; we mention it because a visitor following a map will not."
      }
    ],
    "airport": {
      "code": "TPA",
      "name": "Tampa International Airport",
      "pickup": "Ground Transportation Centers Red 1 and Blue 2, both on Level 1 of the main terminal.",
      "hasPage": true
    }
  },
  {
    "stateSlug": "tennessee",
    "citySlug": "nashville",
    "updated": "2026-12-26",
    "fares": { "airportId": "bna", "to": ["bna-down","bna-frank"] },
    "cityName": "Nashville",
    "stateName": "Tennessee",
    "stateAbbr": "TN",
    "title": "Nashville Car Service | Black Car & Chauffeur Hire",
    "description": "Private car service in Nashville with professional chauffeurs. Black SUVs and sedans for BNA airport runs, business travel and nights out on Broadway.",
    "h1": "Nashville Car Service",
    "intro": "Chauffeured cars across Nashville and Middle Tennessee, quoted flat before you travel. Downtown here has a rhythm no map app knows about: Lower Broadway closes to traffic on weekend nights, and where the car can actually stop changes with it.",
    "airportLead": "BNA is close enough to downtown that the drive is short and the kerb is the hard part. Give us the flight number rather than a pickup time and the chauffeur is dispatched against the aircraft.",
    "pickupLead": "Door to door across Davidson County and out into Williamson and Rutherford. Past those three, what the run costs depends on the road it takes, so we work the rate out before anything is booked.",
    "localTitle": "What a chauffeur plans around in Nashville",
    "local": [
      "Lower Broadway closes to vehicles on Friday and Saturday nights, currently between Rep. John Lewis Way and 2nd Avenue from 7:30 in the evening until 1 in the morning. If your night out is on Broadway, the car cannot pull up outside the bar — it meets you a block off, and we tell you which corner when we confirm.",
      "The crowds are the reason. Lower Broadway carries over 16,000 pedestrians on an ordinary day and as many as 200,000 across a weekend, which is among the busiest pedestrian stretches anywhere in the country.",
      "The city has set taxi and loading stands on 2nd Avenue South and 4th Avenue South, and left turns onto Broadway from 4th Avenue northbound are not permitted. A chauffeur who works downtown knows this; a visiting driver following a map does not, and that is where the ten-minute delay comes from."
    ],
    "bookedMost": [
      "BNA transfers, flight-tracked, downtown and Franklin",
      "Broadway nights out, collected off the closure",
      "Healthcare and music-industry corporate travel",
      "Sprinter vans for bachelor and bachelorette parties",
      "Day trips to Leiper's Fork and the distilleries"
    ],
    "neighbourhoods": [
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
    "faqs": [
      {
        "q": "Can the car pick me up on Broadway?",
        "a": "Not on a Friday or Saturday night. Broadway closes to vehicles between Rep. John Lewis Way and 2nd Avenue from 7:30pm to 1am, so the pickup moves to a cross street. We name the exact corner on the booking confirmation rather than leaving you to find the car."
      },
      {
        "q": "Why does my ride-hailing app keep moving the pickup point downtown?",
        "a": "Because the closure and the pedestrian volume push vehicles off Broadway and onto a handful of permitted stands — 2nd Avenue South and 4th Avenue South among them. A pre-booked chauffeur has an agreed meeting point from the start, which is the difference on a busy night."
      },
      {
        "q": "How early should I book for a bachelorette weekend?",
        "a": "A week or more for a Sprinter van, and longer over a holiday weekend or a big event date. Nashville's weekend demand for larger vehicles is genuinely higher than its weekday demand, which is not true of most cities we cover."
      },
      {
        "q": "Do you run out to Franklin, Leiper's Fork and the distilleries?",
        "a": "Yes. Anything beyond the city is quoted as a flat rate or booked hourly if you want the car to wait between stops, which for a distillery day is usually the cheaper of the two."
      }
    ],
    "airport": {
      "code": "BNA",
      "name": "Nashville International Airport",
      "pickup": "The South Wing Pick-Up Area of the Ground Transportation Center, on Level 1 of Terminal Garage 2 — follow the covered sidewalk signed LIMO - TAXI.",
      "hasPage": true
    }
  },
  {
    "stateSlug": "north-carolina",
    "citySlug": "charlotte",
    "updated": "2026-12-26",
    "fares": { "airportId": "clt", "to": ["clt-up","clt-con"] },
    "cityName": "Charlotte",
    "stateName": "North Carolina",
    "stateAbbr": "NC",
    "title": "Charlotte Car Service NC | Black Car & Chauffeur Hire",
    "description": "Private car service in Charlotte, NC. Black SUVs and sedans for CLT airport runs, Uptown banking meetings and corporate travel. Flat rates and 24/7 dispatch.",
    "h1": "Charlotte Car Service",
    "intro": "Chauffeured travel across Charlotte and the surrounding counties, at a flat rate agreed in advance. Uptown is small, well organised and completely rearranged on an event day, which is the thing worth planning for here.",
    "airportLead": "CLT is one of the busiest connecting airports in the country and sits close to Uptown. Give us the flight number rather than a pickup time, and the chauffeur is dispatched against the aircraft.",
    "pickupLead": "Door to door across Mecklenburg County and out towards Concord, Huntersville and the lake. Pickups beyond those, the far side of the lake included, carry their own quote.",
    "localTitle": "What a chauffeur plans around in Charlotte",
    "local": [
      "Bank of America Stadium sits in the middle of Uptown rather than out by a ring road, so an event there reorganises the street grid rather than one car park. Under the current event-day plan, closures start at 9 in the morning and the roads reopen around 11 to 11:30 at night, and after a major event traffic is pushed away from the stadium on both sides of Morehead Street.",
      "One permanent quirk catches visiting drivers every time: there is no westbound traffic on Trade Street between Graham and I-77. The way out to the interstate is 4th or 6th Street.",
      "From the airport the route Uptown is Josh Birmingham Parkway, then about a mile and a half to Billy Graham Parkway south, then I-77 north. It is short on a clear run and much less so on an event evening, which is why we quote the two differently."
    ],
    "bookedMost": [
      "CLT transfers, flight-tracked, Uptown and SouthPark",
      "Banking and corporate client collection in Uptown",
      "Panthers and Charlotte FC nights, booked hourly",
      "Charlotte Motor Speedway race weekends at Concord",
      "Weddings and events out towards Lake Norman"
    ],
    "neighbourhoods": [
      "Uptown",
      "SouthPark",
      "Ballantyne",
      "NoDa",
      "Dilworth",
      "Concord",
      "Matthews",
      "Huntersville"
    ],
    "faqs": [
      {
        "q": "Where does the car meet me after a Panthers or Charlotte FC match?",
        "a": "Not outside the stadium. Event-day closures around Bank of America Stadium run from about 9am until 11 or 11:30pm, and afterwards traffic is directed away on both sides of Morehead Street. We agree a meeting point a few blocks out, which gets you moving sooner than waiting on a closed kerb."
      },
      {
        "q": "How long should I allow from CLT to Uptown?",
        "a": "On a clear run it is a short drive — Josh Birmingham Parkway to Billy Graham Parkway south, then I-77 north. On an event evening it is a different journey entirely, so tell us what is on and we quote against that rather than against the map."
      },
      {
        "q": "Do you cover Concord and the Speedway?",
        "a": "Yes, and race weekends need booking well ahead. Traffic builds on I-85, US-29 and NC-49 around a Speedway event, so these are quoted as a flat rate with the delay priced in rather than billed to you afterwards."
      },
      {
        "q": "Can you do a multi-stop day around Uptown and SouthPark?",
        "a": "That is what hourly charter is for. The car and chauffeur stay with you between stops, which in Uptown matters more than usual because parking a vehicle and bringing it back costs more time than waiting does."
      }
    ],
    "airport": {
      "code": "CLT",
      "name": "Charlotte Douglas International Airport",
      "pickup": "One of the three inside commercial lanes on the Arrivals level, reopened under the Terminal Curb Front project.",
      "hasPage": true
    }
  },
  {
    "stateSlug": "texas",
    "citySlug": "austin",
    "updated": "2026-12-26",
    "fares": { "airportId": "aus", "to": ["aus-down","aus-round"] },
    "cityName": "Austin",
    "stateName": "Texas",
    "stateAbbr": "TX",
    "title": "Austin Car Service | Black Car & Chauffeur Hire, TX",
    "description": "Private car service in Austin with professional chauffeurs. Black SUVs and sedans for AUS airport runs, The Domain business travel and downtown events.",
    "h1": "Austin Car Service",
    "intro": "Chauffeured travel across Austin and Central Texas, at a flat rate agreed before the car moves. One road shapes nearly every journey in this city, and pretending otherwise is how a booking goes wrong here.",
    "airportLead": "AUS is a straightforward airport with one working terminal, and the drive into town is short when I-35 allows. Give us the flight number rather than a pickup time and the chauffeur is dispatched against the aircraft.",
    "pickupLead": "Door to door across Austin and out to Round Rock, Georgetown and the Hill Country. Drive times into the Hill Country vary widely between addresses, so those runs are priced individually.",
    "localTitle": "What a chauffeur plans around in Austin",
    "local": [
      "I-35 through downtown is the most congested roadway in the state of Texas, and the numbers are not close. A trip that takes 30 minutes in free flow runs closer to 75 at rush hour, and the planning index says allow over 150 minutes if you genuinely cannot be late. More than 173,000 vehicles use that stretch daily, adding an average of 56 minutes at peak.",
      "MoPac, which is Loop 1, runs parallel on the west side and is the usual alternative into downtown from Westlake, Tarrytown and the Domain. Whether it is actually faster depends on the hour, and that judgement is most of what a local chauffeur is for.",
      "Austin's calendar does the rest. A race weekend at Circuit of the Americas, a festival, or a conference changes the arithmetic on every route in the city, so for those dates we quote against the event rather than against the distance."
    ],
    "bookedMost": [
      "AUS transfers, flight-tracked, downtown and The Domain",
      "Tech corporate travel between downtown and The Domain",
      "Circuit of the Americas race weekends",
      "Festival and conference transport downtown",
      "Hill Country winery and distillery days"
    ],
    "neighbourhoods": [
      "Downtown Austin",
      "The Domain",
      "Rainey Street",
      "South Congress",
      "East Austin",
      "Round Rock",
      "Circuit of the Americas"
    ],
    "faqs": [
      {
        "q": "How bad is I-35 really, and how do you allow for it?",
        "a": "It is the most congested roadway in Texas. A 30-minute run becomes about 75 minutes at rush hour, and the official planning figure for a trip you cannot be late for is over 150 minutes. We quote against the time you are actually travelling, so the number you are given already has this in it."
      },
      {
        "q": "Will the chauffeur use MoPac instead?",
        "a": "Sometimes. MoPac runs parallel to I-35 on the west side and is the usual alternative from Westlake, Tarrytown and The Domain, but it is not automatically quicker. Picking between the two on the day, with the traffic in front of them, is the chauffeur's call."
      },
      {
        "q": "Do you cover Circuit of the Americas on a race weekend?",
        "a": "Yes, and book early. A race weekend changes traffic across the whole city, not only around the circuit, so these are quoted as flat rates with the delay priced in. Hourly works better if you want the car held between sessions."
      },
      {
        "q": "Can you do a Hill Country winery day from Austin?",
        "a": "Yes, and hourly is almost always the right way to book it. The driving between stops is short and the waiting is long, so paying for the car by the hour costs less than quoting each leg separately — and nobody in the party has to drive."
      }
    ],
    "airport": {
      "code": "AUS",
      "name": "Austin-Bergstrom International Airport",
      "pickup": "The Barbara Jordan Terminal, where chauffeurs are permitted to meet you inside at baggage claim. The South Terminal closed on 1 April 2026.",
      "hasPage": true
    }
  }
];

export function getCity(stateSlug, citySlug) {
  return cities.find((c) => c.stateSlug === stateSlug && c.citySlug === citySlug);
}

/* Used by the footer and the city index. */
export const cityLinks = cities.map((c) => ({
  href: `/${c.stateSlug}/${c.citySlug}`,
  label: `${c.cityName}, ${c.stateAbbr}`,
}));
