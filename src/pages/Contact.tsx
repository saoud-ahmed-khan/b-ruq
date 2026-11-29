import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { SITE } from '../data/site'
import { breadcrumbJsonLd, localBusinessJsonLd } from '../lib/seo'
import { generalQuoteMessage } from '../lib/whatsapp'

export function Contact() {
  return (
    <>
      <Seo
        title="Contact B-RUQ Karachi | WhatsApp Quote | Saddar Odean Center"
        description="Visit B-RUQ at M-18, 1st Floor, Odean Center, Regal Chowk, Saddar, Karachi, or WhatsApp a quote. Quotes and delivery cover all of Pakistan."
        path="/contact"
        jsonLd={[
          { id: 'ld-local', data: localBusinessJsonLd() },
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
        <h1>Contact</h1>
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
            WhatsApp: {SITE.whatsappDisplay}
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
