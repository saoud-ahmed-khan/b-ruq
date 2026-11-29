import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const TARGETS = [
  '.page-hero',
  '.section-head',
  '.section',
  '.section > h2',
  '.category-tile',
  '.brand-card',
  '.product-card',
  '.guide-card',
  '.faq-item',
  '.faq-block > h2',
  '.answer-list > article',
  '.discover-bms__panel',
  '.section__more',
  '.detail-layout > *',
  '.contact-grid > *',
  '.article__body > *',
  '.home-band--cta .home-band__inner > *',
  '.site-footer',
].join(',')

/** Fade and rise each block once as it enters. Nested wrappers are skipped so a card is not hidden twice. */
export function usePageMotion() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(TARGETS))
    const leaves = nodes.filter(
      (node) => !nodes.some((other) => other !== node && node.contains(other)),
    )
    if (reduce) {
      document.documentElement.classList.remove('motion')
      leaves.forEach((node) => node.classList.add('is-in'))
      return
    }

    document.documentElement.classList.add('motion')
    const groups = new Map<HTMLElement, HTMLElement[]>()
    leaves.forEach((node) => {
      const parent = node.parentElement
      if (!parent) return
      const list = groups.get(parent) ?? []
      list.push(node)
      groups.set(parent, list)
    })
    groups.forEach((list) => {
      list.forEach((node, index) => {
        node.setAttribute('data-reveal', '')
        node.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 110}ms`)
      })
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px 64px 0px', threshold: 0.12 },
    )
    leaves.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [pathname])
}
