import Updated from '@/components/Updated';

/* Who the operational facts on an airport page came from, and when they were
   last checked.

   Pickup zones, terminal names and ground-transport rules are published by
   the airport authority and they change - BNA moved every commercial
   operator to a single Ground Transportation Center, PHL numbers its limo
   zones, TPA and AUS publish operator permit rules. Naming the source lets
   a reader check the claim, and a dated page is one an answer engine can
   weigh against a stale one.

   The date is stored per airport rather than generated, so it only moves
   when somebody actually re-checks the facts. */
export default function SourceNote({ authority, href, updated }) {
  if (!authority) return null;
  return (
    <section className="bg-obsidian border-t border-obsidian-border py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl flex flex-col gap-2">
          <p className="text-xs text-ivory-muted leading-relaxed">
            Pickup zones, terminal names and ground-transport rules on this page come from{' '}
            <a
              href={href}
              className="text-champagne underline underline-offset-4"
              rel="nofollow noopener"
              target="_blank"
            >
              {authority}
            </a>
            . Airports change these without much notice, so check the official page before you
            travel if the detail matters to your plans. Fares and vehicle details are ours.
          </p>
          <Updated date={updated} />
        </div>
      </div>
    </section>
  );
}
