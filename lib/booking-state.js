'use client';

/* The booking draft, kept in the browser between steps.

   One module owns reading and writing it, so no page can invent a field name
   the next page does not know about. Everything is wrapped, because private
   browsing and storage limits make localStorage throw rather than return
   null, and a thrown error here would blank the page. */

import { rateCard } from '@/lib/rate-card';

const KEY = 'booking-draft';

export const emptyDraft = {
  hourly: false,
  fromId: '',
  toId: '',
  date: '',
  time: '',
  hours: 4,
  passengers: 2,
  bags: 2,
  vehicle: '',
  meetAndGreet: false,
  childSeats: 0,
  flight: '',
  name: '',
  contact: '',
  notes: '',

  /* Step 4, the authorization. These are the visitor's own consent to the
     total, kept only in their browser until the booking is sent. No card
     number is ever held here, or anywhere else on the client. */
  authCardholder: false,
  authCharge: false,
  authTerms: false,
  authLegalName: '',
  authSignature: '',   // a PNG data URL of what they drew
  authAt: '',          // ISO timestamp of when they signed
  authTotal: null,     // the figure they signed for, so a later change is visible
};

/* True once all three boxes are ticked, a signature has been drawn and a
   legal name typed. The payment step refuses to load without this. */
export function isAuthorized(d) {
  return Boolean(
    d &&
    d.authCardholder && d.authCharge && d.authTerms &&
    d.authSignature && d.authLegalName.trim().length > 1
  );
}

/* Drafts outlive deploys. One sat in people's browsers naming the vehicle
   'limo', a key that was split into 'stretch9' and 'stretch16' in a later
   release, and every page that priced it got null back and crashed.

   So a draft is repaired on the way in rather than trusted. A vehicle the
   rate card no longer knows is dropped, and so is an hourly-only vehicle
   left on a point-to-point trip. The rest of the trip survives: the visitor
   lands on the vehicle step with their route and time intact and picks
   again, instead of meeting a blank screen. */
function repair(d) {
  const v = rateCard.vehicles[d.vehicle];
  const strandedHourly = v && rateCard.hourlyOnly.includes(d.vehicle) && !d.hourly;
  if (d.vehicle && (!v || strandedHourly)) return { ...d, vehicle: '' };
  return d;
}

export function readDraft() {
  if (typeof window === 'undefined') return { ...emptyDraft };
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? repair({ ...emptyDraft, ...JSON.parse(raw) }) : { ...emptyDraft };
  } catch {
    return { ...emptyDraft };
  }
}

/* True when this draft can be priced, which is what the later steps need
   before they render a figure. A coach is deliberately not priceable. */
export function isPriceable(d) {
  const v = d && rateCard.vehicles[d.vehicle];
  if (!v || v.quoteOnly) return false;
  return !(rateCard.hourlyOnly.includes(d.vehicle) && !d.hourly);
}

export function writeDraft(patch) {
  if (typeof window === 'undefined') return { ...emptyDraft };
  const next = { ...readDraft(), ...patch };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: the step still works, it just will not survive a
       reload, which is better than throwing on every keystroke */
  }
  return next;
}

export function clearDraft() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {}
}
