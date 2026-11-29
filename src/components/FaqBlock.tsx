import { revealProps } from '../lib/reveal'

interface Faq {
  question: string
  answer: string
}

export function FaqBlock({
  title = 'Frequently asked questions',
  faqs,
  embedded = false,
  open = false,
  reveal = false,
}: {
  title?: string
  faqs: Faq[]
  /** List only, when a parent section already has the heading. */
  embedded?: boolean
  /** Show answers immediately. Details stay in the DOM either way. */
  open?: boolean
  /** Fade each item in as it scrolls into view. Homepage only. */
  reveal?: boolean
}) {
  const list = (
    <div className="faq-list">
      {faqs.map((f, index) => {
        const motion = reveal ? revealProps(index) : {}
        return open ? (
          <article key={f.question} className="faq-item" {...motion}>
            <h3>{f.question}</h3>
            <p>{f.answer}</p>
          </article>
        ) : (
          <details key={f.question} className="faq-item" {...motion}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        )
      })}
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
