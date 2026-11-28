import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  getBrand,
  getCategory,
  getVariantsByBrand,
} from '../data/catalog'
import { breadcrumbJsonLd } from '../lib/seo'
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
  const title = isBms
    ? `${brand.name} BMS Karachi | Battery Management System Pakistan | B-RUQ`
    : `${brand.name} ${category.shortName} Karachi | B-RUQ Pakistan`
  const description = isBms
    ? `${brand.name} BMS boards from B-RUQ in Karachi. ${brand.summary} WhatsApp for stock and specs.`
    : `${brand.name} ${category.name.toLowerCase()} from B-RUQ Karachi. ${brand.summary}`

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={`/products/${category.slug}/${brand.slug}`}
        image={brand.image}
        jsonLd={[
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
          {brand.name}{' '}
          <span className="muted">· {category.shortName}</span>
        </h1>
        <p>{brand.summary}</p>
        {brand.placeholder ? (
          <p className="badge">Catalog placeholder — confirm stock on WhatsApp</p>
        ) : null}
        {isBms ? (
          <p className="seo-note">
            Looking for Daly YH / YK / YM sizing help? Read{' '}
            <Link to="/blog/daly-yh-yk-ym-bms-explained">
              Daly YH, YK, and YM explained
            </Link>{' '}
            or{' '}
            <Link to="/blog/how-to-choose-bms-lifepo4-pakistan">
              how to choose a BMS
            </Link>
            .
          </p>
        ) : null}
      </div>

      <section className="section" aria-labelledby="variants-heading">
        <h2 id="variants-heading">Variants</h2>
        <div className="product-grid">
          {variants.map((v) => {
            const path = `/products/${category.slug}/${brand.slug}/${v.slug}`
            return (
              <article key={v.id} className="product-card">
                <Link to={path} className="product-card__media">
                  <img src={v.image} alt={v.name} loading="lazy" />
                </Link>
                <div className="product-card__body">
                  <h3>
                    <Link to={path}>{v.name}</Link>
                  </h3>
                  <p>{v.shortDescription}</p>
                  <WhatsAppButton
                    message={productQuoteMessage({
                      category: category.name,
                      brand: brand.name,
                      product: v.name,
                      sku: v.sku,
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
