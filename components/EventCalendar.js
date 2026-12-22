import Link from 'next/link';
import { upcomingEvents } from '@/lib/events';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

function groupByMonth(events) {
  const groups = new Map();
  for (const e of events) {
    const key = e.start.slice(0, 7);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(e);
  }
  return [...groups.entries()].map(([key, items]) => {
    const [y, m] = key.split('-');
    return { label: `${MONTHS[Number(m) - 1]} ${y}`, items };
  });
}

export default function EventCalendar({ calendar, cityName }) {
  const events = upcomingEvents(calendar);
  if (events.length === 0) return null;

  const months = groupByMonth(events);

  /* Some venues publish attendance, some don't. Show the figures only where
     they genuinely exist — never estimate them. */
  const withAttendance = events.filter((e) => typeof e.attendance === 'number');
  const hasAttendance = withAttendance.length > 0;
  const total = withAttendance.reduce((s, e) => s + e.attendance, 0);
  const biggest = hasAttendance
    ? withAttendance.reduce((a, b) => (b.attendance > a.attendance ? b : a))
    : null;

  const longest = events.reduce((a, b) => {
    const span = (x) => new Date(x.end) - new Date(x.start);
    return span(b) > span(a) ? b : a;
  });

  const stats = hasAttendance
    ? [
        { v: events.length.toString(), l: 'events of 2,000+ people' },
        { v: total.toLocaleString(), l: 'visitors expected in total' },
        {
          v: biggest.attendance.toLocaleString(),
          l: `largest single event — ${biggest.name.split(' ').slice(0, 3).join(' ')}`,
        },
      ]
    : [
        { v: events.length.toString(), l: 'events currently on the calendar' },
        {
          v: months.length.toString(),
          l: months.length === 1 ? 'month covered' : 'months covered',
        },
        {
          v: longest.dates.split(' ')[0],
          l: `longest run — ${longest.name.split(' ').slice(0, 3).join(' ')}`,
        },
      ];

  return (
    <section className="bg-obsidian border-t border-obsidian-border py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-champagne">
            Know before you book
          </span>
          <h2 className="font-display text-3xl lg:text-5xl font-semibold text-ivory mt-2 leading-tight">
            What&rsquo;s filling {cityName} hotels
          </h2>
          <p className="text-base text-ivory-muted leading-relaxed mt-4">
            {calendar.venue} publishes its booking calendar in advance, so the busy
            weeks are known months ahead. On these dates downtown traffic is heavier,
            hotel rooms go early and so do cars. Book further out for the dates below.
          </p>
          <p className="text-sm text-ivory-muted leading-relaxed mt-3">{calendar.venueNote}</p>
        </div>

        {/* Headline figures, drawn straight from the list below */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-obsidian-border rounded-2xl overflow-hidden mb-10">
          {stats.map((s) => (
            <div key={s.l} className="bg-obsidian-elevated px-6 py-7">
              <div className="font-display text-4xl font-semibold text-champagne tabular-nums">
                {s.v}
              </div>
              <div className="text-xs text-ivory-muted mt-1.5 leading-relaxed">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-8">
          {months.map((m) => (
            <div key={m.label}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-ivory-muted pb-3 mb-1 border-b border-obsidian-border">
                {m.label}
              </h3>
              <ul className="divide-y divide-obsidian-border">
                {m.items.map((e) => (
                  <li
                    key={e.name + e.start}
                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-3.5"
                  >
                    <span className="text-sm text-champagne tabular-nums shrink-0 sm:w-56">
                      {e.dates}
                    </span>
                    <span className="text-base text-ivory flex-1 leading-snug">{e.name}</span>
                    {typeof e.attendance === 'number' && (
                      <span className="text-sm text-ivory-muted tabular-nums shrink-0">
                        {e.attendance.toLocaleString()} expected
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-7 border-t border-obsidian-border">
          <p className="text-xs text-ivory-muted leading-relaxed max-w-xl">
            {calendar.note} Source:{' '}
            <a
              href={calendar.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory underline underline-offset-2 hover:text-champagne"
            >
              {calendar.source.name}
            </a>
            , checked {calendar.source.checked}. Dates can change — confirm with the
            organiser before you travel.
          </p>
          <Link
            href="/booking"
            className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors shrink-0 text-center"
          >
            Reserve for these dates
          </Link>
        </div>
      </div>
    </section>
  );
}
