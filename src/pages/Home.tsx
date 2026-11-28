import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { categories, getFeaturedVariants, getBrandById } from '../data/catalog'
import { blogPosts } from '../data/blog'
import { homeFaqs } from '../data/faq'
import { SITE } from '../data/site'
import {
  breadcrumbJsonLd,
  faqJsonLd,
  localBusinessJsonLd,
} from '../lib/seo'
import { generalQuoteMessage, productQuoteMessage } from '../lib/whatsapp'

const tileNotes: Record<string, string> = {
  'lithium-batteries': '12V, 24V, and 48V LiFePO4 packs.',
  bms: 'Daly, JBD, and JK boards.',
  'solar-panels': 'Longi, JA, and Jinko modules.',
  'solar-systems': 'Home and shop kits, quoted to size.',
}

export function Home() {
  const featured = getFeaturedVariants(4)
  const bmsPosts = blogPosts.filter((p) => p.category === 'BMS').slice(0, 1)
  const otherPosts = blogPosts.filter((p) => p.category !== 'BMS').slice(0, 1)
  const faqs = homeFaqs.slice(0, 4)

  useEffect(() => {
    document.documentElement.classList.add('is-home')
    return () => document.documentElement.classList.remove('is-home')
  }, [])

  return (
    <>
      <Seo
        title="B-RUQ Karachi | Lithium Batteries, Daly BMS, Solar Panels & Full Setups"
        description={SITE.description}
        path="/"
        image="/images/products/ev-bikes-showroom.jpg"
        jsonLd={[
          { id: 'ld-local', data: localBusinessJsonLd() },
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([{ name: 'Home', path: '/' }]),
          },
          { id: 'ld-faq', data: faqJsonLd(faqs) },
        ]}
      />

      <section className="hero home-slide" aria-labelledby="hero-heading">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/images/products/ev-bikes-showroom.jpg"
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
          <p className="hero__kicker">Saddar showroom · EV &amp; lithium</p>
          <h1 id="hero-heading" className="hero__title">
            Power for Pakistan — batteries, BMS, panels &amp; full solar setups
          </h1>
          <p className="hero__lede">
            Lithium batteries, BMS, solar panels, and full kits. Showroom in
            Saddar. Quotes and delivery across Pakistan.
          </p>
          <div className="hero__ctas">
            <Link to="/products" className="btn btn--gold">
              Browse products
            </Link>
            <WhatsAppButton message={generalQuoteMessage()} />
          </div>
        </div>
      </section>

      <section className="home-band" aria-labelledby="cat-heading">
        <div className="home-band__inner">
          <header className="section-head">
            <span className="section-head__index" aria-hidden="true">01</span>
            <div>
              <p className="eyebrow">Product lines</p>
              <h2 id="cat-heading">Shop the range</h2>
              <p className="section-head__note">
                Batteries, BMS boards, panels, and complete solar kits.
              </p>
            </div>
          </header>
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
                  <p>{tileNotes[c.id]}</p>
                  <span className="text-link">Explore {c.shortName}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-band" aria-labelledby="bms-discover">
        <div className="home-band__inner">
          <header className="section-head">
            <span className="section-head__index" aria-hidden="true">02</span>
            <div>
              <p className="eyebrow">BMS</p>
              <h2 id="bms-discover">Pick the right board</h2>
              <p className="section-head__note">
                Daly YH, YK, and YM, plus JBD and JK.
              </p>
            </div>
          </header>
          <div className="discover-bms__panel">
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
        </div>
      </section>

      <section className="home-band" aria-labelledby="featured-heading">
        <div className="home-band__inner">
          <header className="section-head">
            <span className="section-head__index" aria-hidden="true">03</span>
            <div>
              <p className="eyebrow">Featured</p>
              <h2 id="featured-heading">Packs people ask for</h2>
              <p className="section-head__note">
                A few lithium lines we quote most often.
              </p>
            </div>
          </header>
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
                    label="Request quote"
                    variant="ghost"
                  />
                </div>
              </article>
            )
          })}
          </div>
        </div>
      </section>

      <section className="home-band" aria-labelledby="guides-heading">
        <div className="home-band__inner">
          <header className="section-head">
            <span className="section-head__index" aria-hidden="true">04</span>
            <div>
              <p className="eyebrow">Guides</p>
              <h2 id="guides-heading">Read before you buy</h2>
              <p className="section-head__note">
                Short answers from questions we hear in the shop.
              </p>
            </div>
          </header>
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
        </div>
      </section>

      <section className="home-band home-band--cta" aria-labelledby="cta-heading">
        <div className="home-band__inner">
          <header className="section-head section-head--center">
            <span className="section-head__index" aria-hidden="true">05</span>
            <div>
              <p className="eyebrow">Showroom</p>
              <h2 id="cta-heading">Visit or request a quote</h2>
              <p className="section-head__note">
                {SITE.address.full}. Open {SITE.hours}. Delivery across Pakistan.
              </p>
            </div>
          </header>
          <WhatsAppButton message={generalQuoteMessage()} label="Request quote" />
        </div>
      </section>

      <section className="home-band" aria-labelledby="faq-heading">
        <div className="home-band__inner">
          <header className="section-head">
            <span className="section-head__index" aria-hidden="true">06</span>
            <div>
              <p className="eyebrow">Questions</p>
              <h2 id="faq-heading">From the shop floor</h2>
              <p className="section-head__note">
                The short version. Message us for a pack sized to your load.
              </p>
            </div>
          </header>
          <FaqBlock faqs={faqs} embedded />
        </div>
      </section>
    </>
  )
}
