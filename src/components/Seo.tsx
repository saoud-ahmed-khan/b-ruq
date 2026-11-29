import { useEffect } from 'react'
import {
  applySeo,
  clearJsonLd,
  setJsonLd,
  type SeoProps,
} from '../lib/seo'

interface Props extends SeoProps {
  jsonLd?: { id: string; data: unknown }[]
}

export function Seo({ jsonLd, ...seo }: Props) {
  const serialized = JSON.stringify(jsonLd ?? [])

  useEffect(() => {
    applySeo(seo)
    const items = JSON.parse(serialized) as { id: string; data: unknown }[]
    const keep = new Set(items.map((item) => item.id))
    keep.add('ld-local')
    document.querySelectorAll('script[type="application/ld+json"][id]').forEach((el) => {
      if (!keep.has(el.id)) el.remove()
    })
    items.forEach(({ id, data }) => setJsonLd(id, data))
    return () => {
      items.forEach(({ id }) => {
        if (id !== 'ld-local') clearJsonLd(id)
      })
    }
  }, [
    seo.title,
    seo.description,
    seo.path,
    seo.image,
    seo.type,
    seo.noindex,
    serialized,
  ])

  return null
}
