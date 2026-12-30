/* A plain table for the guide pages. The guides each have a different shape,
   so this only handles the markup both of them share - the rows themselves
   are built in the page from the rate card or the policy file, never typed.

   tone: 'dark' on an obsidian section, 'light' on a pearl one. The guides
   alternate the two the way the city and route pages do. */
export default function GuideTable({ caption, columns, rows, tone = 'dark' }) {
  if (!rows || rows.length === 0) return null;

  const head = tone === 'dark' ? 'text-ivory-muted' : 'text-charcoal-muted';
  const rule = tone === 'dark' ? 'border-obsidian-border' : 'border-pearl-border';
  const divide = tone === 'dark' ? 'divide-obsidian-border' : 'divide-pearl-border';
  const label = tone === 'dark' ? 'text-ivory' : 'text-charcoal';
  const cell = tone === 'dark' ? 'text-ivory-muted' : 'text-charcoal-muted';

  return (
    <div className="overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0">
      <table className="w-full min-w-[34rem] text-left border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className={`border-b ${rule}`}>
            {columns.map((c, i) => (
              <th
                key={c}
                scope="col"
                className={`py-3 ${i === 0 ? 'pr-4' : 'px-4'} text-xs font-bold uppercase tracking-widest ${head}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={`divide-y ${divide}`}>
          {rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row" className={`py-3.5 pr-4 text-sm font-semibold ${label}`}>
                {r[0]}
              </th>
              {r.slice(1).map((v, i) => (
                <td key={i} className={`py-3.5 px-4 text-sm ${cell} tabular-nums`}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
