import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  getBrand,
  getCategory,
  getVariant,
  getVariantsByBrand,
} from '../data/catalog'
import { blogPosts } from '../data/blog'
import {
  breadcrumbJsonLd,
  productJsonLd,
} from '../lib/seo'
import { productQuoteMessage } from '../lib/whatsapp'
import { NotFound } from './NotFound'

export function ProductDetail() {
  const { categorySlug, brandSlug, variantSlug } = useParams()
  const category = categorySlug ? getCategory(categorySlug) : undefined
  const brand =
    categorySlug && brandSlug
      ? getBrand(categorySlug, brandSlug)
      : undefined
  const variant =
    categorySlug && brandSlug && variantSlug
      ? getVariant(categorySlug, brandSlug, variantSlug)
      : undefined

  if (!category || !brand || !variant) return <NotFound />

  const path = `/products/${category.slug}/${brand.slug}/${variant.slug}`
  const isBms = category.id === 'bms'
  const bmsName = /bms/i.test(brand.name) ? brand.name : `${brand.name} BMS`
  const kind =
    category.id === 'lithium-batteries'
      ? 'Lithium Battery'
      : category.id === 'solar-panels'
        ? 'Solar Panel'
        : ''
  const named = [variant.name, kind].filter(Boolean).join(' ')
  // Own-brand names already start with B-RUQ; do not repeat it at the end.
  const title = /^B-RUQ\b/.test(named)
    ? `${named} in Karachi, Pakistan`
    : `${named} Karachi, Pakistan | B-RUQ`
  const description = isBms
    ? `${variant.shortDescription} ${bmsName} battery management system from B-RUQ Karachi. Price on WhatsApp, delivery across Pakistan.`
    : `${variant.shortDescription} ${brand.name} from B-RUQ, Saddar, Karachi. Ask the price on WhatsApp — delivery across Pakistan.`
  const imageAlt = `${variant.name} — ${category.name.toLowerCase()} at B-RUQ Karachi`
  const siblings = getVariantsByBrand(brand.id).filter((v) => v.id !== variant.id)

  const guides =
    category.id === 'bms'
      ? blogPosts.filter((p) => p.category === 'BMS')
      : blogPosts.slice(0, 2)

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={path}
        image={variant.image}
        imageAlt={imageAlt}
        type="product"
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
              { name: variant.name, path },
            ]),
          },
          {
            id: 'ld-product',
            data: productJsonLd({
              name: variant.name,
              description: variant.description,
              sku: variant.sku,
              image: variant.image,
              brand: brand.name,
              category: category.name,
              path,
              specs: variant.specs,
            }),
          },
        ]}
      />

      <div className="detail-layout">
        <div className="detail-layout__media">
          <img
            src={variant.image}
            alt={imageAlt}
            width={1200}
            height={900}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="detail-layout__body">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: category.name, path: `/products/${category.slug}` },
              {
                name: brand.name,
                path: `/products/${category.slug}/${brand.slug}`,
              },
              { name: variant.name },
            ]}
          />
          <p className="eyebrow">
            {category.name} · {brand.name}
          </p>
          <h1>{variant.name}</h1>
          <p className="lede">{variant.shortDescription}</p>
          <p>{variant.description}</p>
          <p className="sku">SKU: {variant.sku}</p>
          <WhatsAppButton
            message={productQuoteMessage({
              product: variant.name,
              path,
            })}
            label="Request quote"
          />
        </div>
      </div>

      <section className="section" aria-labelledby="specs-heading">
        <h2 id="specs-heading">{variant.name} specifications</h2>
        <dl className="spec-grid">
          {Object.entries(variant.specs).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {siblings.length > 0 ? (
        <section className="section" aria-labelledby="more-heading">
          <h2 id="more-heading">More {isBms ? bmsName : brand.name} options</h2>
          <ul className="link-list">
            {siblings.map((v) => (
              <li key={v.id}>
                <Link to={`/products/${category.slug}/${brand.slug}/${v.slug}`}>{v.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {guides.length > 0 ? (
        <section className="section" aria-labelledby="learn-heading">
          <h2 id="learn-heading">Learn more</h2>
          <ul className="link-list">
            {guides.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
