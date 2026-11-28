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
    const ids = items.map((j) => j.id)
    items.forEach(({ id, data }) => setJsonLd(id, data))
    return () => {
      ids.forEach(clearJsonLd)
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
