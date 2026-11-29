import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { getPost, blogPosts } from '../data/blog'
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from '../lib/seo'
import { generalQuoteMessage } from '../lib/whatsapp'
import { NotFound } from './NotFound'

export function BlogPostPage() {
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined
  if (!post) return <NotFound />

  const path = `/blog/${post.slug}`
  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .filter((p) => p.category === post.category || p.category === 'BMS')
    .slice(0, 3)

  const jsonLd: { id: string; data: unknown }[] = [
    {
      id: 'ld-breadcrumb',
      data: breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/blog' },
        { name: post.title, path },
      ]),
    },
    {
      id: 'ld-article',
      data: articleJsonLd({
        title: post.title,
        description: post.seoDescription,
        path,
        image: post.image,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        author: post.author,
        section: post.category,
      }),
    },
  ]
  if (post.faq?.length) {
    jsonLd.push({ id: 'ld-faq', data: faqJsonLd(post.faq) })
  }

  return (
    <>
      <Seo
        title={post.seoTitle}
        description={post.seoDescription}
        path={path}
        image={post.image}
        imageAlt={post.imageAlt}
        type="article"
        published={post.datePublished}
        modified={post.dateModified}
        jsonLd={jsonLd}
      />

      <article className="article">
        <header className="page-hero">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Guides', path: '/blog' },
              { name: post.title },
            ]}
          />
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="lede">{post.excerpt}</p>
          <p className="muted">
            By {post.author} ·{' '}
            <time dateTime={post.datePublished}>{post.datePublished}</time>
            {post.dateModified !== post.datePublished ? (
              <>
                {' '}
                · Updated{' '}
                <time dateTime={post.dateModified}>{post.dateModified}</time>
              </>
            ) : null}
          </p>
          <img
            src={post.image}
            alt={post.imageAlt}
            className="article__hero-img"
            width={1200}
            height={800}
            fetchPriority="high"
            decoding="async"
          />
        </header>

        <div className="article__body">
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((para) => (
                <p key={para.slice(0, 48)}>{para}</p>
              ))}
            </section>
          ))}

          {post.faq?.length ? <FaqBlock faqs={post.faq} /> : null}

          <div className="article__cta">
            <h2>WhatsApp a quote</h2>
            <p>Quotes and delivery cover all of Pakistan.</p>
            <WhatsAppButton
              message={generalQuoteMessage()}
            />
            <p>
              {post.category === 'BMS' ? (
                <>
                  <Link to="/products/bms/daly" className="text-link">
                    Daly BMS boards
                  </Link>
                  {' · '}
                  <Link to="/products/bms" className="text-link">
                    All BMS
                  </Link>
                </>
              ) : post.category === 'Lithium' ? (
                <Link to="/products/lithium-batteries" className="text-link">
                  LiFePO4 batteries
                </Link>
              ) : post.category === 'Solar' ? (
                <Link to="/products/solar-panels" className="text-link">
                  Solar panels
                </Link>
              ) : post.category === 'Systems' ? (
                <>
                  <Link to="/load-calculator" className="header-wa">
                    Load calculator
                  </Link>
                  {' · '}
                  <Link to="/products/solar-systems" className="text-link">
                    Full solar setups
                  </Link>
                </>
              ) : (
                <Link to="/products" className="text-link">
                  Browse all products
                </Link>
              )}
            </p>
          </div>

          {related.length > 0 ? (
            <section>
              <h2>Related guides</h2>
              <ul className="link-list">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
    </>
  )
}
