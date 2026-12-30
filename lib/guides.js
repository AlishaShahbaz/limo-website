/* ============================================================================
   THE COST AND ANSWER GUIDES

   Four pages that answer a question rather than sell a route. They exist
   because of what the 28 Dec 2026 search check found: queries phrased around
   cost ("how much does a limo cost per hour") show no map pack, and their AI
   Overviews answer with a price pulled from aggregators and quote sites
   rather than from operators. This site publishes real figures, so it can be
   the operator that answers.

   THE RULE FOR EVERY PAGE HERE: open with a number that comes from
   lib/rate-card.js or lib/policy.js, never a number typed into the prose.
   If a figure cannot be generated from those files or sourced on the page,
   it does not go on the page.
   ========================================================================= */

export const guides = [
  {
    slug: 'airport-car-service-cost',
    updated: '2026-12-30',
    title: 'What an Airport Car Service Costs | Real Published Totals',
    description:
      'What a private airport transfer actually costs, with the published total for ten measured routes, what sits inside the figure, and what other operators quote.',
    h1: 'What an airport car service costs',
    nav: 'Airport car service cost',
    blurb:
      'The published total for every airport route we have measured, what is already inside it, and what three other operators quoted on the same run.',
  },
  {
    slug: 'limo-cost-per-hour',
    updated: '2026-12-30',
    title: 'How Much Does a Limo Cost Per Hour? | Published Rates',
    description:
      'Hourly rates for a sedan, SUV, Sprinter, stretch limousine and stretch SUV, the minimum hours each carries, and how those figures sit against the market.',
    h1: 'How much does a limo cost per hour?',
    nav: 'Limo cost per hour',
    blurb:
      'Five vehicle classes with their hourly rate and minimum hours, set against published 2026 operator and consumer rates.',
  },
  {
    slug: 'black-car-service-vs-uber-black',
    updated: '2026-12-30',
    title: 'Black Car Service vs Uber Black | An Honest Comparison',
    description:
      'How a booked black car service and Uber Black differ on price, waiting time at an airport, capacity and booking, using figures from both sides.',
    h1: 'Black car service vs Uber Black',
    nav: 'Black car vs Uber Black',
    blurb:
      'Where each one wins, using Uber\u2019s own published terms rather than guesswork. Uber Black is the better choice in two cases, and the page says which.',
  },
  {
    slug: 'how-far-in-advance-to-book',
    updated: '2026-12-30',
    title: 'How Far in Advance Should You Book a Car Service?',
    description:
      'How much notice a sedan, a stretch limousine and a coach really need, the dates that need more, and when booking on the day is perfectly reasonable.',
    h1: 'How far in advance should you book a car service?',
    nav: 'How far in advance to book',
    blurb:
      'What each vehicle class needs, the handful of dates across our five metros that need far more, and when same-day is fine.',
  },
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug) || null;
}

export const guideLinks = guides.map((g) => ({
  href: `/guides/${g.slug}`,
  label: g.nav,
}));
