import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { blogPosts } from '../data/blog'
import { breadcrumbJsonLd, itemListJsonLd } from '../lib/seo'

export function Blog() {
  const ordered = [
    ...blogPosts.filter((p) => p.category === 'BMS'),
    ...blogPosts.filter((p) => p.category !== 'BMS'),
  ]

  return (
    <>
      <Seo
        title="Solar & BMS Guides Pakistan | Daly BMS, Lithium, Solar Sizing | B-RUQ"
        description="Guides for Pakistan buyers: Daly, JBD, and JK BMS boards, lithium and tubular batteries, 24V and 48V packs, and solar sizing for load-shedding."
        path="/blog"
        jsonLd={[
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
              <img src={p.image} alt={p.imageAlt} loading="lazy" />
              <p className="guide-card__cat">{p.category}</p>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
              <time dateTime={p.datePublished}>{p.datePublished}</time>
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}
