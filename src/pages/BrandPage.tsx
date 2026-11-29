import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  getBrand,
  getCategory,
  getVariantsByBrand,
} from '../data/catalog'
import { breadcrumbJsonLd, itemListJsonLd, webPageJsonLd } from '../lib/seo'
import { productQuoteMessage } from '../lib/whatsapp'
import { NotFound } from './NotFound'

export function BrandPage() {
  const { categorySlug, brandSlug } = useParams()
  const category = categorySlug ? getCategory(categorySlug) : undefined
  const brand =
    categorySlug && brandSlug
      ? getBrand(categorySlug, brandSlug)
      : undefined
  if (!category || !brand) return <NotFound />

  const variants = getVariantsByBrand(brand.id)
  const isBms = category.id === 'bms'
  const bmsName = /bms/i.test(brand.name) ? brand.name : `${brand.name} BMS`
  const lineName =
    category.id === 'lithium-batteries'
      ? 'Lithium Batteries'
      : category.id === 'solar-panels'
        ? /solar$/i.test(brand.name)
          ? 'Panels'
          : 'Solar Panels'
        : ''
  const heading = isBms
    ? bmsName
    : category.id === 'solar-systems'
      ? 'B-RUQ Solar System Setups'
      : `${brand.name} ${lineName}`.trim()
  const title = isBms
    ? `${bmsName} Karachi | Battery Management System Pakistan | B-RUQ`
    : `${heading} Karachi, Pakistan | B-RUQ`
  const lead = isBms ? `${bmsName} boards at B-RUQ, Karachi.` : `${heading} at B-RUQ, Karachi.`
  const close = 'Price on WhatsApp, delivery across Pakistan.'
  // Search results cut descriptions near 160 characters; drop the closing line before that happens.
  const full = `${lead} ${brand.summary} ${close}`
  const description = full.length <= 160 ? full : `${lead} ${brand.summary}`
  const path = `/products/${category.slug}/${brand.slug}`

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={path}
        image={brand.image}
        imageAlt={`${heading} at B-RUQ Karachi`}
        jsonLd={[
          {
            id: 'ld-webpage',
            data: webPageJsonLd({
              type: 'CollectionPage',
              name: title,
              description,
              path,
              image: brand.image,
            }),
          },
          {
            id: 'ld-list',
            data: itemListJsonLd(
              `${heading} range`,
              variants.map((v) => ({ name: v.name, path: `${path}/${v.slug}` })),
            ),
          },
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: category.name, path: `/products/${category.slug}` },
              {
                name: brand.name,
                path: `/products/${category.slug}/${brand.slug}`,
              },
            ]),
          },
        ]}
      />
      <div className="page-hero">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            { name: category.name, path: `/products/${category.slug}` },
            { name: brand.name },
          ]}
        />
        <h1>
          {heading}{' '}
          <span className="muted">in Karachi</span>
        </h1>
        <p>{brand.summary}</p>
      </div>

      <section className="section" aria-labelledby="variants-heading">
        <h2 id="variants-heading">{heading} models</h2>
        <div className="product-grid">
          {variants.map((v) => {
            const path = `/products/${category.slug}/${brand.slug}/${v.slug}`
            return (
              <article key={v.id} className="product-card">
                <Link to={path} className="product-card__media">
                  <img
                    src={v.image}
                    alt={`${v.name} — ${category.name.toLowerCase()}`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
                <div className="product-card__body">
                  <h3>
                    <Link to={path}>{v.name}</Link>
                  </h3>
                  <p>{v.shortDescription}</p>
                  <WhatsAppButton
                    message={productQuoteMessage({
                      product: v.name,
                      path,
                    })}
                    label="Request quote"
                    variant="ghost"
                  />
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
