import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { categories } from '../data/catalog'
import { SITE } from '../data/site'
import { WhatsAppButton } from './WhatsAppButton'
import { generalQuoteMessage } from '../lib/whatsapp'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  ...categories.map((c) => ({
    to: `/products/${c.slug}`,
    label: c.shortName,
  })),
  { to: '/blog', label: 'Guides' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img
            src={SITE.logoPath}
            alt="B-RUQ lithium batteries, BMS and solar — Power Today Better Tomorrow"
            width={160}
            height={90}
            className="brand__logo"
          />
          <span className="brand__text">
            <span className="brand__name">B-RUQ</span>
            <span className="brand__tag">{SITE.tagline}</span>
          </span>
        </Link>

        <nav
          id="primary-nav"
          className={`primary-nav ${open ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={'end' in item ? item.end : false}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="header-actions">
            <WhatsAppButton
              message={generalQuoteMessage()}
              label="Request quote"
              className="header-wa"
              showIcon={false}
            />
          </div>
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
