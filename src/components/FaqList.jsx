/** Accessible FAQ list using native <details>; content stays in the DOM for crawlers. */
export default function FaqList({ faqs, heading = 'Frequently asked questions' }) {
  if (!faqs?.length) return null;
  return (
    <section className="faq-list" aria-label={heading}>
      <h2>{heading}</h2>
      {faqs.map((f) => (
        <details key={f.q} className="faq-list__item glass">
          <summary><h3>{f.q}</h3></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}
