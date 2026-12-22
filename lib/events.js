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
};

export function getEvents(stateSlug, citySlug) {
  return eventCalendars[`${stateSlug}/${citySlug}`] ?? null;
}

/* Only events that have not finished yet. */
export function upcomingEvents(calendar, today = new Date()) {
  if (!calendar) return [];
  const cutoff = today.toISOString().slice(0, 10);
  return calendar.events.filter((e) => e.end >= cutoff);
}
