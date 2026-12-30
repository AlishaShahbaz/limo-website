import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { site } from '@/lib/site';
import QuoteForm from '@/components/QuoteForm';

export const metadata = {
  title: 'Contact Bellcourt Limo | Reservations and Dispatch by Email',
  description: 'Reach Bellcourt Limo reservations by email, any day of the week. What to put in your message so that a chauffeur quote comes back in one reply, not four.',
  alternates: { canonical: '/contact' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Contact' },
];

const faqs = [
  {
    q: 'How quickly will I get an answer?',
    a: 'Email quotes come back within the hour during US business hours, and by the next morning if you write overnight. There is no phone line yet, so email is the way in.',
  },
  {
    q: 'Can I book for someone else?',
    a: "Yes, and it is common. Give us the passenger's name and mobile number so the chauffeur contacts the right person on arrival.",
  },
  {
    q: 'How late can I change or cancel?',
    a: 'The cancellation terms are stated on your confirmation before you pay, and they differ between a sedan and a wedding booking. Ask before you confirm if the date is uncertain.',
  },
  {
    q: 'Do you take bookings outside the five cities?',
    a: 'Long-distance runs starting in one of our cities, yes. A booking that both starts and ends outside them, no, and we will say so rather than subcontract it blind.',
  },
];

export default function ContactPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), faqSchema(faqs))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 max-w-3xl flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Contact</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Talk to Dispatch</h1>
      <p className="text-base text-ivory-muted leading-relaxed">Reservations, changes and anything urgent go to the same inbox. We are not running a phone line yet, so everything comes through email and is answered by a person, not a bot.</p><p className="text-base text-ivory-muted leading-relaxed">If you are writing about an existing booking, put the booking reference in the first line. If it is a new booking, the six things below get you a quote in one reply instead of four.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
  <div className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-4">
    <h2 className="font-display text-2xl font-semibold">Reach us</h2>
    {site.phone && (
      <div><p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Phone</p>
        <a href={site.phoneHref} className="font-display text-3xl font-semibold tabular-nums hover:text-champagne">{site.phone}</a>
        <p className="text-xs text-charcoal-muted mt-1">24 hours, every day</p></div>
    )}
    <div><p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Reservations &amp; dispatch</p>
      <a href={`mailto:${site.email}`} className="font-display text-2xl font-semibold hover:text-champagne break-all">{site.email}</a>
      <p className="text-xs text-charcoal-muted mt-1">Quotes answered within the hour during US business hours</p></div>
    <div><p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Service area</p>
      <p className="text-sm text-charcoal-muted leading-relaxed">Philadelphia, Tampa, Nashville, Charlotte and Austin, and the regions around them.</p></div>
  </div>
  <div className="bg-pearl-card border border-pearl-border rounded-2xl p-7 flex flex-col gap-4">
    <h2 className="font-display text-2xl font-semibold">Six things that get you a quote in one reply</h2>
    <ol className="flex flex-col gap-3 text-sm text-charcoal-muted leading-relaxed list-decimal pl-5">
      <li><strong className="text-charcoal">Date and time.</strong> For an arrival, the flight number instead.</li>
      <li><strong className="text-charcoal">Pickup address</strong>, and the drop-off address.</li>
      <li><strong className="text-charcoal">How many passengers</strong>, and how many <em>checked</em> bags.</li>
      <li><strong className="text-charcoal">Point-to-point or hourly.</strong> If unsure, describe the day and we will say which is cheaper.</li>
      <li><strong className="text-charcoal">Child seats</strong>, step assistance or oversized items, if any.</li>
      <li><strong className="text-charcoal">Meet-and-greet or kerbside</strong>, for an airport pickup.</li>
    </ol>
  </div></div></div></section>
      {/* The page used to link onward to /booking and offer no way to write
          from here, so a visitor with a question had to leave. QuoteForm is
          honest about the missing backend: it does not fake a confirmation,
          it hands back the phone and email. */}
      <section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mb-3">
              Or send it from here
            </h2>
            <p className="text-base text-ivory-muted leading-relaxed mb-7">
              Fill in what you know. Anything you leave blank we will ask about in the reply,
              and nothing is booked by this form.
            </p>
            <QuoteForm className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Your name</span>
                  <input id="c-name" name="name" type="text" autoComplete="name" required
                    className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-champagne focus:outline-none" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Email</span>
                  <input id="c-email" name="email" type="email" autoComplete="email" required
                    className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-champagne focus:outline-none" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Phone number</span>
                  <input id="c-phone" name="phone" type="tel" autoComplete="tel"
                    className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-champagne focus:outline-none" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Date and time, or flight number</span>
                  <input id="c-when" name="when" type="text"
                    className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-champagne focus:outline-none" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Passengers and checked bags</span>
                  <input id="c-party" name="party" type="text"
                    className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-champagne focus:outline-none" />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">Pickup and drop-off, and anything else</span>
                <textarea id="c-detail" name="detail" rows={4}
                  className="bg-obsidian-card border border-obsidian-border rounded-xl px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-champagne focus:outline-none" />
              </label>
              <button type="submit"
                className="self-start bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-sm px-8 py-3.5 rounded-xl transition-colors">
                Send this enquiry
              </button>
            </QuoteForm>
          </div>
        </div>
      </section>
<section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory mb-8" id="faq">Common questions</h2><div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">How quickly will I get an answer?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Email quotes come back within the hour during US business hours, and by the next morning if you write overnight. There is no phone line yet, so email is the way in.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Can I book for someone else?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Yes, and it is common. Give us the passenger's name and mobile number so the chauffeur contacts the right person on arrival.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">How late can I change or cancel?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">The cancellation terms are stated on your confirmation before you pay, and they differ between a sedan and a wedding booking. Ask before you confirm if the date is uncertain.</p></div><div className="bg-obsidian-elevated border-obsidian-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold text-ivory">Do you take bookings outside the five cities?</h3>
      <p className="text-sm text-ivory-muted leading-relaxed">Long-distance runs starting in one of our cities, yes. A booking that both starts and ends outside them, no, and we will say so rather than subcontract it blind.</p></div></div></div></section>
    </>
  );
}
