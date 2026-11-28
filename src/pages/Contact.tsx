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
        description="Contact B-RUQ at M-18, 1st Floor, Odean Center, Regal Chowk, Saddar, Karachi. WhatsApp for lithium, BMS, solar panel, and full setup quotes."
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
        <p>Visit our Saddar location or request a WhatsApp quote.</p>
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
          </address>
          <p>
            <strong>Hours:</strong> {SITE.hours}
          </p>
          <p>
            <strong>Email:</strong> {SITE.emailPlaceholder}
          </p>
          <p>
            <strong>WhatsApp:</strong> +{SITE.whatsappNumber.replace(/\D/g, '')}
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
          <p className="muted">Regal Chowk · Saddar · Karachi</p>
        </div>
      </div>
    </>
  )
}
