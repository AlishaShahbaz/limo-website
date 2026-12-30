import { faqs } from '@/components/airports/austin.faqs';

export const austinContent = {
  faqs,
  faqHeading: 'Austin airport car service FAQ',
  code: 'aus',
  hero: {
    eyebrow: 'Austin-Bergstrom · AUS',
    h1: 'AUS airport car service',
    cityHref: '/texas/austin',
    cityLabel: 'All Austin service',
    intro:
      'Chauffeured sedans, SUVs and vans to and from Austin-Bergstrom, with the rate agreed before you book. Two things changed in Austin recently that most guides have not caught up with: the South Terminal closed, and the convention centre came down. Both affect how a trip here is put together.',
  },
  sections: [
    {
      heading: 'There is only one terminal now',
      body: [
        'Since 1 April 2026 every airline at AUS flies from the Barbara Jordan Terminal. Allegiant and Frontier moved across when the South Terminal closed, and the South Terminal is no longer in use.',
        'That is a simplification worth knowing, because older booking confirmations, printed guides and plenty of still-published web pages send budget-airline passengers to a terminal that is shut. If anything tells you to go to the South Terminal, it is out of date.',
        'Baggage claim is on the lower level of the Barbara Jordan Terminal. Pre-arranged cars use the ground transportation area on that level, which is a different kerb from the rideshare zone — rideshare passengers follow green TNC signage to their own area.',
      ],
      facts: [
        { label: 'Terminal', value: 'Barbara Jordan, all airlines' },
        { label: 'South Terminal', value: 'Closed 1 April 2026' },
        { label: 'Baggage claim', value: 'Lower level' },
        { label: 'Pre-arranged pickup', value: 'Lower-level ground transportation' },
        { label: 'Rideshare', value: 'Separate zone, green TNC signage' },
      ],
    },
    {
      heading: 'Ask whether the operator is permitted',
      body: [
        'Austin Transportation and Public Works publishes a list of ground transportation providers permitted to operate at the airport. Not every company advertising AUS pickups is on it.',
        'It is a reasonable question to put to anyone you are about to book, and the answer tells you something either way. An operator who is on the list will say so without hesitating.',
        'This matters more at AUS than at some airports because Austin enforces it: an unpermitted vehicle waiting on airport property is a problem for the driver, and a driver with a problem is a problem for your schedule.',
      ],
    },
    {
      heading: 'A business trip to Austin has a different shape right now',
      body: [
        'The Austin Convention Center closed in April 2025 and was demolished by that October. Its $1.6 billion replacement is not due to open until spring 2029, in time for that year\u2019s SXSW.',
        'Until then, the conferences that used to fill one building are spread across hotels and smaller venues. A day that would once have been one drop-off and one pickup can now mean three or four stops, on a schedule that moves during the day.',
        'That pattern suits an hourly charter rather than separate transfers: the car and chauffeur stay with you between stops instead of being dispatched again each time, and the luggage or materials stay in the boot. For a single airport run, a flat-rate transfer is still the cheaper answer.',
      ],
    },
  ],
};
