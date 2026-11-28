import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppButton } from './WhatsAppButton'
import { generalQuoteMessage } from '../lib/whatsapp'

export function Layout() {
  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="app-scroll">
        <Header />
        <main id="main" className="main">
          <Outlet />
        </main>
        <Footer />
      </div>
      <WhatsAppButton
        message={generalQuoteMessage()}
        label="WhatsApp Quote"
        variant="fab"
      />
    </div>
  )
}
