import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  getCategory,
  getBrandsByCategory,
} from '../data/catalog'
import { bmsFaqs, lithiumFaqs, panelFaqs, systemFaqs } from '../data/faq'
import { blogPosts } from '../data/blog'
import {
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  webPageJsonLd,
} from '../lib/seo'
import { generalQuoteMessage } from '../lib/whatsapp'
import { NotFound } from './NotFound'

export function CategoryPage() {
  const { categorySlug } = useParams()
  const category = categorySlug ? getCategory(categorySlug) : undefined
  if (!category) return <NotFound />

  const brands = getBrandsByCategory(category.id)
  const relatedGuides =
    category.id === 'bms'
      ? blogPosts.filter((p) => p.category === 'BMS')
      : blogPosts
          .filter(
            (p) =>
              (category.id === 'lithium-batteries' && p.category === 'Lithium') ||
              (category.id === 'solar-panels' && p.category === 'Solar') ||
              (category.id === 'solar-systems' && p.category === 'Systems') ||
              p.category === 'BMS',
          )
          .slice(0, 3)

  const jsonLd: { id: string; data: unknown }[] = [
    {
      id: 'ld-webpage',
      data: webPageJsonLd({
        type: 'CollectionPage',
        name: category.seoTitle,
        description: category.seoDescription,
        path: `/products/${category.slug}`,
        image: category.id === 'bms' ? '/images/bms-category-hero.webp' : category.image,
      }),
    },
    {
      id: 'ld-breadcrumb',
      data: breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: category.name, path: `/products/${category.slug}` },
      ]),
    },
  ]
  const categoryFaqs =
    category.id === 'bms'
      ? bmsFaqs
      : category.id === 'lithium-batteries'
        ? lithiumFaqs
        : category.id === 'solar-systems'
          ? systemFaqs
          : category.id === 'solar-panels'
            ? panelFaqs
            : []
  if (categoryFaqs.length) {
    jsonLd.push({ id: 'ld-faq', data: faqJsonLd(categoryFaqs) })
  }
  jsonLd.push({
    id: 'ld-list',
    data: itemListJsonLd(
      `${category.name} brands`,
      brands.map((brand) => ({
        name: brand.name,
        path: `/products/${category.slug}/${brand.slug}`,
      })),
    ),
  })

  const heroImage =
    category.id === 'bms' ? '/images/bms-category-hero.webp' : category.image

  return (
    <>
      <Seo
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/products/${category.slug}`}
        image={heroImage}
        imageAlt={`${category.name} from B-RUQ, Karachi`}
        jsonLd={jsonLd}
      />
      <div className="page-hero page-hero--split">
        <div>
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: category.name },
            ]}
          />
          <h1>{category.h1}</h1>
          <p className="lede">{category.headline}</p>
          <p>{category.summary}</p>
          <WhatsAppButton
            message={generalQuoteMessage()}
            label="Request quote"
          />
        </div>
        <img
          src={heroImage}
          alt={
            category.id === 'bms'
              ? 'Silver BMS plate on a green circuit board beside a lithium battery pack'
              : category.id === 'lithium-batteries'
                ? 'Black B-RUQ lithium battery with gold eagle logo and red positive terminal'
                : `${category.name} available from B-RUQ Karachi`
          }
          width={category.id === 'bms' ? 1672 : 1200}
          height={category.id === 'bms' ? 941 : 800}
          className="page-hero__img"
          fetchPriority="high"
          decoding="async"
          {...(category.id === 'bms'
            ? {
                srcSet:
                  '/images/bms-category-hero-800.webp 800w, /images/bms-category-hero.webp 1600w',
                sizes: '(min-width: 960px) 50vw, 100vw',
              }
            : {})}
        />
      </div>

      <section className="section prose" aria-labelledby="about-heading">
        <h2 id="about-heading">
          {category.id === 'bms'
            ? 'What a battery management system does'
            : category.id === 'lithium-batteries'
              ? 'Why a LiFePO4 lithium battery?'
              : category.id === 'solar-panels'
                ? 'About solar panels'
                : 'What a full solar system includes'}
        </h2>
        {category.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </section>

      <section className="section" aria-labelledby="brands-heading">
        <h2 id="brands-heading">{category.shortName === 'BMS' ? 'BMS brands' : `${category.name} brands`}</h2>
        {category.id === 'lithium-batteries' ||
        category.id === 'bms' ||
        category.id === 'solar-panels' ||
        category.id === 'solar-systems' ? (
          <>
            <p className="section__intro">
              {category.id === 'lithium-batteries'
                ? 'Sizing the bank?'
                : category.id === 'bms'
                  ? 'Matching a board to the load?'
                  : category.id === 'solar-panels'
                    ? 'How many plates?'
                    : 'Choosing a system size?'}
            </p>
            <p>
              <Link to="/load-calculator" className="header-wa">
                Load calculator
              </Link>
            </p>
          </>
        ) : null}
        <div className="brand-grid">
          {brands.map((b) => (
            <Link
              key={b.id}
              to={`/products/${category.slug}/${b.slug}`}
              className="brand-card"
            >
              <img
                src={b.image}
                alt={`${b.name} ${category.shortName === 'BMS' ? 'BMS' : category.name.toLowerCase()} — B-RUQ Karachi`}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
              />
              <h3>{b.name}</h3>
              <p>{b.summary}</p>
              {b.origin ? <p className="muted">{b.origin}</p> : null}
            </Link>
          ))}
        </div>
      </section>

      {relatedGuides.length > 0 ? (
        <section className="section" aria-labelledby="related-guides">
          <h2 id="related-guides">Related guides</h2>
          <ul className="link-list">
            {relatedGuides.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {categoryFaqs.length ? (
        <div className="section">
          <FaqBlock
            title={
              category.id === 'bms'
                ? 'BMS questions'
                : category.id === 'lithium-batteries'
                  ? 'Lithium battery questions'
                  : category.id === 'solar-panels'
                    ? 'Solar panel questions'
                    : 'Solar system questions'
            }
            faqs={categoryFaqs}
            open
          />
        </div>
      ) : null}
    </>
  )
}
