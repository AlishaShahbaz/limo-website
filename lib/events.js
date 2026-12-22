/* ============================================================================
   CONVENTION & EVENT CALENDARS

   Real, sourced event data. Every entry below is taken from the venue's own
   published calendar — see `source` on each city block. Nothing here is
   estimated or filled in.

   WHY THIS EXISTS: a chauffeur site that publishes the actual convention
   calendar, with dates and attendance, is useful to the people who book cars
   for these events — and it is the kind of specific, verifiable material that
   gets cited in AI answers. Competitors publish none of it.

   KEEPING IT HONEST:
     - Only list events the venue has published.
     - Re-check the source calendar before each season; dates move.
     - Remove events once they have passed.
   ========================================================================= */

export const eventCalendars = {
  'tennessee/nashville': {
    venue: 'Music City Center',
    venueNote:
      'Downtown at 201 Rep. John Lewis Way S, about a 15-minute drive from BNA with no traffic.',
    source: {
      name: "Music City Center's published calendar",
      url: 'https://nashvillemcc.com/calendar',
      checked: '22 December 2026',
    },
    note: 'Events of 2,000 attendees or more, January to June 2027.',
    events: [
      { name: 'Antiques & Garden Show of Nashville', start: '2027-01-07', end: '2027-01-10', dates: '7–10 January', attendance: 15500 },
      { name: 'Marsha Blackburn Inaugural Event', start: '2027-01-16', end: '2027-01-16', dates: '16 January', attendance: 3000 },
      { name: 'Safari Club International Annual Convention', start: '2027-01-20', end: '2027-01-23', dates: '20–23 January', attendance: 18000 },
      { name: 'Cattle Industry Convention & NCBA Trade Show', start: '2027-02-01', end: '2027-02-04', dates: '1–4 February', attendance: 9000 },
      { name: 'Dassault Systèmes 3DEXPERIENCE World', start: '2027-02-14', end: '2027-02-17', dates: '14–17 February', attendance: 4500 },
      { name: 'Tractor Supply Company', start: '2027-02-21', end: '2027-02-24', dates: '21–24 February', attendance: 5000 },
      { name: 'Century 21 One21', start: '2027-02-27', end: '2027-03-01', dates: '27 February – 1 March', attendance: 2000 },
      { name: 'Hearth, Patio & Barbecue Association', start: '2027-03-04', end: '2027-03-06', dates: '4–6 March', attendance: 10000 },
      { name: 'ViVE Conference', start: '2027-03-14', end: '2027-03-17', dates: '14–17 March', attendance: 6000 },
      { name: 'American College of Healthcare Executives', start: '2027-03-22', end: '2027-03-25', dates: '22–25 March', attendance: 6000 },
      { name: 'NPGA Southeastern Convention & International Propane Expo', start: '2027-04-04', end: '2027-04-06', dates: '4–6 April', attendance: 4700 },
      { name: "ParetoHealth Members' Meeting – Central", start: '2027-04-05', end: '2027-04-06', dates: '5–6 April', attendance: 2000 },
      { name: 'Performance Nashville', start: '2027-04-05', end: '2027-04-06', dates: '5–6 April', attendance: 2000 },
      { name: 'ReMA Convention & Expo', start: '2027-04-12', end: '2027-04-15', dates: '12–15 April', attendance: 6000 },
      { name: 'American Retirement Association – NAPA 401K Summit', start: '2027-04-18', end: '2027-04-20', dates: '18–20 April', attendance: 2500 },
      { name: "Saint Jude Rock 'n' Roll Nashville", start: '2027-04-22', end: '2027-04-23', dates: '22–23 April', attendance: 27000 },
      { name: 'AISTech', start: '2027-05-03', end: '2027-05-05', dates: '3–5 May', attendance: 9000 },
      { name: 'Inland Marine Expo', start: '2027-05-09', end: '2027-05-11', dates: '9–11 May', attendance: 2000 },
      { name: 'Informa MAGIC', start: '2027-05-11', end: '2027-05-12', dates: '11–12 May', attendance: 7000 },
      { name: 'Technolutions Slate Innovation Summit', start: '2027-06-02', end: '2027-06-04', dates: '2–4 June', attendance: 4500 },
      { name: 'SubSummit 2027', start: '2027-06-21', end: '2027-06-23', dates: '21–23 June', attendance: 2500 },
      { name: 'BOMA International Annual Conference & Expo', start: '2027-06-27', end: '2027-06-29', dates: '27–29 June', attendance: 4200 },
    ],
  },

  'pennsylvania/philadelphia': {
    venue: 'Pennsylvania Convention Center',
    venueNote:
      'At 1101 Arch Street in Center City, roughly 20 minutes from PHL outside peak traffic.',
    source: {
      name: "the Pennsylvania Convention Center's own events page",
      url: 'https://www.paconvention.com/events/',
      checked: '23 December 2026',
    },
    note:
      'Everything the venue currently lists for 2027. It does not publish attendance figures, so none are shown.',
    events: [
      { name: 'Philadelphia Tattoo Arts Festival', start: '2027-01-08', end: '2027-01-10', dates: '8–10 January' },
      { name: 'Philadelphia International Auto Show', start: '2027-01-16', end: '2027-01-24', dates: '16–24 January' },
      { name: 'Pennsylvania Bridal and Wedding Expo', start: '2027-01-30', end: '2027-01-31', dates: '30–31 January' },
      { name: 'Xcel Philadelphia', start: '2027-01-30', end: '2027-01-31', dates: '30–31 January' },
      { name: 'American Physical Therapy Association Annual', start: '2027-02-04', end: '2027-02-06', dates: '4–6 February' },
      { name: "African American Children's Book Fair", start: '2027-02-06', end: '2027-02-06', dates: '6 February' },
      { name: 'Society for Personality & Social Psychology Annual Convention', start: '2027-02-11', end: '2027-02-13', dates: '11–13 February' },
      { name: 'Biophysical Society Annual Meeting', start: '2027-02-20', end: '2027-02-24', dates: '20–24 February' },
      { name: 'American Society of Civil Engineers Annual Convention', start: '2027-03-01', end: '2027-03-05', dates: '1–5 March' },
      { name: 'Philadelphia Flower Show', start: '2027-03-13', end: '2027-03-21', dates: '13–21 March' },
      { name: 'World Oddities Expo Philly', start: '2027-04-03', end: '2027-04-04', dates: '3–4 April' },
      { name: 'National Quartet Blockbuster', start: '2027-04-04', end: '2027-04-04', dates: '4 April' },
    ],
  },

  'north-carolina/charlotte': {
    venue: 'Charlotte Convention Center',
    venueNote:
      'At 501 S College Street in Uptown, about 20 minutes from CLT outside peak traffic.',
    source: {
      name: "Charlotte's official convention calendar",
      url: 'https://www.charlottemeetings.com/convention-event-calendar',
      checked: '23 December 2026',
    },
    note:
      'Conventions listed on the city\u2019s official calendar. Attendance figures are not published, so none are shown.',
    events: [
      { name: 'American Farm Bureau Convention', start: '2027-01-08', end: '2027-01-13', dates: '8–13 January' },
      { name: 'Spirit of Hope Grand Nationals', start: '2027-01-15', end: '2027-01-17', dates: '15–17 January' },
      { name: 'Professional Photographers of America', start: '2027-01-31', end: '2027-02-02', dates: '31 January – 2 February' },
      { name: 'Queen City Classic', start: '2027-02-05', end: '2027-02-06', dates: '5–6 February' },
      { name: 'Dream Gala', start: '2027-02-13', end: '2027-02-13', dates: '13 February' },
      { name: "MacDon's Dealer Meetings & Product Launch", start: '2027-03-03', end: '2027-03-04', dates: '3–4 March' },
      { name: 'American Pharmacists Association', start: '2027-03-19', end: '2027-03-22', dates: '19–22 March' },
    ],
  },

  'florida/tampa': {
    venue: 'Tampa Convention Center',
    venueNote:
      'On the waterfront at 333 S Franklin Street, about 15 minutes from TPA outside peak traffic.',
    source: {
      name: "the City of Tampa's convention centre page",
      url: 'https://www.tampa.gov/tcc',
      checked: '23 December 2026',
    },
    note:
      'The venue publishes a rolling window rather than a full year, so this is what it currently lists. Attendance figures are not published.',
    events: [
      { name: 'Collect-A-Con', start: '2027-01-09', end: '2027-01-10', dates: '9–10 January' },
      { name: 'FMEA Professional Development Conference', start: '2027-01-13', end: '2027-01-16', dates: '13–16 January' },
      { name: 'Marketplace Events', start: '2027-01-20', end: '2027-01-21', dates: '20–21 January' },
      { name: 'Sisel 20th Anniversary Corporate Convention', start: '2027-01-20', end: '2027-01-24', dates: '20–24 January' },
      { name: 'PVA Annual Convention at MariTrends', start: '2027-01-22', end: '2027-01-24', dates: '22–24 January' },
    ],
  },
};

