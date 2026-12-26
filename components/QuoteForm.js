'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

/* The quote forms have no backend yet. Before this, they carried
   onsubmit="return false" — which React does not recognise, so submitting
   reloaded the page and lost everything typed.

   Until a booking backend exists, submitting explains that and gives the
   phone and email instead. That is honest, and it keeps the enquiry.

   WHEN A BACKEND EXISTS: post the form data in handleSubmit and replace the
   notice below with the real confirmation. */
export default function QuoteForm({ children, className }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {children}

      {sent && (
        <div
          role="status"
          className="mt-4 rounded-lg border border-champagne/40 bg-champagne/5 px-4 py-3.5"
        >
          <p className="text-sm text-ivory leading-relaxed">
            Online booking isn&rsquo;t switched on yet.{' '}
            {site.phone && (
              <>
                Call{' '}
                <a href={site.phoneHref} className="text-champagne font-semibold tabular-nums">
                  {site.phone}
                </a>{' '}
                or email{' '}
              </>
            )}
            {!site.phone && 'Email '}
            <a href={`mailto:${site.email}`} className="text-champagne font-semibold">
              {site.email}
            </a>{' '}
            with these details and we&rsquo;ll come back with the rate in writing.
          </p>
        </div>
      )}
    </form>
  );
}
