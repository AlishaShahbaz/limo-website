import ConfirmedStep from '@/components/booking/ConfirmedStep';
import { site } from '@/lib/site';

export const metadata = {
  title: `Booking confirmation | ${site.name}`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="bg-obsidian py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ConfirmedStep />
      </div>
    </div>
  );
}
