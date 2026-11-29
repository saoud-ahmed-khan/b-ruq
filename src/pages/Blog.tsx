import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { blogPosts } from '../data/blog'
import { breadcrumbJsonLd, itemListJsonLd, webPageJsonLd } from '../lib/seo'

const TITLE = 'BMS, Lithium Battery & Solar Guides for Pakistan | B-RUQ'
const DESCRIPTION =
  'Buying guides for Pakistan: choosing a Daly, JBD or JK BMS, lithium vs tubular batteries, 24V vs 48V packs, and sizing solar for load-shedding.'

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `${d} ${months[m - 1]} ${y}`
}

export function Blog() {
  const ordered = [
    ...blogPosts.filter((p) => p.category === 'BMS'),
    ...blogPosts.filter((p) => p.category !== 'BMS'),
  ]

  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path="/blog"
        image="/images/guides-night-home.webp"
        jsonLd={[
          {
            id: 'ld-webpage',
            data: webPageJsonLd({
              type: 'CollectionPage',
              name: TITLE,
              description: DESCRIPTION,
              path: '/blog',
            }),
          },
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Guides', path: '/blog' },
            ]),
          },
          {
            id: 'ld-list',
            data: itemListJsonLd(
              'B-RUQ guides',
              ordered.map((post) => ({
                name: post.title,
                path: `/blog/${post.slug}`,
              })),
            ),
          },
        ]}
      />
      <div className="page-hero">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Guides' },
          ]}
        />
        <h1>Guides for Pakistan solar &amp; BMS buyers</h1>
        <p>Guides on BMS boards, lithium packs, and solar setups for Pakistan.</p>
      </div>
      <div className="section guide-grid guide-grid--list">
        {ordered.map((p) => (
          <article key={p.slug} className="guide-card">
            <Link to={`/blog/${p.slug}`}>
              <img
                src={p.image}
                alt={p.imageAlt}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
              />
              <p className="guide-card__cat">{p.category}</p>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
              <time dateTime={p.datePublished}>{formatDate(p.datePublished)}</time>
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}
