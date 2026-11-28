import { SITE } from '../data/site'

export interface SeoProps {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article' | 'product'
  noindex?: boolean
}

export function absoluteUrl(path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${SITE.siteUrl}${p}`
}

export function applySeo({
  title,
  description,
  path = '/',
  image = SITE.logoPath,
  type = 'website',
  noindex = false,
}: SeoProps): void {
  const url = absoluteUrl(path)
  const imageUrl = image.startsWith('http') ? image : absoluteUrl(image)

  document.title = title

  upsertMeta('name', 'description', description)
  upsertMeta('name', 'robots', noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large')
  upsertMeta('name', 'keywords', SITE.keywords.join(', '))
  upsertMeta('name', 'geo.region', 'PK-SD')
  upsertMeta('name', 'geo.placename', 'Karachi')
  upsertMeta('name', 'author', SITE.name)

  upsertLink('canonical', url)

  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:type', type)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:image', imageUrl)
  upsertMeta('property', 'og:locale', 'en_PK')
  upsertMeta('property', 'og:site_name', SITE.name)

  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
  upsertMeta('name', 'twitter:image', imageUrl)
}

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string,
): void {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  )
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

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE.siteUrl}/#business`,
    name: SITE.name,
    alternateName: [SITE.legalName, SITE.tradingAs, 'B RUQ'],
    description: SITE.description,
    url: SITE.siteUrl,
    image: absoluteUrl(SITE.logoPath),
    logo: absoluteUrl(SITE.logoPath),
    telephone: `+${SITE.whatsappNumber.replace(/\D/g, '')}`,
    email: SITE.emailPlaceholder,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHours: 'Mo-Sa 10:00-19:00',
    priceRange: '$$',
    areaServed: [
      { '@type': 'City', name: 'Karachi' },
      { '@type': 'Country', name: 'Pakistan' },
    ],
    knowsAbout: [
      'Battery Management System',
      'Daly BMS',
      'LiFePO4 lithium batteries',
      'Solar panels',
      'Solar system installation',
    ],
    sameAs: [],
  }
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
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

export function productJsonLd(product: {
  name: string
  description: string
  sku: string
  image: string
  brand: string
  category: string
  path: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: absoluteUrl(product.image),
    brand: { '@type': 'Brand', name: product.brand },
    category: product.category,
    url: absoluteUrl(product.path),
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(product.path),
      availability: 'https://schema.org/InStock',
      priceCurrency: 'PKR',
      /** Price omitted on site — use ContactPoint via WhatsApp */
      description: 'Request quote via WhatsApp — prices not listed online',
      seller: { '@type': 'Organization', name: SITE.name },
    },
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
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: absoluteUrl(article.image),
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: { '@type': 'Organization', name: article.author },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(SITE.logoPath),
      },
    },
    mainEntityOfPage: absoluteUrl(article.path),
  }
}
