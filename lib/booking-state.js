'use client';

/* The booking draft, kept in the browser between steps.

   One module owns reading and writing it, so no page can invent a field name
   the next page does not know about. Everything is wrapped, because private
   browsing and storage limits make localStorage throw rather than return
   null, and a thrown error here would blank the page. */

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
};

export function readDraft() {
  if (typeof window === 'undefined') return { ...emptyDraft };
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...emptyDraft, ...JSON.parse(raw) } : { ...emptyDraft };
  } catch {
    return { ...emptyDraft };
  }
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
