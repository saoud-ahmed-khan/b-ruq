import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  getBrand,
  getCategory,
  getVariant,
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
  const title = isBms
    ? `${variant.name} Karachi | Daly BMS Pakistan | B-RUQ`
    : `${variant.name} | ${brand.name} | B-RUQ Karachi`
  const description = `${variant.shortDescription} Showroom in Saddar, Karachi. WhatsApp for a quote and delivery across Pakistan — no online prices.`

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
            }),
          },
        ]}
      />

      <div className="detail-layout">
        <div className="detail-layout__media">
          <img src={variant.image} alt={variant.name} />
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
          {variant.placeholder ? (
            <p className="badge">Catalog placeholder — confirm stock on WhatsApp</p>
          ) : null}
          {variant.source === 'invoice' ? (
            <p className="badge badge--gold">Supplier-confirmed SKU</p>
          ) : null}
          <p className="sku">SKU: {variant.sku}</p>
          <WhatsAppButton
            message={productQuoteMessage({
              category: category.name,
              brand: brand.name,
              product: variant.name,
              sku: variant.sku,
            })}
            label="WhatsApp quote for this product"
          />
        </div>
      </div>

      <section className="section" aria-labelledby="specs-heading">
        <h2 id="specs-heading">Specifications</h2>
        <dl className="spec-grid">
          {Object.entries(variant.specs).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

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
