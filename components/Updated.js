/* A visible "last updated" date.

   It goes on pages that carry researched facts which go stale - the city
   and airport pages especially, where a closure time or a construction
   phase can change. The rule that matters is that the date only moves when
   the page was genuinely edited, so it is stored per page in the data
   rather than printed from new Date(), which would make every page claim
   it was updated on the day it happened to be built. */
export default function Updated({ date, tone = 'dark' }) {
  if (!date) return null;
  const shown = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
  return (
    <p className={`text-xs ${tone === 'dark' ? 'text-ivory-muted' : 'text-charcoal-muted'}`}>
      Last updated <time dateTime={date}>{shown}</time>
    </p>
  );
}
