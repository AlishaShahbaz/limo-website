import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import BookingSteps from '@/components/BookingSteps';
import TripStep from '@/components/booking/TripStep';
import { graph, breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

export const metadata = {
  title: `Book a Chauffeur Car | Flat Rate First | ${site.name}`,
  description:
    'See your full price before anything is booked, airport fee and gratuity already inside it. Sedans, SUVs and Sprinters in five US metros. Get a flat rate now.',
  alternates: { canonical: '/booking' },
};

const trail = [{ name: 'Home', href: '/' }, { name: 'Book a ride' }];

export default function BookingPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
      <Breadcrumb trail={trail} />
      <BookingSteps current={1} />
      <div className="bg-obsidian py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h1 className="font-display text-3xl lg:text-4xl text-ivory">Where are you going?</h1>
            <p className="text-ivory-muted mt-3 leading-relaxed">
              The price appears as soon as you pick a vehicle, broken down line by line. Nothing is added later.
            </p>
          </div>
          <TripStep />
        </div>
      </div>
    </>
  );
}
