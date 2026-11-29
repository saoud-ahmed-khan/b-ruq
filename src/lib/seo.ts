import { SITE } from '../data/site'
import { categories } from '../data/catalog'

export interface SeoProps {
  title: string
  description: string
  path?: string
  image?: string
  /** Describes the share image for screen readers and social cards. */
  imageAlt?: string
  type?: 'website' | 'article' | 'product'
  noindex?: boolean
  /** Article dates, written as article:published_time / modified_time. */
  published?: string
  modified?: string
}

export interface JsonLdItem {
  id: string
  data: unknown
}

type HeadTag =
  | { kind: 'meta'; attr: 'name' | 'property'; key: string; content: string }
  | { kind: 'link'; rel: string; href: string }

/** Shared share image: 1200×630 JPEG, small enough for WhatsApp previews. */
export const DEFAULT_SHARE_IMAGE = '/images/og/b-ruq-share.jpg'

export function absoluteUrl(path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${SITE.siteUrl}${p}`
}

/**
 * Large page photos are WebP; link previews (WhatsApp especially) want a JPEG.
 * scripts/optimize-images.mjs writes a 1200×630 twin to /images/og/<name>.jpg.
 */
const SHARE_TWINS = new Set([
  'hero-ev-solar',
  'bms-home',
  'bms-category-hero',
  'bms-board-banner',
  'guides-night-home',
  'section-solar-home',
])

export function shareImage(image: string): string {
  const match = /^\/images\/([\w-]+)\.(png|webp)$/.exec(image)
  if (match && SHARE_TWINS.has(match[1])) return `/images/og/${match[1]}.jpg`
  if (/\.webp$/.test(image)) return DEFAULT_SHARE_IMAGE
  return image
}

/** Search engines read a canonical without a trailing slash, except the root. */
function canonicalUrl(path: string): string {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path
  return absoluteUrl(clean)
}

function headTags({
  title,
  description,
  path = '/',
  image = DEFAULT_SHARE_IMAGE,
  imageAlt,
  type = 'website',
  noindex = false,
  published,
  modified,
}: SeoProps): HeadTag[] {
  const url = canonicalUrl(path)
  const share = shareImage(image)
  const imageUrl = share.startsWith('http') ? share : absoluteUrl(share)
  const alt = imageAlt ?? title
  const tags: HeadTag[] = [
    { kind: 'meta', attr: 'name', key: 'description', content: description },
    {
      kind: 'meta',
      attr: 'name',
      key: 'robots',
      content: noindex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    { kind: 'meta', attr: 'name', key: 'geo.region', content: 'PK-SD' },
    { kind: 'meta', attr: 'name', key: 'geo.placename', content: 'Karachi' },
    {
      kind: 'meta',
      attr: 'name',
      key: 'geo.position',
      content: `${SITE.geo.latitude};${SITE.geo.longitude}`,
    },
    {
      kind: 'meta',
      attr: 'name',
      key: 'ICBM',
      content: `${SITE.geo.latitude}, ${SITE.geo.longitude}`,
    },
    { kind: 'meta', attr: 'name', key: 'author', content: SITE.name },
    { kind: 'meta', attr: 'property', key: 'og:title', content: title },
    { kind: 'meta', attr: 'property', key: 'og:description', content: description },
    {
      kind: 'meta',
      attr: 'property',
      key: 'og:type',
      // Open Graph has no "product" type that every app reads; product pages share as website.
      content: type === 'article' ? 'article' : 'website',
    },
    { kind: 'meta', attr: 'property', key: 'og:url', content: url },
    { kind: 'meta', attr: 'property', key: 'og:image', content: imageUrl },
    { kind: 'meta', attr: 'property', key: 'og:image:alt', content: alt },
    { kind: 'meta', attr: 'property', key: 'og:locale', content: 'en_PK' },
    { kind: 'meta', attr: 'property', key: 'og:site_name', content: SITE.name },
    { kind: 'meta', attr: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { kind: 'meta', attr: 'name', key: 'twitter:title', content: title },
    { kind: 'meta', attr: 'name', key: 'twitter:description', content: description },
    { kind: 'meta', attr: 'name', key: 'twitter:image', content: imageUrl },
    { kind: 'meta', attr: 'name', key: 'twitter:image:alt', content: alt },
  ]
  if (type === 'article' && published) {
    tags.push({ kind: 'meta', attr: 'property', key: 'article:published_time', content: published })
  }
  if (type === 'article' && modified) {
    tags.push({ kind: 'meta', attr: 'property', key: 'article:modified_time', content: modified })
  }
  if (!noindex) tags.push({ kind: 'link', rel: 'canonical', href: url })
  return tags
}

/** Article-only tags that a later page must not inherit. */
const PAGE_SCOPED_META = ['article:published_time', 'article:modified_time']

export function applySeo(props: SeoProps): void {
  document.title = props.title
  const tags = headTags(props)
  const present = new Set(tags.map((t) => (t.kind === 'meta' ? t.key : `link:${t.rel}`)))

  PAGE_SCOPED_META.forEach((key) => {
    if (!present.has(key)) document.head.querySelector(`meta[property="${key}"]`)?.remove()
  })
  if (!present.has('link:canonical')) {
    document.head.querySelector('link[rel="canonical"]')?.remove()
  }

  tags.forEach((tag) => {
    if (tag.kind === 'meta') upsertMeta(tag.attr, tag.key, tag.content)
    else upsertLink(tag.rel, tag.href)
  })
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** JSON inside a script tag must not close the tag early. */
function safeJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** The same head the browser builds, as HTML, for prerendered pages. */
export function renderHeadHtml(props: SeoProps, jsonLd: JsonLdItem[]): string {
  const lines = [`<title>${escapeAttr(props.title)}</title>`]
  headTags(props).forEach((tag) => {
    lines.push(
      tag.kind === 'meta'
        ? `<meta ${tag.attr}="${tag.key}" content="${escapeAttr(tag.content)}" />`
        : `<link rel="${tag.rel}" href="${escapeAttr(tag.href)}" />`,
    )
  })
  jsonLd.forEach(({ id, data }) => {
    lines.push(`<script id="${id}" type="application/ld+json">${safeJson(data)}</script>`)
  })
  return lines.join('\n    ')
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

export function setJsonLd(id: string, data: unknown): void {
  let el = document.getElementById(id) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export function clearJsonLd(id: string): void {
  document.getElementById(id)?.remove()
}

export const BUSINESS_ID = `${SITE.siteUrl}/#business`
export const WEBSITE_ID = `${SITE.siteUrl}/#website`

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function e164(phone: string): string {
  return phone.replace(/[^\d+]/g, '')
}

export function localBusinessJsonLd() {
  const mapQuery = encodeURIComponent(`${SITE.name}, ${SITE.address.full}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'ElectronicsStore',
    '@id': BUSINESS_ID,
    name: SITE.name,
    alternateName: ['B RUQ', 'BRUQ', 'B-RUQ Karachi'],
    slogan: SITE.tagline,
    description: SITE.description,
    url: SITE.siteUrl,
    image: [
      absoluteUrl(DEFAULT_SHARE_IMAGE),
      absoluteUrl('/images/products/ev-bikes-showroom.jpg'),
    ],
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE.logoPath),
    },
    telephone: `+${SITE.whatsappNumber}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: WEEKDAYS,
      opens: '11:00',
      closes: '21:00',
    },
    currenciesAccepted: 'PKR',
    areaServed: [
      { '@type': 'City', name: 'Karachi' },
      { '@type': 'City', name: 'Lahore' },
      { '@type': 'City', name: 'Islamabad' },
      { '@type': 'City', name: 'Rawalpindi' },
      { '@type': 'City', name: 'Faisalabad' },
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'City', name: 'Multan' },
      { '@type': 'City', name: 'Peshawar' },
      { '@type': 'City', name: 'Quetta' },
      { '@type': 'Country', name: 'Pakistan' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+${SITE.whatsappNumber}`,
        contactType: 'sales',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
        contactOption: 'WhatsApp',
      },
      ...SITE.phones.map((phone) => ({
        '@type': 'ContactPoint',
        telephone: e164(phone),
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
      })),
    ],
    ...(SITE.sameAs.length ? { sameAs: [...SITE.sameAs] } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'B-RUQ products',
      itemListElement: categories.map((category) => ({
        '@type': 'OfferCatalog',
        name: category.name,
        url: absoluteUrl(`/products/${category.slug}`),
      })),
    },
    knowsAbout: [
      'Battery management systems',
      'Daly BMS',
      'JBD BMS',
      'JK BMS',
      'LiFePO4 lithium batteries',
      'EV bike lithium batteries',
      'Solar panels',
      'Solar inverters',
      'Solar system setups',
      'Load-shedding backup power',
    ],
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.siteUrl,
    name: SITE.name,
    alternateName: ['B RUQ', 'BRUQ'],
    description: SITE.description,
    inLanguage: 'en-PK',
    publisher: { '@id': BUSINESS_ID },
  }
}

export function webPageJsonLd(page: {
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage'
  name: string
  description: string
  path: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': page.type ?? 'WebPage',
    '@id': `${canonicalUrl(page.path)}#webpage`,
    url: canonicalUrl(page.path),
    name: page.name,
    description: page.description,
    inLanguage: 'en-PK',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    ...(page.image ? { primaryImageOfPage: absoluteUrl(page.image) } : {}),
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }
}

export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: canonicalUrl(item.path),
    })),
  }
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }
}

