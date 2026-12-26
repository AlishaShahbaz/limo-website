import { getPlace, distanceBetween, isAirportTrip } from '@/lib/places';
import { quote } from '@/lib/pricing';
import { rateCard } from '@/lib/rate-card';

/* Turns a booking draft into the quote behind it and a plain-text summary.

   Both the authorization step and the payment step need exactly this, and
   they must never disagree about the total, so the arithmetic happens once
   here and both read the result. */

export function quoteFor(draft) {
  if (!draft) return null;
  const from = getPlace(draft.fromId);
  const d = draft.hourly ? null : distanceBetween(draft.fromId, draft.toId);
  return quote({
    vehicle: draft.vehicle,
    miles: d?.miles ?? null,
    hours: draft.hours,
    hourly: draft.hourly,
    airport: draft.hourly
      ? Boolean(from?.airport)
      : isAirportTrip(draft.fromId, draft.toId),
    meetAndGreet: draft.meetAndGreet,
    childSeats: draft.childSeats,
  });
}

export function requestText(draft, q) {
  const from = getPlace(draft.fromId);
  const to = draft.hourly ? null : getPlace(draft.toId);
  const d = draft.hourly ? null : distanceBetween(draft.fromId, draft.toId);

  return [
    q?.quoteOnly ? 'Coach quote request' : 'Booking request',
    '',
    `Passenger: ${draft.name}`,
    `Contact: ${draft.contact}`,
    '',
    `Pickup: ${from?.name ?? ''}`,
    draft.hourly ? `Duration: ${draft.hours} hours, as directed` : `Drop-off: ${to?.name ?? ''}`,
    `When: ${draft.date} at ${draft.time}`,
    d ? `Distance: ${d.miles} miles${d.estimated ? ' (estimated)' : ''}` : null,
    `Vehicle: ${q?.name ?? draft.vehicle}`,
    `Passengers: ${draft.passengers}, bags: ${draft.bags}`,
    draft.flight ? `Flight: ${draft.flight}` : null,
    draft.meetAndGreet ? 'Meet and greet: yes' : null,
    draft.childSeats > 0 ? `Child seats: ${draft.childSeats}` : null,
    draft.notes ? `Notes: ${draft.notes}` : null,
    '',
    q?.quoteOnly
      ? 'Price: quoted by hand, not yet set'
      : `Quoted total: ${rateCard.currency}${q.total.toFixed(2)}`,
    ...(q?.lines ?? [])
      .filter((l) => !l.note)
      .map((l) => `  ${l.label}: ${rateCard.currency}${l.amount.toFixed(2)}`),
    draft.authSignature
      ? `\nAuthorized by ${draft.authLegalName} on ${draft.authAt} for ${rateCard.currency}${Number(draft.authTotal).toFixed(2)}`
      : null,
  ].filter(Boolean).join('\n');
}

export function mailtoFor(draft, q, email) {
  const from = getPlace(draft.fromId);
  const subject = q?.quoteOnly
    ? `Coach quote — ${from?.name ?? ''} ${draft.date}`
    : `Booking request — ${from?.name ?? ''} ${draft.date}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(requestText(draft, q))}`;
}
