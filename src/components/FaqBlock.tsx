interface Faq {
  question: string
  answer: string
}

export function FaqBlock({
  title = 'Frequently asked questions',
  faqs,
}: {
  title?: string
  faqs: Faq[]
}) {
  return (
    <section className="faq-block" aria-labelledby="faq-heading">
      <h2 id="faq-heading">{title}</h2>
      <div className="faq-list">
        {faqs.map((f) => (
          <details key={f.question} className="faq-item">
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
