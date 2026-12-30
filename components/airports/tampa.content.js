import { faqs } from '@/components/airports/tampa.faqs';

const TPA_SOURCE = {
  name: "TPA's ground transportation page",
  url: 'https://www.tampaairport.com/ground-transportation',
  checked: '23 December 2026',
};

export const tampaContent = {
  faqs,
  faqHeading: 'Tampa airport car service FAQ',
  code: 'tpa',
  hero: {
    eyebrow: 'Tampa International · TPA',
    h1: 'TPA airport car service',
    cityHref: '/florida/tampa',
    cityLabel: 'All Tampa service',
    intro:
      'Chauffeured sedans, SUVs and vans to and from Tampa International, with the rate agreed before you book. TPA is an easy airport to arrive into and an easy one to get wrong, because the people mover, the Red and Blue sides and the remote rideshare kerb all sit between your seat and your car.',
  },
  sections: [
    {
      heading: 'Where does a car service pick up at Tampa airport?',
      body: [
        'At the Level 1 kerb outside baggage claim, in the Main Terminal. Worth knowing up front: TPA does not publish a numbered limo zone the way Philadelphia does. The airport lists where taxis go, where rideshare goes and where chartered buses go, but pre-arranged cars are not given a zone of their own.',
        'In practice that means the chauffeur confirms the exact spot with you once the flight is on the ground, rather than you memorising a number before you fly. The thing they need from you is your airline, because that decides which side of the terminal you come out on.',
        'The Main Terminal is split in two: Red on the north side, Blue on the south. The two sides have their own baggage claims and their own kerbs, and they are far enough apart that turning up at the wrong one costs you ten minutes.',
      ],
      source: TPA_SOURCE,
      list: {
        heading: 'Who goes where at TPA',
        items: [
          'Taxis — kerbside outside baggage claim, at Red 1 and Blue 2',
          'Uber and Lyft — Red Express Curbside, Blue Express Curbside, or the remote SkyCenter One kerb',
          'Chartered and hotel buses — the four quad lots on Level 1: Blue 1, Blue 2, Red 1, Red 2',
          'Rental cars — the Rental Car Center, reached by the SkyConnect train',
          'Pre-arranged cars — no published zone; confirmed with you on the day',
        ],
      },
    },
    {
      heading: 'This is an airport where pre-booking genuinely helps',
      body: [
        'That is not true everywhere. At plenty of airports the rideshare kerb is twenty steps from the bags and a pre-booked car saves you very little. TPA is not one of them.',
        'The airport sends rideshare passengers to the Red or Blue Express Curbside, or out to the remote kerb at SkyCenter One — away from where your luggage arrives. It also adds a $6.50 service fee to departing rides. A pre-booked car meets you at the baggage claim kerb instead, or inside at the carousel if you ask for meet-and-greet.',
        'The other half of it is the airsides. TPA has one Main Terminal and four airsides, A, C, E and F, each reached by its own automated people mover from Level 3. You ride back in before you reach your bags, so the gap between the aircraft door opening and you standing at the kerb is longer here than the terminal map suggests.',
      ],
      facts: [
        { label: 'Terminal', value: 'One Main Terminal, four airsides' },
        { label: 'Airsides', value: 'A, C, E and F' },
        { label: 'Baggage claim', value: 'Level 1, Red or Blue side' },
        { label: 'Rideshare fee', value: '$6.50 on departing rides' },
        { label: 'Rental cars', value: 'SkyConnect train to the Rental Car Center' },
      ],
    },
    {
      heading: 'The cruise port is the other half of Tampa',
      body: [
        'Tampa is one of the few American cities where the airport and a cruise port feed each other directly. Port Tampa Bay sits a short run from TPA, and airport-to-ship and ship-to-airport are among the most common bookings in the city.',
        'Embarkation mornings and debarkation mornings concentrate thousands of people into the same few hours, which is exactly when a ride booked on an app becomes unreliable and expensive. If you are sailing, book the car when you book the cabin.',
        'The same logic applies in reverse on the way home. A ship clears in waves, and a pre-booked car dispatched against your wave beats standing in a queue with your luggage in Florida humidity.',
      ],
    },
  ],
};
