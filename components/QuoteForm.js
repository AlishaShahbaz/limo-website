'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

/* The quote and contact forms post to /api/enquiry, which emails the details
   to site.email. The visitor's own mail app is never opened: a mailto: link
   loses most enquiries because it needs a configured mail client and then a
   second decision to press send.

   If the mail key is not set in Vercel the route answers 503 and this falls
   back to showing the address. That is the honest failure: it never tells
   someone their message was sent when it was not. */
export default function QuoteForm({ children, className }) {
  const [state, setState] = useState('idle'); // idle | sending | sent | failed | unconfigured
  const [problem, setProblem] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (state === 'sending') return;

    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries());

    /* The contact form asks for email and phone separately; older forms use a
       single "contact" box. Work out which is which so the email that lands
       in the inbox always has them in the right place. */
    let email = d.email || '';
    let phone = d.phone || '';
    if (!email && !phone && d.contact) {
      if (String(d.contact).includes('@')) email = d.contact;
      else phone = d.contact;
    }

    setState('sending');
    setProblem('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: d.name || '',
          email,
          phone,
          when: d.when || '',
          party: d.party || '',
          detail: d.detail || d.message || '',
          company: d.company || '', // honeypot
          page: typeof window !== 'undefined' ? window.location.pathname : '',
        }),
      });

      const json = await res.json().catch(() => ({}));

      if (res.ok && json.ok) {
        setState('sent');
        form.reset();
        return;
      }
      if (res.status === 503) {
        setState('unconfigured');
        return;
      }
      setProblem(
        json.reason === 'name_required'
          ? 'Please add your name.'
          : json.reason === 'contact_required'
            ? 'Please add an email address or a phone number so we can reply.'
            : json.reason === 'email_invalid'
              ? 'That email address does not look right.'
              : ''
      );
      setState('failed');
    } catch {
      setProblem('');
      setState('failed');
    }
  }

  return (
    <form className={className} onSubmit={handleSubmit} noValidate>
      {children}

      {/* Honeypot. Hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state === 'sending' && (
        <p role="status" className="mt-4 text-sm text-ivory-muted">
          Sending&hellip;
        </p>
      )}

      {state === 'sent' && (
        <div
          role="status"
          className="mt-4 rounded-lg border border-champagne/40 bg-champagne/5 px-4 py-3.5"
        >
          <p className="text-sm text-ivory leading-relaxed">
            Thank you &mdash; your enquiry is with us. We reply with the rate in writing,
            normally the same day.
          </p>
        </div>
      )}

      {state === 'failed' && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-champagne/40 bg-champagne/5 px-4 py-3.5"
        >
          <p className="text-sm text-ivory leading-relaxed">
            {problem || 'That did not send.'} You can also email{' '}
            <a href={`mailto:${site.email}`} className="text-champagne font-semibold">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      {state === 'unconfigured' && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-champagne/40 bg-champagne/5 px-4 py-3.5"
        >
          <p className="text-sm text-ivory leading-relaxed">
            Our enquiry form is being connected. Please email{' '}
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
