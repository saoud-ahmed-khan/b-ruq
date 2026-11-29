import { createContext } from 'react'
import type { JsonLdItem, SeoProps } from './seo'

export interface SeoHead {
  seo: SeoProps
  jsonLd: JsonLdItem[]
}

/** The build-time prerender passes a collector here to read each page's head. */
export const SeoSinkContext = createContext<((head: SeoHead) => void) | null>(null)
