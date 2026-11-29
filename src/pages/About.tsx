import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { SITE } from '../data/site'
import { breadcrumbJsonLd, localBusinessJsonLd, webPageJsonLd } from '../lib/seo'

const TITLE = 'About B-RUQ | Lithium Battery, BMS & Solar Supplier in Karachi'
const DESCRIPTION =
  'B-RUQ is a Karachi supplier of LiFePO4 lithium batteries, Daly and Chinese BMS, solar panels and full solar setups. Showroom at Odean Center, Saddar.'
import { generalQuoteMessage } from '../lib/whatsapp'

export function About() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path="/about"
        image="/images/products/ev-bikes-showroom.jpg"
        imageAlt="B-RUQ showroom in Saddar, Karachi"
        jsonLd={[
          { id: 'ld-local', data: localBusinessJsonLd() },
          {
            id: 'ld-webpage',
            data: webPageJsonLd({
              type: 'AboutPage',
              name: TITLE,
              description: DESCRIPTION,
              path: '/about',
            }),
          },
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
        <h1>About B-RUQ — lithium, BMS &amp; solar in Karachi</h1>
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
          Products are imported from China. WhatsApp a quote. Quotes and
          delivery cover all of Pakistan. Address: {SITE.address.full}. Open{' '}
          {SITE.hours}.
        </p>
        <WhatsAppButton message={generalQuoteMessage()} />
      </div>
    </>
  )
}
