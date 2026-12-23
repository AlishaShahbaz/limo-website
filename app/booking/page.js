import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import Icon from '@/components/Icon';
import BookingForm from '@/components/BookingForm';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Get a Flat Rate | Book a Chauffeur Car | Aurelia Limo',
  description:
    'Tell us the trip and we send one flat rate in writing, with tolls, airport fees and gratuity included. Sedans, SUVs and Sprinter vans in five US metros.',
  alternates: { canonical: '/booking' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Book a ride' },
];

export default function BookingPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
      <Breadcrumb trail={trail} />
      <div className="bg-obsidian py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href="/#book"
              className="inline-flex items-center gap-2 text-sm text-ivory-muted hover:text-champagne transition-colors"
            >
              <Icon name="arrow_back" />
              <span>Back to the rate finder</span>
            </Link>
            <h1 className="font-display text-3xl lg:text-5xl text-ivory mt-5 max-w-3xl">
              Tell us the trip and we&rsquo;ll send the rate
            </h1>
            <p className="text-ivory-muted mt-4 max-w-2xl leading-relaxed">
              One figure, agreed in writing before you travel, with tolls, airport fees
              and gratuity already in it. Nothing is added afterwards.
            </p>
          </div>

          <BookingForm />
        </div>
      </div>
    </>
  );
}
