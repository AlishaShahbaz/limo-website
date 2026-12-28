import Schema from '@/components/Schema';
import { notFound } from 'next/navigation';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';
import PhiladelphiaAirport from '@/components/airports/Philadelphia';
import NashvilleAirport from '@/components/airports/Nashville';
import { faqs as phlFaqs } from '@/components/airports/philadelphia.faqs';
import { faqs as bnaFaqs } from '@/components/airports/nashville.faqs';
import AirportShell from '@/components/airports/AirportShell';
import SourceNote from '@/components/airports/SourceNote';
import { tampaContent } from '@/components/airports/tampa.content';
import { austinContent } from '@/components/airports/austin.content';
import { charlotteContent } from '@/components/airports/charlotte.content';

/* Pages built from the shared shell pass their content through. */
const shell = (content) => function ShellPage({ trail }) {
  return <AirportShell content={content} trail={trail} />;
};

/* One airport page per city, each with its own researched content. A city
   appears here only once its page carries real, city-specific material —
   add the entry below and set airport.hasPage in lib/cities.js to match. */
const AIRPORT_PAGES = {
  'pennsylvania/philadelphia': {
    state: 'pennsylvania',
    city: 'philadelphia',
    cityName: 'Philadelphia',
    stateName: 'Pennsylvania',
    code: 'PHL',
    source: { authority: 'Philadelphia International Airport', href: 'https://www.phl.org/to-and-from/taxis-and-limousines', updated: '2026-12-27' },
    crumb: 'PHL Airport Car Service',
    title: 'PHL Airport Car Service | Philadelphia Transfers 24/7',
    description:
      'Philadelphia airport car service to and from PHL. Flight tracking, free wait time, zone pickup guidance and flat rates to Center City and the Main Line.',
    faqs: phlFaqs,
    Component: PhiladelphiaAirport,
  },
  'tennessee/nashville': {
    state: 'tennessee',
    city: 'nashville',
    cityName: 'Nashville',
    stateName: 'Tennessee',
    code: 'BNA',
    source: { authority: 'Nashville International Airport', href: 'https://flynashville.com/ground-transportation', updated: '2026-12-27' },
    crumb: 'BNA Airport Car Service',
    title: 'BNA Airport Car Service | Nashville Transfers 24/7',
    description:
      'Nashville airport car service to and from BNA. Where the car waits, real drive times to downtown, Brentwood and Franklin, and what the construction changed.',
    faqs: bnaFaqs,
    Component: NashvilleAirport,
  },
  'florida/tampa': {
    state: 'florida',
    city: 'tampa',
    cityName: 'Tampa',
    stateName: 'Florida',
    code: 'TPA',
    source: { authority: 'Tampa International Airport', href: 'https://www.tampaairport.com/ground-transportation', updated: '2026-12-27' },
    crumb: 'TPA Airport Car Service',
    title: 'TPA Airport Car Service | Tampa Flat-Rate Transfers 24/7',
    description:
      'Tampa airport car service to and from TPA. Where a pre-booked car meets you on Level 1, how the Red and Blue sides work, and where rideshare really waits.',
    faqs: tampaContent.faqs,
    Component: shell(tampaContent),
  },
  'texas/austin': {
    state: 'texas',
    city: 'austin',
    cityName: 'Austin',
    stateName: 'Texas',
    code: 'AUS',
    source: { authority: 'Austin-Bergstrom International Airport', href: 'https://www.flyaustin.com/ground-transportation/', updated: '2026-12-27' },
    crumb: 'AUS Airport Car Service',
    title: 'AUS Airport Car Service | Austin Flat-Rate Transfers 24/7',
    description:
      'Austin airport car service to and from AUS. One terminal since the South Terminal closed, where pre-arranged cars pick up, and what the rebuild changed.',
    faqs: austinContent.faqs,
    Component: shell(austinContent),
  },
  'north-carolina/charlotte': {
    state: 'north-carolina',
    city: 'charlotte',
    cityName: 'Charlotte',
    stateName: 'North Carolina',
    code: 'CLT',
    source: { authority: 'Charlotte Douglas International Airport', href: 'https://www.cltairport.com', updated: '2026-12-27' },
    crumb: 'CLT Airport Car Service',
    title: 'CLT Airport Car Service | Charlotte Transfers 24/7',
    description:
      'Charlotte airport car service to and from CLT. Why rideshare pickup is upstairs, where pre-booked cars wait, and how a hub airport changes your timing.',
    faqs: charlotteContent.faqs,
    Component: shell(charlotteContent),
  },
};

/* Same reason as the city page one level up. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(AIRPORT_PAGES).map(({ state, city }) => ({ state, city }));
}

export async function generateMetadata({ params }) {
  const { state, city } = await params;
  const page = AIRPORT_PAGES[`${state}/${city}`];
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${state}/${city}/airport-car-service` },
  };
}

export default async function AirportCarServicePage({ params }) {
  const { state, city } = await params;
  const page = AIRPORT_PAGES[`${state}/${city}`];
  if (!page) notFound();

  const { Component } = page;
  const trail = [
    { name: 'Home', href: '/' },
    { name: page.cityName, href: `/${state}/${city}` },
    { name: page.crumb },
  ];

  return (
    <>
      <Schema
        data={graph(
          breadcrumbSchema(trail),
          serviceSchema({
            name: `${page.code} airport car service`,
            description: page.description,
            areaServed: {
              '@type': 'City',
              name: page.cityName,
              containedInPlace: { '@type': 'State', name: page.stateName },
            },
            url: `/${state}/${city}/airport-car-service`,
          }),
          faqSchema(page.faqs)
        )}
      />
      <Component trail={trail} />
      <SourceNote {...page.source} />
    </>
  );
}
