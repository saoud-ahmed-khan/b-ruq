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
            src="/images/b-ruq-logo-320.webp"
            alt="B-RUQ logo"
            width={140}
            height={80}
            className="footer-logo"
          />
          <p className="footer-tag">{SITE.tagline}</p>
          <p className="footer-desc">
            Lithium batteries, BMS boards, solar panels, and full solar setups.
            WhatsApp a quote. We quote and deliver across Pakistan.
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
              <Link to="/load-calculator" className="header-wa">Load calculator</Link>
            </li>
            <li>
              <Link to="/blog">All guides</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Contact</h2>
          <address className="footer-address">
            {SITE.address.street}
            <br />
            {SITE.address.city}, {SITE.address.country}
            <br />
            WhatsApp: {SITE.whatsappDisplay}
            {SITE.phones.map((phone) => (
              <span key={phone}>
                <br />
                Phone: <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
              </span>
            ))}
          </address>
          <p className="footer-hours">{SITE.hours}</p>
          <WhatsAppButton message={generalQuoteMessage()} label="WhatsApp us" />
        </div>
      </div>
      <div className="site-footer__bar">
        <p>© {new Date().getFullYear()} {SITE.name}.</p>
        <p>Prices on WhatsApp only — quotes and delivery across Pakistan.</p>
      </div>
    </footer>
  )
}