/* A city whose main venue is unavailable gets this instead of a calendar. */
export const venueNotices = {
  'texas/austin': {
    heading: 'Austin has no convention centre right now',
    body: [
      'The Austin Convention Center closed in April 2025 and was demolished through to October that year. A $1.6 billion replacement is going up on the same downtown site and is due to open in spring 2029, in time for that year\u2019s SXSW.',
      'Until then the conferences that used to fill one building are spread across hotels and smaller venues around the city. That changes how a programme moves: instead of one drop-off and one pickup, a day can mean three or four venues, often on a schedule that shifts during the day.',
      'For that pattern an hourly charter usually costs less than booking separate transfers, because the car and chauffeur stay with you between stops rather than being dispatched again each time.',
    ],
    facts: [
      { label: 'Status', value: 'Closed since April 2025' },
      { label: 'Demolition', value: 'April to October 2025' },
      { label: 'Reopening', value: 'Spring 2029' },
      { label: 'Replacement size', value: 'About 620,000 sq ft rentable' },
    ],
    source: {
      name: 'Northstar Meetings Group',
      url: 'https://www.northstarmeetingsgroup.com/News/Event-Venues/austin-texas-convention-center-rebuild-effect',
      checked: '23 December 2026',
    },
  },
};

export function getVenueNotice(stateSlug, citySlug) {
  return venueNotices[`${stateSlug}/${citySlug}`] ?? null;
}

export function getEvents(stateSlug, citySlug) {
  return eventCalendars[`${stateSlug}/${citySlug}`] ?? null;
}

/* Only events that have not finished yet. */
export function upcomingEvents(calendar, today = new Date()) {
  if (!calendar) return [];
  const cutoff = today.toISOString().slice(0, 10);
  return calendar.events.filter((e) => e.end >= cutoff);
}
