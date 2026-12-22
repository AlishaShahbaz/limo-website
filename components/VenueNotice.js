import Link from 'next/link';

/* For a city whose main convention venue is unavailable. Austin's was
   demolished, so there is no calendar to publish — but the reason is itself
   useful to anyone planning transport there, and nobody else in this niche
   explains it. */
export default function VenueNotice({ notice, cityName }) {
  if (!notice) return null;

  return (
    <section className="bg-obsidian border-t border-obsidian-border py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">
              Know before you book
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold text-ivory leading-tight">
              {notice.heading}
            </h2>
            {notice.body.map((para) => (
              <p key={para.slice(0, 40)} className="text-base text-ivory-muted leading-relaxed">
                {para}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Quote a transfer in {cityName}
              </Link>
              <Link
                href="/services/hourly-charter"
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Hourly charter for multi-venue days &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl divide-y divide-obsidian-border">
              {notice.facts.map((f) => (
                <div key={f.label} className="px-6 py-5">
                  <div className="text-[11px] uppercase tracking-widest text-ivory-muted">
                    {f.label}
                  </div>
                  <div className="font-display text-xl text-ivory mt-1 leading-snug">
                    {f.value}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-ivory-muted leading-relaxed">
              Source:{' '}
              <a
                href={notice.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory underline underline-offset-2 hover:text-champagne"
              >
                {notice.source.name}
              </a>
              , checked {notice.source.checked}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
