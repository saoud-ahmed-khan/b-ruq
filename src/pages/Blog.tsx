import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { blogPosts } from '../data/blog'
import { breadcrumbJsonLd } from '../lib/seo'

export function Blog() {
  const ordered = [
    ...blogPosts.filter((p) => p.category === 'BMS'),
    ...blogPosts.filter((p) => p.category !== 'BMS'),
  ]

  return (
    <>
      <Seo
        title="Solar & BMS Guides Pakistan | Daly BMS, Lithium, Solar Sizing | B-RUQ"
        description="Practical guides for Pakistan buyers: how to choose a Daly or Chinese BMS, lithium vs tubular, 24V vs 48V, and solar load-shedding sizing — with source links."
        path="/blog"
        jsonLd={[
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Guides', path: '/blog' },
            ]),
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
        <p>
          Written from real public forum questions. BMS topics are featured for
          search discovery; lithium, panels, and full setups are covered as
          equal product lines. Every article lists source links.
        </p>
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
