/* Inline icons.

   These were Material Symbols loaded from Google Fonts. An icon font has a
   failure mode worth avoiding on a page like this: until the font arrives the
   browser paints the ligature text, so visitors briefly read "call",
   "flight_land" and "directions_car" where the icons should be - and if the
   font never arrives, that is what they are left with. It also costs a
   render-blocking request to a third-party host on the page whose loading
   speed matters most.

   Drawn at 24x24 on currentColor, so they inherit the text colour and size
   they sit in, exactly as the font did. */

const P = {
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3 6.5l9 6.5 9-6.5" />
    </>
  ),
  call: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></>,
  arrow_forward: <path d="M5 12h14M13 5l7 7-7 7" />,
  arrow_back: <path d="M19 12H5M11 19l-7-7 7-7" />,
  add: <path d="M12 5v14M5 12h14" />,
  remove: <path d="M5 12h14" />,
  photo_camera: <><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><circle cx="12" cy="12.5" r="3.5" /></>,
  lock: <><rect x="4" y="10" width="16" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  location_on: <><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  flight: <path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a1 1 0 0 0-.9 1.7l5.6 3.3-2.3 2.3-2.4-.5a.8.8 0 0 0-.7 1.3l4.2 4.2a.8.8 0 0 0 1.3-.7l-.5-2.4 2.3-2.3 3.3 5.6a1 1 0 0 0 1.7-.9Z" />,
  directions_car: <><path d="M3 13l2-6a2 2 0 0 1 2-1.4h10A2 2 0 0 1 19 7l2 6v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" /><circle cx="7" cy="13.5" r="1.2" /><circle cx="17" cy="13.5" r="1.2" /></>,
  badge: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6" /><circle cx="12" cy="12" r="2.2" /><path d="M8.5 17.2c.7-1.4 2-2.2 3.5-2.2s2.8.8 3.5 2.2" /></>,
  airplane_ticket: <><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4Z" /><path d="M10 6.5v2M10 11v2M10 15.5v2" /></>,
  tablet_mac: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M10.5 19h3" /></>,
};
P.flight_land = P.flight;

export default function Icon({ name, className = '', title }) {
  const d = P[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 w-[1em] h-[1em] ${className}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
    >
      {title ? <title>{title}</title> : null}
      {d}
    </svg>
  );
}
