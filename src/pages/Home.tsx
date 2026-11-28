import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { categories, getFeaturedVariants, getBrandById } from '../data/catalog'
import { blogPosts } from '../data/blog'
import { homeFaqs, bmsFaqs } from '../data/faq'
import { SITE } from '../data/site'
import {
  breadcrumbJsonLd,
  faqJsonLd,
  localBusinessJsonLd,
} from '../lib/seo'
import { generalQuoteMessage, productQuoteMessage } from '../lib/whatsapp'

export function Home() {
  const featured = getFeaturedVariants(8)
  const bmsPosts = blogPosts.filter((p) => p.category === 'BMS')
  const otherPosts = blogPosts.filter((p) => p.category !== 'BMS').slice(0, 2)
  const faqs = [...homeFaqs, ...bmsFaqs]

  return (
    <>
      <Seo
        title="B-RUQ Karachi | Lithium Batteries, Daly BMS, Solar Panels & Full Setups"
        description={SITE.description}
        path="/"
        image="/images/products/solar-roof.jpg"
        jsonLd={[
          { id: 'ld-local', data: localBusinessJsonLd() },
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([{ name: 'Home', path: '/' }]),
          },
          { id: 'ld-faq', data: faqJsonLd(faqs) },
        ]}
      />

      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/images/products/solar-roof.jpg"
            alt=""
            className="hero__bg"
          />
          <div className="hero__veil" />
        </div>
        <div className="hero__content">
          <img
            src="/images/b-ruq-logo-hero.png"
            alt="B-RUQ"
            className="hero__logo"
            width={280}
            height={160}
          />
          <h1 id="hero-heading" className="hero__title">
            Power for Pakistan — batteries, BMS, panels &amp; full solar setups
          </h1>
          <p className="hero__lede">
            B-RUQ supplies LiFePO4 lithium, Daly &amp; Chinese BMS, solar modules,
            and complete kits. Visit the Saddar showroom or WhatsApp a quote.
            We quote and deliver across Pakistan. No online prices.
          </p>
          <div className="hero__ctas">
            <Link to="/products" className="btn btn--gold">
              Browse products
            </Link>
            <WhatsAppButton message={generalQuoteMessage()} />
          </div>
        </div>
      </section>

      <section className="section categories-section" aria-labelledby="cat-heading">
        <div className="section__intro">
          <p className="eyebrow">Four product lines</p>
          <h2 id="cat-heading">Everything for modern solar power</h2>
          <p>
            Lithium batteries, battery management systems, solar panels, and
            packaged solar setups — each sold as a first-class line from our
            Karachi storefront.
          </p>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/products/${c.slug}`}
              className="category-tile"
            >
              <img src={c.image} alt="" loading="lazy" />
              <div>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
                <span className="text-link">Explore {c.shortName}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section discover-bms" aria-labelledby="bms-discover">
        <div className="discover-bms__panel">
          <p className="eyebrow">Buyer guides · search focus</p>
          <h2 id="bms-discover">Need a Daly or Chinese BMS?</h2>
          <p>
            Pakistan has fewer clear BMS resources than battery or panel shops.
            Our guides walk through Daly YH / YK / YM sizing, series count, and
            JBD / JK alternatives — then link you back to live catalog SKUs.
          </p>
          <div className="pill-row" role="list">
            <Link to="/products/bms/daly" className="pill" role="listitem">
              Daly BMS
            </Link>
            <Link to="/blog/how-to-choose-bms-lifepo4-pakistan" className="pill" role="listitem">
              How to choose a BMS
            </Link>
            <Link to="/blog/daly-yh-yk-ym-bms-explained" className="pill" role="listitem">
              YH · YK · YM explained
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="section__intro">
          <p className="eyebrow">Featured</p>
          <h2 id="featured-heading">Popular across all lines</h2>
        </div>
        <div className="product-grid">
          {featured.map((v) => {
            const brand = getBrandById(v.brandId)
            const cat = categories.find((c) => c.id === v.categoryId)
            if (!brand || !cat) return null
            const path = `/products/${cat.slug}/${brand.slug}/${v.slug}`
            return (
              <article key={v.id} className="product-card">
                <Link to={path} className="product-card__media">
                  <img src={v.image} alt={v.name} loading="lazy" />
                </Link>
                <div className="product-card__body">
                  <p className="product-card__meta">
                    {cat.shortName} · {brand.name}
                  </p>
                  <h3>
                    <Link to={path}>{v.name}</Link>
                  </h3>
                  <p>{v.shortDescription}</p>
                  <WhatsAppButton
                    message={productQuoteMessage({
                      category: cat.name,
                      brand: brand.name,
                      product: v.name,
                      sku: v.sku,
                    })}
                    label="Quote this"
                    variant="ghost"
                  />
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="guides-heading">
        <div className="section__intro">
          <p className="eyebrow">Guides</p>
          <h2 id="guides-heading">Answers from real buyer questions</h2>
          <p>
            Written from public forum threads — with source links on every post.
            BMS topics lead for discovery; lithium, panels, and systems stay covered.
          </p>
        </div>
        <div className="guide-grid">
          {[...bmsPosts, ...otherPosts].map((p) => (
            <article key={p.slug} className="guide-card">
              <Link to={`/blog/${p.slug}`}>
                <img src={p.image} alt={p.imageAlt} loading="lazy" />
                <p className="guide-card__cat">{p.category}</p>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </Link>
            </article>
          ))}
        </div>
        <p className="section__more">
          <Link to="/blog" className="text-link">
            View all guides
          </Link>
        </p>
      </section>

      <section className="section cta-band" aria-labelledby="cta-heading">
        <h2 id="cta-heading">Visit the store or WhatsApp a quote</h2>
        <p>{SITE.address.full}</p>
        <p>Quotes and delivery cover all of Pakistan.</p>
        <WhatsAppButton message={generalQuoteMessage()} label="Chat on WhatsApp" />
      </section>

      <div className="section">
        <FaqBlock faqs={faqs} />
      </div>
    </>
  )
}
