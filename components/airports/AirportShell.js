import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import HeroBackdrop from '@/components/HeroBackdrop';

/* A shared shell for airport pages built from structured content, so a new
   airport is a data file rather than 300 lines of markup. Philadelphia and
   Nashville predate this and keep their own hand-written components. */

function Facts({ items }) {
  return (
    <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl divide-y divide-obsidian-border">
      {items.map((f) => (
        <div key={f.label} className="px-6 py-4">
          <div className="text-[11px] uppercase tracking-widest text-ivory-muted">{f.label}</div>
          <div className="font-display text-lg text-ivory mt-0.5 leading-snug">{f.value}</div>
        </div>
      ))}
    </div>
  );
}

function Source({ source }) {
  if (!source) return null;
  return (
    <p className="text-xs text-charcoal-muted leading-relaxed">
      Source:{' '}
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-charcoal"
      >
        {source.name}
      </a>
      , checked {source.checked}.
    </p>
  );
}

export default function AirportShell({ content, trail }) {
  const { hero, sections, faqs, faqHeading, code } = content;

  return (
    <>
      <Breadcrumb trail={trail} />

      <section className="relative overflow-hidden bg-obsidian py-20 lg:py-24 border-b border-obsidian-border">
        <HeroBackdrop kind="airport" slug={code} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="text-xs font-bold uppercase tracking-widest text-champagne">
              {hero.eyebrow}
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">
              {hero.h1}
            </h1>
            <p className="text-base text-ivory-muted leading-relaxed">{hero.intro}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/booking"
                className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                Get a flat rate
              </Link>
              <Link
                href={hero.cityHref}
                className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
              >
                {hero.cityLabel} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {sections.map((s, i) => {
        const light = i % 2 === 0;
        return (
          <section
            key={s.heading}
            className={
              light
                ? 'bg-pearl text-charcoal py-14 lg:py-20'
                : 'bg-obsidian border-b border-obsidian-border py-14 lg:py-20'
            }
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <h2
                    className={`font-display text-3xl lg:text-4xl font-semibold ${
                      light ? '' : 'text-ivory'
                    }`}
                  >
                    {s.heading}
                  </h2>
                  {s.body.map((para) => (
                    <p
                      key={para.slice(0, 40)}
                      className={`text-base leading-relaxed ${
                        light ? 'text-charcoal-muted' : 'text-ivory-muted'
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                  {light && s.source && <Source source={s.source} />}
                </div>

                <div className="lg:col-span-5 flex flex-col gap-4">
                  {s.facts && <Facts items={s.facts} />}
                  {s.list && (
                    <div
                      className={`rounded-2xl p-7 flex flex-col gap-4 border ${
                        light
                          ? 'bg-pearl-card border-pearl-border'
                          : 'bg-obsidian-elevated border-obsidian-border'
                      }`}
                    >
                      <h3
                        className={`font-display text-xl font-semibold ${
                          light ? '' : 'text-ivory'
                        }`}
                      >
                        {s.list.heading}
                      </h3>
                      <ul
                        className={`flex flex-col gap-2.5 text-sm ${
                          light ? 'text-charcoal-muted' : 'text-ivory-muted'
                        }`}
                      >
                        {s.list.items.map((x) => (
                          <li key={x} className="flex gap-2.5">
                            <span className="text-champagne shrink-0" aria-hidden="true">&bull;</span>
                            <span>{x}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!light && s.source && (
                    <p className="text-xs text-ivory-muted leading-relaxed">
                      Source:{' '}
                      <a
                        href={s.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ivory underline underline-offset-2 hover:text-champagne"
                      >
                        {s.source.name}
                      </a>
                      , checked {s.source.checked}.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-pearl text-charcoal py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl lg:text-4xl font-semibold mb-8">{faqHeading}</h2>
          <dl className="flex flex-col divide-y divide-pearl-border border-t border-pearl-border">
            {faqs.map((f) => (
              <div key={f.q} className="py-6 flex flex-col gap-2">
                <dt className="font-display text-xl font-semibold">{f.q}</dt>
                <dd className="text-base text-charcoal-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
