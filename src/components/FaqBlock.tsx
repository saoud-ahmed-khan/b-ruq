interface Faq {
  question: string
  answer: string
}

export function FaqBlock({
  title = 'Frequently asked questions',
  faqs,
  embedded = false,
}: {
  title?: string
  faqs: Faq[]
  /** List only, when a parent section already has the heading. */
  embedded?: boolean
}) {
  const list = (
    <div className="faq-list">
      {faqs.map((f) => (
        <details key={f.question} className="faq-item">
          <summary>{f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  )

  if (embedded) return list

  return (
    <section className="faq-block" aria-labelledby="faq-heading">
      <h2 id="faq-heading">{title}</h2>
      {list}
    </section>
  )
}
