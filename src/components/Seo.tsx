import { useContext, useEffect } from 'react'
import {
  applySeo,
  clearJsonLd,
  localBusinessJsonLd,
  setJsonLd,
  type JsonLdItem,
  type SeoProps,
} from '../lib/seo'

interface Props extends SeoProps {
  jsonLd?: JsonLdItem[]
}

import { SeoSinkContext } from '../lib/seoSink'

/** Every page carries the business entity so search engines tie each URL to the shop. */
function withBusiness(items: JsonLdItem[]): JsonLdItem[] {
  if (items.some((item) => item.id === 'ld-local')) return items
  return [{ id: 'ld-local', data: localBusinessJsonLd() }, ...items]
}

export function Seo({ jsonLd, ...seo }: Props) {
  const sink = useContext(SeoSinkContext)
  const items = withBusiness(jsonLd ?? [])
  sink?.({ seo, jsonLd: items })

  const serialized = JSON.stringify(items)

  useEffect(() => {
    applySeo(seo)
    const list = JSON.parse(serialized) as JsonLdItem[]
    const keep = new Set(list.map((item) => item.id))
    document.querySelectorAll('script[type="application/ld+json"][id]').forEach((el) => {
      if (!keep.has(el.id)) el.remove()
    })
    list.forEach(({ id, data }) => setJsonLd(id, data))
    return () => {
      list.forEach(({ id }) => {
        if (id !== 'ld-local') clearJsonLd(id)
      })
    }
  }, [
    seo.title,
    seo.description,
    seo.path,
    seo.image,
    seo.imageAlt,
    seo.type,
    seo.noindex,
    seo.published,
    seo.modified,
    serialized,
  ])

  return null
}
