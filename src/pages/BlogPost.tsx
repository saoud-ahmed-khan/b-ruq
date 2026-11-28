import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { getPost, blogPosts } from '../data/blog'
import { SITE } from '../data/site'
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
        type="article"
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

          <section aria-labelledby="sources-heading">
            <h2 id="sources-heading">Sources</h2>
            <p>
              Facts and forum questions in this article come from the public
              links below. We do not invent citations.
            </p>
            <ol className="source-list">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {post.faq?.length ? <FaqBlock faqs={post.faq} /> : null}

          <div className="article__cta">
            <h2>Visit the store or WhatsApp a quote</h2>
            <p>
              The showroom is in Saddar, Karachi. Open {SITE.hours}. Quotes and
              delivery cover all of Pakistan.
            </p>
            <WhatsAppButton
              message={generalQuoteMessage(post.focusKeyword)}
            />
            {post.category === 'BMS' ? (
              <p>
                <Link to="/products/bms" className="text-link">
                  Browse BMS catalog
                </Link>
              </p>
            ) : (
              <p>
                <Link to="/products" className="text-link">
                  Browse all products
                </Link>
              </p>
            )}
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
