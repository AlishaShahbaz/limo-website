/* ============================================================================
   ROUTE PAGES

   One page per airport-to-destination journey. These exist because the
   map-pack check on 28 Dec 2026 found that "[service] [city]" searches put a
   block of local businesses above every organic result - closed to us, since
   there is no US address - while journey-phrased searches ("nashville airport
   to downtown car service", "philadelphia airport to king of prussia car
   service") show no map pack at all, and an AI Overview that answers with a
   price, a distance and a road.

   THE RULE THAT GOVERNS THIS FILE: a route gets a page only if the distance
   between its two places is MEASURED in lib/places.js. Every other pair is a
   straight-line estimate that can be 20% out, and a fare that is 20% wrong is
   worse than no fare at all. Ten pairs are measured; there are ten pages.

   Each route carries its own researched facts - the road, the time, what goes
   wrong on it, where the car waits at that airport, and why people make that
   particular trip. None of it is shared between pages. Two route pages that
   differ only by the place name are the scaled-content failure the playbook
   warns about, and they would be worth less than one page that says something.

   Sources are recorded per route and shown on the page. Figures that came
   from a competitor's marketing are not used.
   ========================================================================= */

export const routes = [
  /* ---------------------------------------------------------------- PHL --- */
  {
    slug: 'phl-to-center-city-philadelphia',
    fromId: 'phl',
    toId: 'phl-center',
    stateSlug: 'pennsylvania',
    citySlug: 'philadelphia',
    cityName: 'Philadelphia',
    code: 'PHL',
    airportName: 'Philadelphia International Airport',
    destination: 'Center City',
    updated: '2026-12-30',

    title: 'PHL to Center City Car Service | Flat Rate, Agreed First',
    description:
      'Private car service from PHL to Center City Philadelphia. 9.4 measured miles, the fare agreed before you book, and the Zone 6 pickup the airport assigns.',
    h1: 'PHL to Center City Car Service',

    typicalMinutes: '20 to 35',
    worstCase:
      'an hour or more when the Schuylkill is backed up and there is something on at the Sports Complex',

    pickup:
      'Philadelphia International assigns ground transport by numbered zone, and a pre-booked sedan, SUV or van is not where the taxi queue is. Sedans, limousines and vans use Zone 6 on the Commercial Transportation Roadway. Taxis use Zone 5 and the ride apps use Zone 7, so following the crowd out of baggage claim takes you to the wrong kerb.',

    road: [
      'The two ways into Center City are I-95 north to the Vine Street Expressway, or I-76 west along the Schuylkill. Which one is quicker changes by the hour, and on a bad afternoon the honest answer is that both are slow.',
      'The Schuylkill Expressway is the known problem. I-76 between City Avenue and Roosevelt Boulevard, and I-676 where it meets I-76, are among the worst highway bottlenecks in the United States. The bad windows run 8 to 9 in the morning and 3 to 5 in the afternoon, and 4 to 6 is the worst of it.',
      'The road with the city\u2019s worst traffic is not the Schuylkill at all. By INRIX\u2019s measurement it is North Broad Street, which catches people out precisely because it looks like the simple way through.',
      'The South Philadelphia Sports Complex runs 378 events a year and puts more than eight million people through them. A game night is planned around rather than driven into; PennDOT even schedules its own I-76 weekend closures around the Phillies and Eagles fixture list.',
    ],

    whoTakesIt:
      'Arrivals heading for a hotel or an office in Center City, Old City or University City, and the return leg out to an early flight.',

    vsRideshare: [
        'Philadelphia is the one route on this site where a cheaper fixed price exists, and we will say so plainly. The Philadelphia Parking Authority sets a regulated taxi flat rate of $32.00 one way between the airport and the Center City Zone, unchanged since February 2023, with a dollar added for each passenger after the first on the way in. If the only thing that matters is the lowest fixed number, the taxi rank at Zone 5 wins.',
        'What that flat rate does not buy is a car assigned to your flight before you landed, a chauffeur watching the aircraft rather than the arrivals board, or a total with the gratuity already inside it. Ride apps are a different proposition again: Uber states on its own PHL page that it offers no flat rate here, so the price is set by demand at the moment you land, which at an airport is the moment demand is highest.',
      ],

    luggageNote:
      'Center City runs are mostly one or two people with a case each, which is a sedan. The exception is a family in for a long weekend, where the third case and the pushchair force the SUV rather than the number of passengers.',

    returnLeg:
      'Going back out is the harder direction. The flat rate applies both ways for a taxi, but the Schuylkill eastbound between 8 and 9 in the morning is where early departures are lost, and I-676 feeding onto it is the pinch. For a flight before about 10 we will normally suggest leaving Center City earlier than the 20 to 35 minutes on this page would imply. The return is quoted the same way, as a figure agreed before the car moves.',

    delayNote:
      'A late arrival has one consolation on this route. After about 7 in the evening both the Schuylkill and I-95 run at the quick end of the range, so a flight that lands two hours down often reaches Center City faster than it would have on time.',

    faqs: [
      {
        q: 'How long does PHL to Center City take?',
        a: 'Usually 20 to 35 minutes for the 9.4 measured miles. Between 4 and 6 in the afternoon, or on a Sports Complex event night, it can pass an hour. The fare does not change either way, because it is agreed before the car moves.',
      },
      {
        q: 'Where does the car meet me at PHL?',
        a: 'Zone 6 on the Commercial Transportation Roadway, which is where the airport puts pre-booked sedans, limousines and vans. That is a different kerb from the taxi rank at Zone 5 and the ride-app pickup at Zone 7. Your confirmation carries the terminal-specific instruction.',
      },
      {
        q: 'How early should the car collect me for a flight out of Center City?',
        a: 'For anything before about 10 in the morning, earlier than the 20 to 35 minutes on this page would suggest. The Schuylkill eastbound between 8 and 9 is where early departures are lost, and I-676 feeding onto it is the pinch. The collection time on your confirmation accounts for it, and the fare does not change either way.',
      },
      {
        q: 'Does a game at the Sports Complex change the journey?',
        a: 'It can. The South Philadelphia Sports Complex runs 378 events a year, and PennDOT schedules its own I-76 weekend closures around the Phillies and Eagles fixture list. On an event evening the chauffeur plans around the Complex rather than driving into it, which is part of what a fare agreed in advance is paying for.',
      },
    ],

    sources: [
      { label: 'Philadelphia Parking Authority taxicab tariff', note: '$32.00 flat rate between PHL and the Center City Zone, effective 6 February 2023; $1 per extra passenger from the airport' },
      { label: 'PHL ground transportation zones', note: 'Zone 6 for sedans, limousines and vans; Zone 5 taxis; Zone 7 ride apps' },
      { label: 'INRIX congestion ranking', note: 'I-76 and I-676 bottlenecks; North Broad Street the city\u2019s worst road' },
      { label: 'PennDOT', note: '$30m Sports Complex congestion programme; I-76 closures scheduled around fixtures' },
    ],
  },

  {
    slug: 'phl-to-king-of-prussia',
    fromId: 'phl',
    toId: 'phl-kop',
    stateSlug: 'pennsylvania',
    citySlug: 'philadelphia',
    cityName: 'Philadelphia',
    code: 'PHL',
    airportName: 'Philadelphia International Airport',
    destination: 'King of Prussia',
    updated: '2026-12-30',

    title: 'PHL to King of Prussia Car Service | Flat Rate Agreed First',
    description:
      'Private car service from PHL to King of Prussia. 25.8 measured miles up the Schuylkill, the fare fixed before you book, and flight-tracked pickup at Zone 6.',
    h1: 'PHL to King of Prussia Car Service',

    typicalMinutes: '25 to 40',
    worstCase:
      'double that on a weekday afternoon, when westbound I-76 is the single slowest thing in the region',

    pickup:
      'Pre-booked cars load at Zone 6 on the Commercial Transportation Roadway, the zone Philadelphia International assigns to sedans, limousines and vans. Zone 5 is the taxi rank and Zone 7 is for the ride apps, so the signs most passengers follow lead somewhere else.',

    road: [
      'The run is I-76 west - the Schuylkill Expressway - for about twenty miles, then out onto US-202. There is no clever alternative; the Schuylkill is the road, which is why the time of day matters more here than on any other route we price.',
      'Off-peak this is a 25 to 40 minute drive. Weekday I-76 west regularly doubles it. The afternoon peak between 4 and 6 is the window to plan around, and a meeting booked for 5pm is a meeting that should leave the airport before 3.',
      'King of Prussia sits where I-76, the Pennsylvania Turnpike at I-276, and US-202 all meet. That junction is the reason the corporate parks are there and the reason the approach backs up: every through-route in the region passes the same few ramps.',
      'The mall, the office parks and the Turnpike interchange share one corridor. On a December Saturday the retail traffic is the constraint rather than the commute, which is the opposite of the weekday pattern.',
    ],

    whoTakesIt:
      'Pharmaceutical and life-sciences travel more than anything else. Pfizer, GSK, Cencora, UnitedHealth and Vertex all sit in or beside Upper Merion, and the corridor along US-202 is one of the densest concentrations of that work anywhere in the country.',

    vsRideshare: [
        'The regulated flat rate that covers PHL into Center City stops at the edge of the Center City Zone, and King of Prussia is roughly twenty miles beyond it. A taxi out here runs on the meter the whole way: a flag drop, then a charge for every tenth of a mile, including the tenths spent stationary on the Schuylkill. The fare is decided by the traffic, which is the one thing nobody can predict on I-76.',
        'Ride apps have no flat rate at PHL at all, by Uber\u2019s own statement, so an app price is whatever demand says when you land. The figure on this page covers the 25.8 measured miles whatever the road does, and the gratuity and the airport fee are already inside it.',
      ],

    luggageNote:
      'This is a business road. One traveller with a carry-on and a laptop bag is the common case and takes a sedan. The SUV comes out when two or three colleagues arrive on the same flight with sample cases or demonstration kit between them.',

    returnLeg:
      'The morning run back is the one to plan. US-202 south into I-76 east is the commuter direction and the Schuylkill is at its worst between 8 and 9, so a mid-morning flight out of PHL wants a departure from King of Prussia that looks early on paper. Evening returns are usually at the fast end of the 25 to 40 minutes. Either direction is quoted the same way.',

    delayNote:
      'Late arrivals into King of Prussia are ordinary here. The corridor\u2019s hotels sit along US-202 and the drive is quickest once the office traffic has gone, so an evening delay usually costs you less time on the road rather than more.',

    faqs: [
      {
        q: 'How long is PHL to King of Prussia?',
        a: '25.8 measured miles, normally 25 to 40 minutes on I-76 west. A weekday afternoon can double it. Because the fare is agreed before the car moves, a slow Schuylkill costs you time rather than money.',
      },
      {
        q: 'Which road does the car take?',
        a: 'I-76 west along the Schuylkill Expressway, then US-202. There is no faster parallel route, so the chauffeur plans the departure time rather than the roads.',
      },
      {
        q: 'Can the car wait between meetings in King of Prussia?',
        a: 'Yes, that is hourly charter rather than a transfer: the car and chauffeur stay with you, four-hour minimum for a sedan, SUV or Sprinter. It usually works out better than two one-way fares once there is more than one stop.',
      },
      {
        q: 'Do you cover Conshohocken, Wayne and the Main Line as well?',
        a: 'Yes. Those sit on the same corridor and are quoted the same way, at a flat rate agreed before booking.',
      },
    ],

    sources: [
      { label: 'Philadelphia Parking Authority taxicab tariff', note: 'The PHL flat rate applies only within the Center City Zone; King of Prussia is outside it and runs on the meter' },
      { label: 'PHL ground transportation zones', note: 'Zone 6 for pre-booked sedans, limousines and vans' },
      { label: 'Upper Merion / King of Prussia employer profile', note: 'Pfizer, GSK, Cencora, UnitedHealth, Vertex along the US-202 corridor' },
      { label: 'Regional drive-time guidance', note: '25\u201340 minutes PHL\u2013KOP off-peak via I-76; roughly doubled at weekday peak' },
    ],
  },

  /* ---------------------------------------------------------------- BNA --- */
  {
    slug: 'bna-to-downtown-nashville',
    fromId: 'bna',
    toId: 'bna-down',
    stateSlug: 'tennessee',
    citySlug: 'nashville',
    cityName: 'Nashville',
    code: 'BNA',
    airportName: 'Nashville International Airport',
    destination: 'Downtown Nashville',
    updated: '2026-12-30',

    title: 'BNA to Downtown Nashville Car Service | Flat Rate First',
    description:
      'Private car service from BNA to downtown Nashville. 9.1 measured miles, a fare agreed before you book, and the Broadway closure your chauffeur plans around.',
    h1: 'BNA to Downtown Nashville Car Service',

    typicalMinutes: '15 to 30',
    worstCase:
      'longer on a Friday or Saturday night, when Broadway itself is shut and the drop-off moves a block or two',

    pickup:
      'Every pre-arranged car at BNA loads at the Ground Transportation Center on Level 1 of Terminal Garage 2, with limousine and courtesy-car pickups in its South Wing. Collect bags on Level 2, follow the Ground Transportation signs and go down one level. Rideshare uses Zones B and C of the same building, so the walk is the same but the lane is not.',

    road: [
      'The drive itself is short - 9.1 measured miles - and almost never the problem. What changes the journey is what is happening on Broadway when you arrive.',
      'Lower Broadway closes to traffic on Friday and Saturday nights from 7:30pm to 1am, between Rep. John Lewis Way and 2nd Avenue. A car cannot reach a Broadway address in that window, so the drop-off moves to 2nd Avenue South or 4th Avenue South and the last part is on foot.',
      'The pedestrian volume is the reason. Broadway carries about 16,000 people on foot on an ordinary day and up to 200,000 across a busy weekend, which is why the barriers go up rather than the traffic being managed around them.',
      'There is no left turn onto Broadway from 4th Avenue northbound. It is a small thing that costs a circuit of the block if the driver does not know it, and most apps will route you into it.',
    ],

    whoTakesIt:
      'Hotel arrivals on and around Broadway, Music Row meetings, and the Friday-night trip where knowing the closure matters more than knowing the route.',

    vsRideshare: [
        'At BNA the honest comparison is not about walking distance. Ride apps collect from the Ground Transportation Center on Level 1 of Terminal Garage 2, Lyft from Ride App Zone A and Uber from Zones B and C, and our cars use the South Wing of the same building. You are going to the same place either way.',
        'The difference is what happens once you are there. BNA now requires ride-app drivers to use the Ground Transportation Center for both drop-off and pickup, and travellers were told to allow about ten extra minutes when that came in. An app driver is matched from a queue after you request; a booked car is already in the South Wing with your name on it. The app price also moves with demand, which on a Friday night into Broadway is rather the point.',
      ],

    luggageNote:
      'Downtown arrivals split in two. Business travellers with a case each fit a sedan. The other half of this route is groups, from a bachelorette party to a band with instrument cases, and there the Sprinter is chosen for its fifteen bags rather than its fourteen seats.',

    returnLeg:
      'Coming back out, I-40 east to the airport is short and usually kind. Lower Broadway is the complication: it closes to vehicles on Friday and Saturday evenings between Rep. John Lewis Way and 2nd Avenue, so a pickup from a bar or hotel in that block has to be set a street back. We put the exact spot on the confirmation rather than leave the chauffeur circling. The return fare is fixed the same way as the inbound one.',

    delayNote:
      'BNA is a connecting airport for much of its traffic, so a delay upstream usually arrives here as a late aircraft rather than a cancelled one. That is exactly the case the flight number is for, because the pickup simply moves with it.',

    faqs: [
      {
        q: 'How long does BNA to downtown take?',
        a: 'Usually 15 to 30 minutes for the 9.1 measured miles. The drive is rarely the issue; a Friday or Saturday night arrival is, because Broadway is closed to vehicles from 7:30pm.',
      },
      {
        q: 'Can the car drop me on Broadway at night?',
        a: 'Not between 7:30pm and 1am on Friday and Saturday, when the street is closed between Rep. John Lewis Way and 2nd Avenue. The nearest legal drop is 2nd Avenue South or 4th Avenue South, and your chauffeur will take you to whichever is closer to your door.',
      },
      {
        q: 'Where do I meet the car at BNA?',
        a: 'The Ground Transportation Center on Level 1 of Terminal Garage 2 - the South Wing is the designated area for limousine and pre-arranged pickups. Follow the Ground Transportation signs down from baggage claim.',
      },
      {
        q: 'Is the fare different at night?',
        a: 'No. The rate is the same at 3am as at 3pm, and it is agreed before you book. Gratuity and the airport fee are already inside the total.',
      },
    ],

    sources: [
      { label: 'Nashville International Airport ground transportation', note: 'Ride apps at the Ground Transportation Center, Level 1 of Terminal Garage 2: Lyft Zone A, Uber Zones B and C' },
      { label: 'Nashville International Airport ground transportation', note: 'Ground Transportation Center, Level 1, Terminal Garage 2; South Wing for limousine pickups' },
      { label: 'Metro Nashville', note: 'Lower Broadway vehicle closure Fri\u2013Sat 7:30pm\u20131am, Rep. John Lewis Way to 2nd Ave' },
    ],
  },

  {
    slug: 'bna-to-franklin',
    fromId: 'bna',
    toId: 'bna-frank',
    stateSlug: 'tennessee',
    citySlug: 'nashville',
    cityName: 'Nashville',
    code: 'BNA',
    airportName: 'Nashville International Airport',
    destination: 'Franklin and Cool Springs',
    updated: '2026-12-30',

    title: 'BNA to Franklin Car Service | Cool Springs Flat Rate',
    description:
      'Private car service from BNA to Franklin and Cool Springs. 22.5 measured miles down I-65, flight-tracked, with the fare agreed before you book.',
    h1: 'BNA to Franklin Car Service',

    typicalMinutes: '30 to 45',
    worstCase:
      '45 to 55 when the northbound commute and an afternoon flight bank land on I-65 together',

    pickup:
      'Pre-arranged cars collect at the Ground Transportation Center, Level 1 of Terminal Garage 2, with limousine pickups in the South Wing. It is one level down from baggage claim and signposted from inside the terminal.',

    road: [
      'The route runs I-65 south, reached from the airport by Briley Parkway. It is a straight run with one variable, and that variable is the Williamson County commute.',
      'Off-peak this is a 30 to 45 minute drive for the 22.5 measured miles. Peak windows push it to 45 to 55. The morning direction is the one that catches people: executives leaving Cool Springs between 6 and 9 are merging onto northbound I-65 with the whole county.',
      'Franklin Pike and Mack Hatcher Parkway are the alternates when I-65 stalls, and a chauffeur who drives the corridor daily will have made that call before you notice there is a queue.',
      'Cool Springs sits along I-65 between Franklin and Brentwood and is where most of the business travel actually goes. Downtown Franklin is a few minutes further west and a different drop entirely.',
    ],

    whoTakesIt:
      'Corporate travel into the Cool Springs corridor, which carries a dense cluster of healthcare, finance and technology employers, among them HCA, Mars Petcare and Nissan North America. Weddings in Williamson County are the other half of the demand.',

    vsRideshare: [
        'Twenty-two miles down I-65 is a long way to sit on a meter or on a demand-priced app. Ride apps leave from the Ground Transportation Center on Level 1 of Terminal Garage 2, the same building our cars use, so the walk is identical. What differs is that the app driver is assigned from a queue after you request, and the price is whatever demand says at that moment.',
        'The return leg is where that bites hardest. Cool Springs empties towards the interstate at the end of the working day, which is also when app pricing in the area peaks. A figure agreed in advance does not know what time it is.',
      ],

    luggageNote:
      'Cool Springs is corporate traffic, with HCA, Mars Petcare and Nissan North America all along this corridor, so the usual load is one or two people with a case each and a sedan is enough. Teams arriving together for a meeting at one of those campuses are what the SUV\u2019s six seats and eight bags are for.',

    returnLeg:
      'Franklin back to BNA in the morning is the commuter direction on I-65 north, and the 30 to 45 minutes on this page is an off-peak figure. Between roughly 7 and 9 it is sensible to add to it. Coming the other way in the evening, the same stretch is usually quicker than the quoted band. The fare does not change with either.',

    delayNote:
      'A late evening arrival into Franklin is the easy version of this route. I-65 south after the rush is clear, and the drive tends to come in under the quoted time rather than over it.',

    faqs: [
      {
        q: 'How long is BNA to Franklin?',
        a: '22.5 measured miles, normally 30 to 45 minutes on I-65 south. A weekday peak can stretch it to 45 to 55 minutes, which is worth building into a morning flight.',
      },
      {
        q: 'Is Cool Springs the same as Franklin?',
        a: 'Cool Springs is the office and retail district in the north of Franklin along I-65; downtown Franklin is further west. They are a few minutes apart and we quote either as the same trip.',
      },
      {
        q: 'How early should the car collect me for a flight from Franklin?',
        a: 'Work back from the drive, not the distance. With 30 to 55 minutes to BNA depending on the hour, plus security, a departure three hours ahead is comfortable for a domestic flight and not excessive for an early one.',
      },
      {
        q: 'Do you cover Brentwood and Williamson County as well?',
        a: 'Yes, and Brentwood is a shorter run on the same road. Every address is quoted at a flat rate before you book.',
      },
    ],

    sources: [
      { label: 'Nashville International Airport ground transportation', note: 'Ride apps and pre-booked cars both use the Ground Transportation Center, Level 1 of Terminal Garage 2' },
      { label: 'Nashville International Airport ground transportation', note: 'Ground Transportation Center, Level 1, Terminal Garage 2' },
      { label: 'Williamson County corridor drive times', note: '30\u201350 minutes BNA\u2013Franklin via I-65; 45\u201355 at peak' },
      { label: 'Cool Springs employer profile', note: 'HCA, Mars Petcare, Nissan North America along the I-65 corridor' },
    ],
  },

  /* ---------------------------------------------------------------- TPA --- */
  {
    slug: 'tpa-to-downtown-tampa',
    fromId: 'tpa',
    toId: 'tpa-down',
    stateSlug: 'florida',
    citySlug: 'tampa',
    cityName: 'Tampa',
    code: 'TPA',
    airportName: 'Tampa International Airport',
    destination: 'Downtown Tampa',
    updated: '2026-12-30',

    title: 'TPA to Downtown Tampa Car Service | Flat Rate Agreed First',
    description:
      'Private car service from TPA to downtown Tampa. 7.3 measured miles, the fare fixed before you book, and pickup at the Level 1 ground transport lots.',
    h1: 'TPA to Downtown Tampa Car Service',

    typicalMinutes: '15 to 25',
    worstCase:
      'longer when a convention or a cruise turnaround puts everyone on the same roads at the same hour',

    pickup:
      'Tampa International is built as a landside terminal with four airsides, and the automated people mover brings you in from your gate. Baggage claim is on Level 1 of the main terminal, split into a Red side and a Blue side by airline. Pre-arranged cars load from the ground transportation quad lots on that same level - Blue 1, Blue 2, Red 1 and Red 2 - so there is no second building and no tram to catch.',

    road: [
      'This is the shortest transfer we price at 7.3 measured miles, and on a clear run it is a fifteen-minute drive.',
      'The constraint is not the distance but the bay crossings either side of it. The Howard Frankland Bridge carries around 250,000 vehicles a day and its reconstruction has been reshaping the approaches for years.',
      'On the Selmon Expressway, traffic has risen more than 80% in a decade, and a two-year pattern change on the South Selmon began in October 2026. Routes that were habit for a local driver are not necessarily the routes this year.',
      'Cruise traffic is the other rhythm. Port Tampa Bay turnarounds put a wave of arrivals and departures on the downtown roads on embarkation mornings, which is a Saturday and Sunday problem rather than a weekday one.',
    ],

    whoTakesIt:
      'Downtown hotels and offices, the Water Street district, and cruise passengers connecting through to Port Tampa Bay.',

    vsRideshare: [
        'Tampa has no regulated flat rate. The airport\u2019s own ground transportation page gives the Yellow Cab tariff as a charge for the first fifth of a mile and then a charge per mile after it, collected at the kerb outside baggage claim. That is a meter, with the usual consequence: the road decides the fare.',
        'Ride apps use the same Level 1 quad lots our cars do, so there is no walking advantage to claim here either. What there is: an app driver is dispatched from the airport\u2019s rideshare waiting lot on North Westshore Boulevard once you request, and the price is set by demand. Over 7.3 miles the gap is small, which is the honest way to put it.',
      ],

    luggageNote:
      'Short, and usually light. A case or two into a downtown hotel is a sedan. The exception is anyone joining a ship in the Channel District, where cruise luggage is the reason the eight-bag SUV gets booked on a route this short.',

    returnLeg:
      'Downtown back to TPA is quick in both peaks by the standards of the other routes here, because the airport sits on the city side of the bay rather than across it. The return is quoted as its own fixed figure. Cruise mornings are the one case worth flagging when you book, since several thousand people disembark into the same couple of hours.',

    delayNote:
      'Florida afternoons in summer produce the kind of weather that holds aircraft on the ground elsewhere and delivers them here late. The pickup moves with the aircraft and the fare does not move at all.',

    faqs: [
      {
        q: 'How long does TPA to downtown Tampa take?',
        a: 'Usually 15 to 25 minutes for the 7.3 measured miles. It is the shortest airport transfer of the five cities we cover.',
      },
      {
        q: 'Where does my chauffeur wait at TPA?',
        a: 'At the ground transportation quad lots on Level 1 of the main terminal - Blue 1, Blue 2, Red 1 or Red 2, matching the side your airline uses. TPA does not allow unattended vehicles to sit at the kerb, so the car is staged and brought forward when you are ready.',
      },
      {
        q: 'Can you take me on to the cruise port?',
        a: 'Yes. Port Tampa Bay is a short run from the airport and we quote it as a flat rate the same way. Embarkation mornings are busy, so book the day before where you can.',
      },
      {
        q: 'What is included in the price?',
        a: 'The gratuity and the airport fee are already inside the total you see. There is no separate line added afterwards.',
      },
    ],

    sources: [
      { label: 'Tampa International Airport ground transportation', note: 'Yellow Cab metered tariff at Red 1 and Blue 2; ride apps and pre-booked cars from the Level 1 quad lots' },
      { label: 'Tampa International Airport', note: 'Landside/airside layout; ground transportation quad lots Blue 1, Blue 2, Red 1, Red 2 on Level 1' },
      { label: 'FDOT / Howard Frankland', note: 'Approximately 250,000 vehicles a day' },
      { label: 'Tampa Hillsborough Expressway Authority', note: 'Selmon traffic up more than 80% in a decade; South Selmon pattern change from October 2026' },
    ],
  },

  {
    slug: 'tpa-to-clearwater',
    fromId: 'tpa',
    toId: 'tpa-clear',
    stateSlug: 'florida',
    citySlug: 'tampa',
    cityName: 'Tampa',
    code: 'TPA',
    airportName: 'Tampa International Airport',
    destination: 'Clearwater and Clearwater Beach',
    updated: '2026-12-30',

    title: 'TPA to Clearwater Car Service | Beach Transfer, Flat Rate',
    description:
      'Private car service from TPA to Clearwater and Clearwater Beach. 20.1 measured miles over the Courtney Campbell, with the fare agreed before you book.',
    h1: 'TPA to Clearwater Car Service',

    typicalMinutes: '30 to 45',
    worstCase:
      '45 to 70 at peak, and spring break can add half again on top of that',

    pickup:
      'Pre-arranged cars load from the ground transportation quad lots on Level 1 of the main terminal - Blue 1, Blue 2, Red 1 and Red 2 - the same level as baggage claim, reached once the people mover has brought you in from your airside.',

    road: [
      'There are two ways across the bay and the choice is the whole story on this route. The Courtney Campbell Causeway carries SR-60 straight west over Old Tampa Bay; the Howard Frankland carries I-275 south-west.',
      'Most ride-hailing apps default to the Howard Frankland, because on a screen it looks like the shorter line. During the 07:00 to 09:30 and 16:00 to 18:30 commute windows, the Courtney Campbell is usually 15 to 25 minutes faster to Clearwater Beach. That is the single most useful thing to know about this journey, and it is the reason a driver who knows the bay beats a route suggestion.',
      'The causeway itself runs about ten miles over open water and carries roughly 64,000 vehicles a day. It is a pleasant drive and a completely exposed one: an incident on it has no bypass, and the queue has nowhere to go.',
      'Seasonality is real here in a way it is not on the downtown run. Spring break and peak-season weekends can add 50 to 75 per cent to the time, and a Friday afternoon in March is not a 35-minute drive whatever the map says.',
      'The last stretch onto the beach crosses the Memorial Causeway into the island itself, which is where a beach hotel address differs from a Clearwater mainland one.',
    ],

    whoTakesIt:
      'Beach arrivals more than business ones - hotels and rentals on Clearwater Beach, and the mainland city for everything else. It is the most-travelled leisure route out of TPA.',

    vsRideshare: [
        'Twenty miles with a causeway in the middle is the worst possible shape for a meter. Tampa taxis run on the tariff the airport publishes, a charge for the first fifth of a mile and then a charge per mile, so a slow crossing is a more expensive crossing. Ride apps price by demand, and demand on this road peaks on exactly the weekends people fly in for.',
        'There is a second difference that matters more than the money. The apps route by whatever is quickest at that second, which usually means the Howard Frankland. A chauffeur who knows this run takes the Courtney Campbell in the commuter windows instead, and that choice is worth more minutes than the fare difference is worth dollars.',
      ],

    luggageNote:
      'Beach luggage, most of the time. Two people with large cases will fit a sedan\u2019s three bags. A family with boards, buggies and a week of cases is an SUV, and the eight-bag figure settles it rather than the six seats.',

    returnLeg:
      'Clearwater back to TPA in the morning is the busy direction, and the Courtney Campbell eastbound carries the commute. The 30 to 45 minutes on this page is the off-peak band; for an early flight we would set off before it. Spring break weeks add to every figure on this route in both directions, and the quoted fare absorbs all of it.',

    delayNote:
      'An arrival after the evening peak is the quick version of this route, because the causeway in the dark is a different road from the causeway at half past five.',

    faqs: [
      {
        q: 'How long is TPA to Clearwater Beach?',
        a: '20.1 measured miles, normally 30 to 45 minutes over the Courtney Campbell Causeway. At peak it runs 45 to 70, and spring break weekends can add half again.',
      },
      {
        q: 'Which bridge is quicker, the Courtney Campbell or the Howard Frankland?',
        a: 'For Clearwater Beach, the Courtney Campbell usually wins, and in the morning and evening commute windows it is typically 15 to 25 minutes faster. Ride apps tend to default to the Howard Frankland because it looks shorter on the map.',
      },
      {
        q: 'Is Clearwater Beach a different fare from Clearwater?',
        a: 'The beach is across the Memorial Causeway from the mainland city, so it is a slightly longer run. Either way the fare is quoted and fixed before you book, against the address you give us.',
      },
      {
        q: 'Should I fly into TPA or St Pete-Clearwater for the beach?',
        a: 'PIE is physically closer to the beach, but it is a much smaller airport with far fewer flights. Most travellers land at TPA because that is where the flights are, and take the causeway across.',
      },
    ],

    sources: [
      { label: 'Tampa International Airport ground transportation', note: 'Metered taxi tariff published by the airport; ride app drivers dispatched from the waiting lot on North Westshore Boulevard' },
      { label: 'Causeway routing comparison', note: 'Courtney Campbell typically 15\u201325 minutes faster than the Howard Frankland to Clearwater Beach in the 07:00\u201309:30 and 16:00\u201318:30 windows' },
      { label: 'Courtney Campbell Causeway', note: 'Approximately 9.9 miles over Old Tampa Bay; around 64,000 vehicles a day' },
      { label: 'Seasonal traffic guidance', note: 'Spring break and peak-season weekends adding 50\u201375% to the journey' },
    ],
  },

  /* ---------------------------------------------------------------- CLT --- */
  {
    slug: 'clt-to-uptown-charlotte',
    fromId: 'clt',
    toId: 'clt-up',
    stateSlug: 'north-carolina',
    citySlug: 'charlotte',
    cityName: 'Charlotte',
    code: 'CLT',
    airportName: 'Charlotte Douglas International Airport',
    destination: 'Uptown Charlotte',
    updated: '2026-12-30',

    title: 'CLT to Uptown Charlotte Car Service | Flat Rate Agreed First',
    description:
      'Private car service from CLT to Uptown Charlotte. 8.1 measured miles by Billy Graham Parkway and I-77, with the fare agreed before you book.',
    h1: 'CLT to Uptown Charlotte Car Service',

    typicalMinutes: '15 to 25',
    worstCase:
      'noticeably longer when an Uptown event closes the approaches and Trade Street stops running westbound',

    pickup:
      'Charlotte Douglas is one of the largest single-terminal airports in the country, with no trains and no people movers - every passenger walks the same way to baggage claim on Level 1. Pre-arranged cars collect from the commercial pickup lane just outside those doors, and a meet-and-greet inside with a name board can be arranged on request.',

    road: [
      'The car leaves by Josh Birmingham Parkway, joins Billy Graham Parkway and runs north on I-77 into Uptown. The airport is only about seven miles west of the city centre, so this is a short, simple drive on an ordinary day.',
      'Event days are the exception and they are planned around rather than driven through. Uptown closures can run from 9am until roughly 11:30pm, and the traffic is pushed off both sides of Morehead Street.',
      'During those closures there is no westbound traffic on Trade Street between Graham Street and I-77, which removes the obvious way out of the centre and is the detail that turns a fifteen-minute run into something much longer.',
      'I-77 and I-85 are also the corridors the whole region uses; INRIX figures put Charlotte drivers at roughly 47 hours a year lost to congestion, concentrated on exactly these roads.',
    ],

    whoTakesIt:
      'Banking and corporate travel into Uptown, South End hotels, and the arena and stadium crowd on event nights.',

    vsRideshare: [
        'Charlotte Douglas sends every ride-app pickup to Zone E on the lower Arrivals level, and the drivers reach it from a staging lot off Wilkinson Boulevard on a first-in, first-out queue. That queue is the wait, not the eight miles. Our cars use the commercial lane on Level 1 outside baggage claim, and the car is there before you are.',
        'On price, an app over eight miles is often cheap and sometimes is not, because an airport is where demand spikes hardest and CLT is one of the busiest in the country. The figure on this page does not know how busy the airport is.',
      ],

    luggageNote:
      'Uptown is banking traffic and a sedan handles most of it: one or two people, a case each, a laptop bag. The SUV is for the team that arrives on the same flight, or for anyone whose Monday involves three cases rather than one.',

    returnLeg:
      'Uptown back out is the easy direction for most of the day. Billy Graham Parkway is built for it and the airport has a single terminal, so there are no people movers to allow for. Morning departures through the I-77 and I-277 junction are the exception. The return is a separate fixed quote, agreed the same way.',

    delayNote:
      'CLT is a hub, which cuts both ways: delays propagate into it from everywhere, and the airport is thoroughly used to late arrivals at any hour. The pickup moves with the aircraft and the fare stays where it was.',

    faqs: [
      {
        q: 'How long does CLT to Uptown take?',
        a: 'Usually 15 to 25 minutes for the 8.1 measured miles, by Billy Graham Parkway and I-77. An Uptown event day is the exception and is worth allowing extra for.',
      },
      {
        q: 'Where do I meet the chauffeur at CLT?',
        a: 'At the commercial pickup lane on Level 1, just outside baggage claim. If you would rather be met inside with a name board, ask when booking - Charlotte Douglas is a single-terminal airport, so there is only one place to walk to.',
      },
      {
        q: 'Do you serve Ballantyne, Matthews and the wider metro?',
        a: 'Yes. Those are longer runs on I-485 and are quoted the same way, at a flat rate fixed before booking.',
      },
      {
        q: 'Does the fare change on event nights?',
        a: 'No. The rate you agree is the rate you pay, whatever the road does. That is the difference between a flat rate and a surge price.',
      },
    ],

    sources: [
      { label: 'CLT rideshare pickup', note: 'All ride-app pickups at Zone E, lower Arrivals; drivers queue first-in, first-out from a Wilkinson Boulevard staging lot' },
      { label: 'Charlotte Douglas International Airport', note: 'Single terminal; baggage claim and commercial pickup on Level 1' },
      { label: 'City of Charlotte event closures', note: 'Uptown closures 9am to about 11:30pm; no westbound Trade Street between Graham and I-77' },
      { label: 'INRIX', note: 'Charlotte drivers losing roughly 47 hours a year to congestion' },
    ],
  },

  {
    slug: 'clt-to-concord',
    fromId: 'clt',
    toId: 'clt-con',
    stateSlug: 'north-carolina',
    citySlug: 'charlotte',
    cityName: 'Charlotte',
    code: 'CLT',
    airportName: 'Charlotte Douglas International Airport',
    destination: 'Concord and Charlotte Motor Speedway',
    updated: '2026-12-30',

    title: 'CLT to Concord Car Service | Speedway Transfers, Flat Rate',
    description:
      'Private car service from CLT to Concord and Charlotte Motor Speedway. 29.9 measured miles up I-85, with the fare agreed before you book, race weekend or not.',
    h1: 'CLT to Concord Car Service',

    typicalMinutes: '30 to 40',
    worstCase:
      '45 to 60 in the morning rush through the Concord Mills interchange, and a different problem entirely on a race weekend',

    pickup:
      'Pre-arranged cars collect from the commercial pickup lane on Level 1 at Charlotte Douglas, just outside baggage claim, or inside with a name board if you ask for it. The airport runs a single terminal, so there is no concourse to guess at.',

    road: [
      'The speedway publishes the route from the airport itself: left-lane exit onto Billy Graham Parkway, follow the signs to I-85 north, leave at exit 49 onto Bruton Smith Boulevard, then about a mile to US-29.',
      'At 29.9 measured miles this is the longest of our ten routes. Off-peak it runs 30 to 40 minutes. The morning southbound rush through the Concord Mills interchange is the regular constraint and pushes it to 45 to 60.',
      'Race weekends are a category of their own. NCDOT plans ahead with local agencies for heavy traffic on I-85, US-29, NC-49 and Bruton Smith Boulevard across the whole weekend, and the advice to ordinary commuters is to change their timing or avoid the corridor.',
      'The worst overlap is late afternoon, when race traffic and the I-85 commute hit the same ramps. Arriving before 5pm is the practical way around it, and it is why a pre-booked car with a departure time beats a ride hailed on the day.',
    ],

    whoTakesIt:
      'Charlotte Motor Speedway on race weekends above all, plus Concord Mills, the Cabarrus County business parks and weddings at venues around Concord.',

    vsRideshare: [
        'Thirty miles, and the days you most want this journey are the days the apps cost most. A race weekend at the Speedway is a demand spike by definition, and demand is what app pricing is built to answer. A meter has the same problem from the other end: Bruton Smith Boulevard on an event evening charges you for standing still.',
        'Ride-app pickups at CLT all happen at Zone E on the lower Arrivals level, with drivers queuing first-in, first-out from a staging lot off Wilkinson Boulevard. On a race weekend that queue is at its longest. A car booked against your flight is in the Level 1 commercial lane regardless of what weekend it is.',
      ],

    luggageNote:
      'Race weekends travel heavy, with cases, coolers, scanners and a lot of soft bags, and the eight-bag SUV is the usual answer rather than the sedan. Outside an event weekend this is ordinary corporate traffic to the Concord business parks and a sedan is enough.',

    returnLeg:
      'Concord back to CLT is the same road in reverse with the same two problems: the Concord Mills interchange, and on event days the traffic plan NCDOT runs across I-85, US-29, NC-49 and Bruton Smith Boulevard. For a departure on a race Sunday we set off well before the published band suggests. The return is quoted as its own fixed figure.',

    delayNote:
      'On this route a delay is usually in your favour. An arrival after the Concord Mills evening traffic has thinned brings the drive back towards the lower end of the 30 to 40 minutes.',

    faqs: [
      {
        q: 'How long is CLT to Concord?',
        a: '29.9 measured miles, normally 30 to 40 minutes by I-85 north. The morning rush through the Concord Mills interchange can make it 45 to 60, and a race weekend is longer again.',
      },
      {
        q: 'Can you take me to Charlotte Motor Speedway?',
        a: 'Yes. The speedway is at 5555 Concord Parkway South and the approach is exit 49 off I-85 onto Bruton Smith Boulevard. On race weekends we plan the departure time around the closures rather than driving into them.',
      },
      {
        q: 'Is a car still worth it on a race weekend?',
        a: 'That is when it is most worth it. Parking and rideshare both get difficult at once, while a pre-booked car has a confirmed time, a confirmed vehicle and a fare that does not surge with demand.',
      },
      {
        q: 'Do you carry groups to the speedway?',
        a: 'A Sprinter takes 14 with luggage space, and larger groups are quoted by hand. Tell us the party size and the arrival time and the quote comes back fixed.',
      },
    ],

    sources: [
      { label: 'CLT rideshare pickup', note: 'Zone E on the lower Arrivals level, fed by a first-in, first-out staging lot off Wilkinson Boulevard' },
      { label: 'Charlotte Motor Speedway driving directions', note: 'From CLT: Billy Graham Parkway to I-85 north, exit 49 Bruton Smith Boulevard, then US-29' },
      { label: 'NCDOT', note: 'Race-weekend traffic planning on I-85, US-29, NC-49 and Bruton Smith Boulevard' },
      { label: 'Regional drive-time guidance', note: '25\u201335 minutes off-peak CLT\u2013Concord; 45\u201360 in the morning rush at the Concord Mills interchange' },
    ],
  },

  /* ---------------------------------------------------------------- AUS --- */
  {
    slug: 'aus-to-downtown-austin',
    fromId: 'aus',
    toId: 'aus-down',
    stateSlug: 'texas',
    citySlug: 'austin',
    cityName: 'Austin',
    code: 'AUS',
    airportName: 'Austin-Bergstrom International Airport',
    destination: 'Downtown Austin',
    updated: '2026-12-30',

    title: 'AUS to Downtown Austin Car Service | Flat Rate Agreed First',
    description:
      'Private car service from AUS to downtown Austin. 11.3 measured miles, a fare fixed before you book, and kerbside pickup instead of the remote rideshare lot.',
    h1: 'AUS to Downtown Austin Car Service',

    typicalMinutes: '20 to 30',
    worstCase:
      'well past an hour when I-35 is bad, and I-35 through Austin is among the worst stretches of road in the country',

    pickup:
      'This is the one airport of the five where the pickup itself is the argument. Rideshare and taxi passengers at Austin-Bergstrom do not get collected at the terminal: they walk or take a tram to a separate lot underneath the Consolidated Rental Car Facility, behind the Red Garage. A pre-arranged chauffeur meets you kerbside at the Barbara Jordan Terminal or inside at baggage claim with a name board, on the lower level, with no tram and no queue.',

    road: [
      'The airport sits south-east of the city and the run into downtown is 11.3 measured miles. On a clear road it is twenty minutes.',
      'I-35 is the constraint and it is a severe one. The downtown stretch is the most congested road in Texas: a trip that takes half an hour off-peak is planned at 75 minutes at the peak, and the official planning figure runs past 150 minutes in the worst conditions.',
      'The corridor carries about 173,000 vehicles a day through the centre, and the modelled delay on that stretch alone adds around 56 minutes.',
      'MoPac is the west-side alternative and a chauffeur who drives this daily will take it without being asked when I-35 is stopped. There is no route that makes a bad I-35 afternoon fast, but there is a route that makes it bearable.',
      'Event weeks change everything. Austin is a festival city, and the week of a major event is a different road network from the week before it.',
    ],

    whoTakesIt:
      'Downtown hotels, the convention centre, Rainey Street and the South Congress strip, plus the state capitol and the law and lobbying offices around it.',

    vsRideshare: [
        'This is the route where the difference is physical rather than financial. At Austin-Bergstrom, ride apps and taxis both collect from the ground level underneath the Consolidated Rental Car Facility, behind the Red Garage, reached by taking the Rideshare Tram from the first floor of the Red Garage. Our chauffeur meets you kerbside or inside at baggage claim.',
        'The airport has said that pickup area will move closer to the terminal as part of the new Arrivals and Departures Hall, expected in 2027. Until then, the walk and the tram are what an app ride costs you in time, on top of a price set by demand at the moment you land.',
      ],

    luggageNote:
      'Downtown is a sedan for most arrivals. Austin\u2019s festival and conference weeks are the exception: that traffic turns up with equipment as well as suitcases, and the Sprinter\u2019s fifteen bags, rather than its fourteen seats, is usually what settles it.',

    returnLeg:
      'Heading back out, TX-71 east to the airport is short and generally reliable, with I-35 the part that can misbehave. One thing worth knowing for the outbound: the tram and the rental car facility do not enter into a departure at all, so the return leg is the straightforward half of this route in every sense. It is quoted as its own fixed figure.',

    delayNote:
      'Austin\u2019s delays tend to be weather and volume rather than anything structural, and a late arrival carries the usual silver lining here: TX-71 and I-35 after the evening peak put the drive at the quick end of 20 to 30 minutes.',

    faqs: [
      {
        q: 'How long is AUS to downtown Austin?',
        a: '11.3 measured miles, normally 20 to 30 minutes. I-35 at its worst can take it well past an hour, which is why the pickup is timed to your flight rather than to a clock.',
      },
      {
        q: 'Where does the car meet me at AUS?',
        a: 'Kerbside at the Barbara Jordan Terminal, or inside at baggage claim with a name board. You do not go to the rideshare lot under the rental car facility, which is where app and taxi passengers are sent.',
      },
      {
        q: 'Is a car service faster than a ride app from AUS?',
        a: 'The drive is the same road. The difference is the start: an app sends you to a remote lot behind the Red Garage and then matches you to a driver, while a pre-booked chauffeur is already positioned when you land.',
      },
      {
        q: 'What about festival weeks?',
        a: 'Book further ahead and expect longer drives. The fare does not move with demand, which is the point of agreeing it first, but the roads certainly do.',
      },
    ],

    sources: [
      { label: 'Austin-Bergstrom ground transportation', note: 'Ride app and taxi pickup on the ground level under the Consolidated Rental Car Facility behind the Red Garage, via the Rideshare Tram' },
      { label: 'Austin-Bergstrom International Airport', note: 'Rideshare and taxi pickup under the Consolidated Rental Car Facility behind the Red Garage, reached by tram; pre-arranged pickup kerbside or at baggage claim' },
      { label: 'TxDOT / regional congestion data', note: 'I-35 downtown the most congested road in Texas; about 173,000 vehicles a day; roughly 56 minutes of added delay' },
    ],
  },

  {
    slug: 'aus-to-round-rock',
    fromId: 'aus',
    toId: 'aus-round',
    stateSlug: 'texas',
    citySlug: 'austin',
    cityName: 'Austin',
    code: 'AUS',
    airportName: 'Austin-Bergstrom International Airport',
    destination: 'Round Rock',
    updated: '2026-12-30',

    title: 'AUS to Round Rock Car Service | Dell Corridor Flat Rate',
    description:
      'Private car service from AUS to Round Rock and the Dell campus. 28.6 measured miles by TX-71 and I-35, with the fare agreed before you book.',
    h1: 'AUS to Round Rock Car Service',

    typicalMinutes: '35 to 50',
    worstCase:
      '50 to 75 at peak, because the whole journey depends on the worst stretch of road in Texas',

    pickup:
      'A pre-arranged chauffeur meets you kerbside at the Barbara Jordan Terminal or inside at baggage claim on the lower level. Rideshare and taxi passengers are sent instead to the lot under the Consolidated Rental Car Facility behind the Red Garage, reached by a tram from the Red Garage - a detail worth knowing when you land with luggage and a meeting to reach.',

    road: [
      'The route is TX-71 west out of the airport, then I-35 north, leaving around exit 251. At 28.6 measured miles it is a long run by the standards of these transfers and almost all of it is on the one road.',
      'Off-peak the drive is 35 to 50 minutes. At the peak it runs 50 to 75, because this journey inherits the full I-35 problem through central Austin rather than skirting it.',
      'The exit matters more here than on most routes. La Frontera, the Dell campus off Dell Way, the Round Rock Outlets near University Boulevard and Old Settlers Park are all Round Rock addresses that leave I-35 at different points, and picking the wrong one costs a loop through surface streets.',
      'SH-130 is the toll alternative on the east side and is sometimes the better answer when I-35 is stopped, at the cost of a longer distance. A driver who runs the corridor makes that trade in real time.',
    ],

    whoTakesIt:
      'Technology and corporate travel, led by Dell: the company\u2019s global headquarters is at One Dell Way in Round Rock and remains the centre of the city\u2019s economy. Vendor meetings, recruiting visits and customer trips up the I-35 corridor are the pattern.',

    vsRideshare: [
        'Twenty-eight miles up I-35 is the longest run on this list, and at Austin-Bergstrom it begins with a tram. Ride apps and taxis both pick up on the ground level under the Consolidated Rental Car Facility behind the Red Garage, reached by the Rideshare Tram from the Red Garage\u2019s first floor. A booked car meets you kerbside or at baggage claim, so the journey starts where you land.',
        'Over twenty-eight miles the gap between a fixed quote and a demand-priced app is no longer small, and I-35 through central Austin is more than capable of turning a thirty-five minute drive into seventy-five. A meter and an app both charge you for that. This page does not.',
      ],

    luggageNote:
      'Round Rock is business travel, much of it to the Dell campus on One Dell Way, and a sedan covers one or two people with a case each. Groups arriving together for the same meeting are what the SUV\u2019s six seats and eight bags are for.',

    returnLeg:
      'Round Rock back to the airport in the morning means I-35 southbound through the city at the worst possible time, and it is the single leg on this site where we would most strongly suggest leaving earlier than the quoted band implies. Evening returns are usually comfortable. The fare is fixed either way, so the earlier departure costs nothing but the hour.',

    delayNote:
      'A late arrival into Round Rock is genuinely better on this route than an on-time one at five in the afternoon, because the I-35 problem is a clock problem rather than a distance problem.',

    faqs: [
      {
        q: 'How long is AUS to Round Rock?',
        a: '28.6 measured miles, normally 35 to 50 minutes by TX-71 and I-35 north. The peak pushes it to 50 to 75, so a morning meeting is worth an early car.',
      },
      {
        q: 'Can you take me to the Dell campus?',
        a: 'Yes. Dell\u2019s global headquarters is at One Dell Way and has its own exit off I-35. Give us the building or the gate you need and the chauffeur takes the right exit rather than the nearest one.',
      },
      {
        q: 'Is the toll road quicker?',
        a: 'SH-130 is longer in distance but sometimes faster when I-35 has stopped. Your chauffeur makes that call on the day; it does not change the fare, which is fixed when you book.',
      },
      {
        q: 'Do you cover Georgetown, Cedar Park and the Domain?',
        a: 'Yes, all on the same northern corridor, each quoted as a flat rate against the address you give.',
      },
    ],

    sources: [
      { label: 'Austin-Bergstrom ground transportation', note: 'Ride app and taxi pickup behind the Red Garage under the Consolidated Rental Car Facility; the airport plans to move it closer to the terminal in 2027' },
      { label: 'Austin-Bergstrom International Airport', note: 'Pre-arranged pickup kerbside or at baggage claim; rideshare and taxi at the remote Consolidated Rental Car Facility lot' },
      { label: 'Regional drive-time guidance', note: '30\u201350 minutes AUS\u2013Round Rock off-peak via TX-71 and I-35; 50\u201375 at peak' },
      { label: 'Round Rock employer profile', note: 'Dell Technologies global headquarters at One Dell Way' },
    ],
  },
];

export function getRoute(slug) {
  return routes.find((r) => r.slug === slug) || null;
}

/* Routes grouped by the city page they belong under, so a city hub can list
   its own and nothing else. */
export function routesForCity(stateSlug, citySlug) {
  return routes.filter((r) => r.stateSlug === stateSlug && r.citySlug === citySlug);
}

/* The other route out of the same airport, for the "related" link. Every
   airport here has exactly two, so this is always the sibling. */
export function siblingRoute(slug) {
  const r = getRoute(slug);
  if (!r) return null;
  return routes.find((x) => x.code === r.code && x.slug !== r.slug) || null;
}

export const routeLinks = routes.map((r) => ({
  href: `/routes/${r.slug}`,
  label: `${r.code} to ${r.destination}`,
  cityName: r.cityName,
}));
