import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { SITE } from '../data/site'
import { breadcrumbJsonLd, localBusinessJsonLd, webPageJsonLd } from '../lib/seo'

const TITLE = 'Contact B-RUQ Karachi | WhatsApp, Phone & Saddar Showroom'
const DESCRIPTION =
  'Visit B-RUQ at M-18, 1st Floor, Odean Center, Regal Chowk, Saddar, Karachi. WhatsApp +92 312 2161575 for a quote. Open Mon–Sat 11am–9pm.'
import { generalQuoteMessage } from '../lib/whatsapp'

export function Contact() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path="/contact"
        jsonLd={[
          { id: 'ld-local', data: localBusinessJsonLd() },
          {
            id: 'ld-webpage',
            data: webPageJsonLd({
              type: 'ContactPage',
              name: TITLE,
              description: DESCRIPTION,
              path: '/contact',
            }),
          },
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ]),
          },
        ]}
      />
      <div className="page-hero">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Contact' },
          ]}
        />
        <h1>Contact B-RUQ in Karachi</h1>
        <p>
          WhatsApp a quote. Open {SITE.hours}. Quotes and delivery cover all of
          Pakistan.
        </p>
      </div>
      <div className="section contact-grid">
        <div>
          <h2>Showroom</h2>
          <address>
            {SITE.address.street}
            <br />
            {SITE.address.city}, {SITE.address.region}
            <br />
            {SITE.address.country}
            <br />
            WhatsApp:{' '}
            <a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              {SITE.whatsappDisplay}
            </a>
            {SITE.phones.map((phone) => (
              <span key={phone}>
                <br />
                Phone: <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
              </span>
            ))}
          </address>
          <p>
            <strong>Hours:</strong> {SITE.hours}
          </p>
          <p>
            <a
              className="text-link"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`B-RUQ, ${SITE.address.full}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions on Google Maps
            </a>
          </p>
          <WhatsAppButton
            message={generalQuoteMessage()}
            label="Open WhatsApp"
          />
        </div>
        <div className="contact-map" aria-hidden="true">
          <img
            src="/images/products/energy-storage.jpg"
            alt=""
            loading="lazy"
          />
          <p className="muted">Showroom: Regal Chowk, Saddar, Karachi. Open {SITE.hours}. Delivery across Pakistan.</p>
        </div>
      </div>
    </>
  )
}
