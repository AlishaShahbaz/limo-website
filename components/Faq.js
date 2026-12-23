/* The visible FAQ. The matching FAQPage schema is generated from the same
   array, so a question can never appear in one and not the other. */
export default function Faq({ faqs, heading = 'Common questions' }) {
  if (!faqs || faqs.length === 0) return null;
  return (
    <section className="bg-pearl">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
      <h2 className="font-display text-3xl lg:text-4xl font-semibold text-charcoal mb-8">
        {heading}
      </h2>
      <dl className="flex flex-col divide-y divide-pearl-border border-t border-pearl-border">
        {faqs.map((f) => (
          <div key={f.q} className="py-6 flex flex-col gap-2">
            <dt className="font-display text-xl font-semibold text-charcoal">{f.q}</dt>
            <dd className="text-base text-charcoal-muted leading-relaxed">{f.a}</dd>
          </div>
        ))}
        </dl>
      </div>
    </section>
  );
}
