import BookingSteps from '@/components/BookingSteps';
import VehicleStep from '@/components/booking/VehicleStep';
import { site } from '@/lib/site';

/* A step inside the booking funnel. It is kept out of the index: on its own
   it has nothing to rank for, and an empty draft just bounces back a step. */
export const metadata = {
  title: `Choose your vehicle | ${site.name}`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <BookingSteps current={2} />
      <div className="bg-obsidian py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h1 className="font-display text-3xl lg:text-4xl text-ivory">Choose your vehicle</h1>
            <p className="text-ivory-muted mt-3 leading-relaxed">Every class, with the full price for this exact trip.</p>
          </div>
          <VehicleStep />
        </div>
      </div>
    </>
  );
}