/**
 * No price is published, so there is no Offer. The Product still names the item,
 * brand, SKU, and specs for search engines, and points to the shop that sells it.
 */
export function productJsonLd(product: {
  name: string
  description: string
  sku: string
  image: string
  brand: string
  category: string
  path: string
  specs?: Record<string, string>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${canonicalUrl(product.path)}#product`,
    name: product.name,
    description: product.description,
    sku: product.sku,
    mpn: product.sku,
    image: [absoluteUrl(product.image)],
    brand: { '@type': 'Brand', name: product.brand },
    category: product.category,
    url: canonicalUrl(product.path),
    ...(product.specs
      ? {
          additionalProperty: Object.entries(product.specs).map(([name, value]) => ({
            '@type': 'PropertyValue',
            name,
            value,
          })),
        }
      : {}),
    isRelatedTo: { '@id': BUSINESS_ID },
  }
}

export function articleJsonLd(article: {
  title: string
  description: string
  path: string
  image: string
  datePublished: string
  dateModified: string
  author: string
  section?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl(article.path)}#article`,
    headline: article.title,
    description: article.description,
    image: [absoluteUrl(article.image)],
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: 'en-PK',
    ...(article.section ? { articleSection: article.section } : {}),
    author: {
      '@type': 'Organization',
      name: article.author,
      url: absoluteUrl('/about'),
    },
    publisher: {
      '@type': 'Organization',
      '@id': BUSINESS_ID,
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(SITE.logoPath),
      },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl(article.path) },
    isPartOf: { '@id': WEBSITE_ID },
  }
}
