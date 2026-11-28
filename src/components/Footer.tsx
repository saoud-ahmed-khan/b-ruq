import { Link } from 'react-router-dom'
import { categories } from '../data/catalog'
import { blogPosts } from '../data/blog'
import { SITE } from '../data/site'
import { WhatsAppButton } from './WhatsAppButton'
import { generalQuoteMessage } from '../lib/whatsapp'

export function Footer() {
  const bmsGuides = blogPosts.filter((p) => p.category === 'BMS')

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <img
            src={SITE.logoPath}
            alt="B-RUQ logo"
            width={140}
            height={80}
            className="footer-logo"
          />
          <p className="footer-tag">{SITE.tagline}</p>
          <p className="footer-desc">
            Lithium batteries, BMS boards, solar panels, and full solar setups.
            Visit the Karachi showroom or WhatsApp a quote. We quote and deliver
            across Pakistan.
          </p>
        </div>

        <div>
          <h2 className="footer-heading">Products</h2>
          <ul className="footer-links">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/products/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">BMS guides</h2>
          <ul className="footer-links">
            {bmsGuides.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
            <li>
              <Link to="/blog">All guides</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Visit &amp; contact</h2>
          <address className="footer-address">
            {SITE.address.full}
          </address>
          <p>Showroom in Karachi. Quotes and delivery across Pakistan.</p>
          <p className="footer-hours">{SITE.hours}</p>
          <WhatsAppButton message={generalQuoteMessage()} label="WhatsApp us" />
        </div>
      </div>
      <div className="site-footer__bar">
        <p>© {new Date().getFullYear()} {SITE.name}. Trading via {SITE.tradingAs}.</p>
        <p>Prices on WhatsApp only — quotes and delivery across Pakistan.</p>
      </div>
    </footer>
  )
}
