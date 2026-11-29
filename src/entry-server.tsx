import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { SeoSinkContext, type SeoHead } from './lib/seoSink'
import { renderHeadHtml } from './lib/seo'
import { categories, brands, variants } from './data/catalog'
import { blogPosts } from './data/blog'
import { SITE } from './data/site'

/** The live origin, so the sitemap matches the canonicals. */
export const siteUrl = SITE.siteUrl

export interface RenderedPage {
  html: string
  head: string
  noindex: boolean
}

/** Render one route to HTML plus the head tags its Seo component asked for. */
export function render(url: string): RenderedPage {
  let head: SeoHead | undefined
  const html = renderToString(
    <StrictMode>
      <SeoSinkContext.Provider value={(h) => (head = h)}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </SeoSinkContext.Provider>
    </StrictMode>,
  )
  const page = head as SeoHead | undefined
  if (!page) throw new Error(`No <Seo> rendered for ${url}`)
  return {
    html,
    head: renderHeadHtml(page.seo, page.jsonLd),
    noindex: Boolean(page.seo.noindex),
  }
}

export interface RouteEntry {
  path: string
  lastmod?: string
  priority: number
  changefreq: 'daily' | 'weekly' | 'monthly'
}

/** Every public URL, built from the same data the pages read. */
export function routes(): RouteEntry[] {
  const newestPost = blogPosts.map((p) => p.dateModified).sort().at(-1)
  const list: RouteEntry[] = [
    { path: '/', priority: 1.0, changefreq: 'weekly', lastmod: newestPost },
    { path: '/products', priority: 0.9, changefreq: 'weekly' },
    { path: '/load-calculator', priority: 0.8, changefreq: 'monthly' },
    { path: '/blog', priority: 0.7, changefreq: 'weekly', lastmod: newestPost },
    { path: '/about', priority: 0.5, changefreq: 'monthly' },
    { path: '/contact', priority: 0.6, changefreq: 'monthly' },
  ]
  for (const category of categories) {
    list.push({ path: `/products/${category.slug}`, priority: 0.9, changefreq: 'weekly' })
    for (const brand of brands.filter((b) => b.categoryId === category.id)) {
      list.push({
        path: `/products/${category.slug}/${brand.slug}`,
        priority: 0.8,
        changefreq: 'weekly',
      })
      for (const variant of variants.filter((v) => v.brandId === brand.id)) {
        list.push({
          path: `/products/${category.slug}/${brand.slug}/${variant.slug}`,
          priority: 0.7,
          changefreq: 'weekly',
        })
      }
    }
  }
  for (const post of blogPosts) {
    list.push({
      path: `/blog/${post.slug}`,
      priority: 0.7,
      changefreq: 'monthly',
      lastmod: post.dateModified,
    })
  }
  return list
}
