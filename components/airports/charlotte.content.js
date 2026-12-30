import { faqs } from '@/components/airports/charlotte.faqs';

export const charlotteContent = {
  faqs,
  faqHeading: 'Charlotte airport car service FAQ',
  code: 'clt',
  hero: {
    eyebrow: 'Charlotte Douglas · CLT',
    h1: 'CLT airport car service',
    cityHref: '/north-carolina/charlotte',
    cityLabel: 'All Charlotte service',
    intro:
      'Chauffeured sedans, SUVs and vans to and from Charlotte Douglas, with the rate agreed before you book. CLT organises its kerbs differently from most airports, and the difference is worth knowing before you land rather than while you are standing outside with a suitcase.',
  },
  sections: [
    {
      heading: 'CLT splits its kerbs by vehicle type, not by zone number',
      body: [
        'Most airports give each kind of ride a numbered kerb and send you to a number. Charlotte does it by lane instead. Under the Elevated Roadway and Terminal Curb Front project the airport put commercial vehicles — shuttles, buses, taxis, rideshare and limousines — into the inside lanes nearest the terminal, and private cars into the outside lanes further out.',
        'So there is no zone number to memorise. What there is instead is a lane position, and a chauffeur who confirms the exact point once your aircraft is on the ground. If you are being collected by a friend in their own car, they are in a different set of lanes from your chauffeur.',
        'Baggage claim is on the lower level. The terminal itself is simpler than its size suggests: one main building with concourses A through E, all past security and all within walking distance of one another. Unlike most hubs this large, there is no train between concourses.',
      ],
      facts: [
        { label: 'Terminal', value: 'One, concourses A to E' },
        { label: 'Between concourses', value: 'Walking — no train' },
        { label: 'Baggage claim', value: 'Lower level' },
        { label: 'Commercial vehicles', value: 'Inside lanes, nearest the terminal' },
        { label: 'Private cars', value: 'Outside lanes' },
        { label: 'Distance to Uptown', value: 'About 8 miles' },
      ],
    },
    {
      heading: 'The Uber pickup is upstairs, and it surprises people',
      body: [
        'This is the thing worth knowing about CLT. Rideshare does not pick up on the arrivals level where your bags come out. The airport moved it to the upper departures level, in zones 1 to 3, to take pressure off the lower kerb.',
        'In practice that means collecting your luggage downstairs, then going back up a level with it to find the car. It is not far, but it is the opposite of what the signage at most airports trains you to expect, and with a full luggage trolley and a tight connection to a meeting it is a genuine irritation.',
        'A pre-booked car does not involve that trip. The chauffeur is in the commercial lanes off the arrivals level, or inside at the carousel if you book meet-and-greet. For one person with a carry-on, the difference is small. For three colleagues with checked bags, it is the difference between arriving composed and arriving flustered.',
      ],
    },
    {
      heading: 'A hub airport behaves differently from a destination airport',
      body: [
        'Charlotte is one of the largest connecting hubs in the United States, and that shapes the day. Traffic through the terminal moves in banks as connecting waves arrive and depart, rather than spreading evenly, so the security queue and the kerb are quiet and then abruptly are not.',
        'For an arrival it means dispatching against the flight number rather than a clock time matters more here than at a smaller airport: a large share of arrivals shift during the day as the hub absorbs delays upstream.',
        'For a departure it means the two and a half to three hours you would allow elsewhere is the right call, but which three hours matters. Landing in the middle of a connecting bank is a different experience from landing between two.',
      ],
    },
  ],
};
