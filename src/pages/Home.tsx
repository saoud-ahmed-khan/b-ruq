import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { categories, getFeaturedVariants, getBrandById } from '../data/catalog'
import { blogPosts } from '../data/blog'
import { buyerAnswers, homeFaqs } from '../data/faq'
import {
  faqJsonLd,
  itemListJsonLd,
  localBusinessJsonLd,
  webPageJsonLd,
  websiteJsonLd,
} from '../lib/seo'
import { revealProps } from '../lib/reveal'
import { generalQuoteMessage, productQuoteMessage } from '../lib/whatsapp'

const HOME_TITLE = 'Lithium Batteries, Daly BMS & Solar Panels Karachi | B-RUQ Pakistan'
const HOME_DESCRIPTION =
  'LiFePO4 lithium batteries, Daly, JBD & JK BMS, solar panels and full solar setups in Karachi. Showroom in Saddar. WhatsApp a quote, delivery across Pakistan.'

const tileNotes: Record<string, string> = {
  'lithium-batteries': '12V, 24V, and 48V LiFePO4 packs.',
  bms: 'Daly, JBD, and JK boards.',
  'solar-panels': 'Longi, JA, and Jinko modules.',
  'solar-systems': 'Home and shop kits, quoted to size.',
}

export function Home() {
  const featured = getFeaturedVariants(4)
  const bmsPosts = blogPosts.filter((p) => p.category === 'BMS').slice(0, 1)
  const sizing = blogPosts.find((p) => p.slug === 'how-to-size-solar-system-from-appliance-loads')
  const otherPosts = sizing ? [sizing] : blogPosts.filter((p) => p.category !== 'BMS').slice(0, 1)
  const faqs = homeFaqs

  useEffect(() => {
    document.documentElement.classList.add('is-home')
    return () => document.documentElement.classList.remove('is-home')
  }, [])

  return (
    <>
      <Seo
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        path="/"
        image="/images/hero-ev-solar.webp"
        imageAlt="B-RUQ lithium batteries, BMS and solar panels in Karachi"
        jsonLd={[
          { id: 'ld-local', data: localBusinessJsonLd() },
          { id: 'ld-website', data: websiteJsonLd() },
          {
            id: 'ld-webpage',
            data: webPageJsonLd({
              name: HOME_TITLE,
              description: HOME_DESCRIPTION,
              path: '/',
              image: '/images/hero-ev-solar.webp',
            }),
          },
          {
            id: 'ld-list',
            data: itemListJsonLd(
              'B-RUQ product lines',
              categories.map((category) => ({
                name: category.name,
                path: `/products/${category.slug}`,
              })),
            ),
          },
          {
            id: 'ld-faq',
            data: faqJsonLd([
              ...buyerAnswers.map(({ question, answer }) => ({ question, answer })),
              ...faqs,
            ]),
          },
        ]}
      />

      <section className="hero home-slide" aria-labelledby="hero-heading">
        <div className="hero__media">
          <img
            src="/images/hero-ev-solar.webp"
            srcSet="/images/hero-ev-solar-800.webp 800w, /images/hero-ev-solar.webp 1600w"
            sizes="100vw"
            alt="Electric scooters, an electric car, rooftop solar panels and a lithium battery cabinet"
            className="hero__bg"
            width={1717}
            height={916}
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero__veil" aria-hidden="true" />
        </div>
        <div className="hero__content">
          <img
            src="/images/b-ruq-logo-hero.webp"
            alt="B-RUQ lithium batteries logo"
            className="hero__logo"
            width={280}
            height={184}
          />
          <h1 id="hero-heading" className="hero__title">
            Lithium batteries, BMS &amp; solar panels in Karachi
          </h1>
          <p className="hero__lede">
            LiFePO4 packs, Daly, JBD and JK BMS boards, solar panels, and full
            solar setups. Showroom in Saddar, Karachi. Quotes and delivery
            across Pakistan.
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
          <header className="section-head" {...revealProps()}>
            <div>
              <p className="eyebrow">Product lines</p>
              <h2 id="cat-heading">Shop lithium, BMS &amp; solar</h2>
              <p className="section-head__note">
                Batteries, BMS boards, panels, and complete solar kits.
              </p>
            </div>
          </header>
          <div className="category-grid">
            {categories.map((c, index) => (
              <Link
                key={c.id}
                to={`/products/${c.slug}`}
                className={
                  c.id === 'solar-panels' || c.id === 'solar-systems'
                    ? 'category-tile category-tile--scene'
                    : 'category-tile'
                }
                {...revealProps(index)}
              >
                <img
                  src={c.id === 'bms' ? '/images/bms-home-800.webp' : c.image}
                  alt={
                    c.id === 'bms'
                      ? 'Green BMS board with a silver cover on a white stand'
                      : c.id === 'lithium-batteries'
                        ? 'Black B-RUQ lithium battery with gold eagle logo and red positive terminal'
                        : `${c.name} from B-RUQ in Karachi`
                  }
                  width={c.id === 'bms' ? 1672 : 1200}
                  height={c.id === 'bms' ? 941 : 800}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>{c.name}</h3>
                  <p>{tileNotes[c.id]}</p>
                  <span className="text-link">Explore {c.shortName}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="section__more" {...revealProps(4)}>
            Sizing a full setup?
          </p>
          <Link to="/load-calculator" className="header-wa">
            Load calculator
          </Link>
        </div>
      </section>

      <section className="home-band home-band--photo" aria-labelledby="bms-discover">
        <img
          className="home-band__bg"
          src="/images/bms-board-banner.webp"
          srcSet="/images/bms-board-banner-800.webp 800w, /images/bms-board-banner.webp 1600w"
          sizes="100vw"
          alt=""
          width={2048}
          height={768}
          loading="lazy"
          decoding="async"
        />
        <div className="home-band__veil" aria-hidden="true" />
        <div className="home-band__inner">
          <header className="section-head" {...revealProps()}>
            <div>
              <p className="eyebrow">BMS</p>
              <h2 id="bms-discover">Pick the right BMS board</h2>
              <p className="section-head__note">
                Daly YH, YK, and YM, plus JBD and JK.
              </p>
            </div>
          </header>
          <div className="discover-bms__panel" {...revealProps(1)}>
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
          <header className="section-head" {...revealProps()}>
            <div>
              <p className="eyebrow">Featured</p>
              <h2 id="featured-heading">Popular lithium battery packs</h2>
              <p className="section-head__note">
                A few lithium lines we quote most often.
              </p>
            </div>
          </header>
        <div className="product-grid">
          {featured.map((v, index) => {
            const brand = getBrandById(v.brandId)
            const cat = categories.find((c) => c.id === v.categoryId)
            if (!brand || !cat) return null
            const path = `/products/${cat.slug}/${brand.slug}/${v.slug}`
            return (
              <article key={v.id} className="product-card" {...revealProps(index)}>
                <Link to={path} className="product-card__media">
                  <img
                    src={v.image}
                    alt={`${v.name} — ${brand.name} ${cat.shortName.toLowerCase()} in Karachi`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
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
        </div>
      </section>

      <section className="home-band home-band--photo" aria-labelledby="guides-heading">
        <img
          className="home-band__bg"
          src="/images/guides-night-home.webp"
          srcSet="/images/guides-night-home-800.webp 800w, /images/guides-night-home.webp 1600w"
          sizes="100vw"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
        />
        <div className="home-band__veil" aria-hidden="true" />
        <div className="home-band__inner">
          <header className="section-head" {...revealProps()}>
            <div>
              <p className="eyebrow">Guides</p>
              <h2 id="guides-heading">BMS, lithium &amp; solar buying guides</h2>
            </div>
          </header>
          <div className="guide-grid">
          {[...bmsPosts, ...otherPosts].map((p, index) => (
            <article key={p.slug} className="guide-card" {...revealProps(index)}>
              <Link to={`/blog/${p.slug}`}>
                <p className="guide-card__cat">{p.category}</p>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </Link>
            </article>
          ))}
        </div>
          <p className="section__more" {...revealProps(2)}>
            <Link to="/blog" className="text-link">
              View all guides
            </Link>
          </p>
        </div>
      </section>

      <section className="home-band home-band--cta" aria-labelledby="cta-heading">
        <div className="home-band__inner">
          <header className="section-head section-head--center" {...revealProps()}>
            <div>
              <p className="eyebrow">Quote</p>
              <h2 id="cta-heading">Request a quote</h2>
              <p className="section-head__note">
                WhatsApp for stock and pricing. Delivery across Pakistan.
              </p>
            </div>
          </header>
          <div {...revealProps(1)}>
            <WhatsAppButton message={generalQuoteMessage()} label="Request quote" />
          </div>
        </div>
      </section>

      <section className="home-band" aria-labelledby="answers-heading">
        <div className="home-band__inner">
          <header className="section-head" {...revealProps()}>
            <div>
              <p className="eyebrow">Answers</p>
              <h2 id="answers-heading">Questions buyers in Pakistan ask</h2>
            </div>
          </header>
          <div className="answer-list">
            {buyerAnswers.map((item, index) => (
              <article key={item.question} {...revealProps(index)}>
                {item.image ? (
                  <img
                    className="answer-list__photo"
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
                <Link to={item.href} className="text-link">
                  {item.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-band" aria-labelledby="faq-heading">
        <div className="home-band__inner">
          <header className="section-head" {...revealProps()}>
            <div>
              <p className="eyebrow">Questions</p>
              <h2 id="faq-heading">From the shop floor</h2>
              <p className="section-head__note">
                The short version. Message us for a pack sized to your load.
              </p>
            </div>
          </header>
          <FaqBlock faqs={faqs} embedded reveal />
        </div>
      </section>
    </>
  )
}
