import BookingSteps from '@/components/BookingSteps';
import ReviewStep from '@/components/booking/ReviewStep';

/* A step inside the booking funnel. It is kept out of the index: on its own
   it has nothing to rank for, and an empty draft just bounces back a step. */
export const metadata = {
  title: 'Review your booking | Aurelia Limo',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <BookingSteps current={4} />
      <div className="bg-obsidian py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h1 className="font-display text-3xl lg:text-4xl text-ivory">Check it over</h1>
            <p className="text-ivory-muted mt-3 leading-relaxed">Nothing is booked yet. Send it and we confirm the rate in writing.</p>
          </div>
          <ReviewStep />
        </div>
      </div>
    </>
  );
}
