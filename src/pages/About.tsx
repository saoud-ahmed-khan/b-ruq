import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { SITE } from '../data/site'
import { breadcrumbJsonLd, localBusinessJsonLd } from '../lib/seo'
import { generalQuoteMessage } from '../lib/whatsapp'

export function About() {
  return (
    <>
      <Seo
        title="About B-RUQ Karachi | Lithium, BMS, Solar Panels & Setups"
        description="B-RUQ supplies LiFePO4 lithium batteries, Daly and Chinese BMS, solar panels, and full solar setups. Showroom at Odean Center, Saddar, Karachi. Quotes and delivery cover all of Pakistan. Trading via ABZ Solar Energy."
        path="/about"
        jsonLd={[
          { id: 'ld-local', data: localBusinessJsonLd() },
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
            ]),
          },
        ]}
      />
      <div className="page-hero">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'About' },
          ]}
        />
        <h1>About B-RUQ</h1>
        <p className="lede">{SITE.tagline}</p>
      </div>
      <div className="section prose">
        <p>
          B-RUQ is a Karachi-based supplier focused on modern energy storage and
          solar. We sell four product lines as equals:{' '}
          <strong>B-RUQ LiFePO4 lithium batteries</strong>,{' '}
          <strong>Daly and Chinese BMS boards</strong>,{' '}
          <strong>solar panels</strong>, and <strong>full solar setups</strong>.
        </p>
        <p>
          Products are imported from China. Visit the showroom or WhatsApp a
          quote. Quotes and delivery cover all of Pakistan. Trading identity:{' '}
          {SITE.tradingAs}. Showroom: {SITE.address.full}. Open {SITE.hours}.
        </p>
        <h2>Why our guides emphasize BMS</h2>
        <p>
          Battery management systems have fewer clear Pakistan-focused resources
          than batteries or panels. We publish deep BMS guides (Daly YH / YK /
          YM, series sizing, JBD / JK context) so buyers can find trustworthy
          answers — while the storefront still presents every category
          professionally.
        </p>
        <h2>How buying works</h2>
        <p>
          There are no prices on this website. Use Request quote —
          messages are prefilled with product context — and we confirm stock and
          pricing directly.
        </p>
        <WhatsAppButton message={generalQuoteMessage()} />
      </div>
    </>
  )
}
