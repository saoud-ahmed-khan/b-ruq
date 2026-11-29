import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppButton } from './WhatsAppButton'
import { usePageMotion } from '../lib/usePageMotion'
import { generalQuoteMessage } from '../lib/whatsapp'

export function Layout() {
  usePageMotion()
  const location = useLocation()
  const onCalculator = location.pathname === '/load-calculator'
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pane = scroller.current
    if (!pane) return
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    pane.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="app-scroll" ref={scroller}>
        <Header />
        <main id="main" className="main">
          <Outlet />
        </main>
        <Footer />
      </div>
      <div className="corner-actions">
        {onCalculator ? null : (
          <Link to="/load-calculator" className="corner-fab">
            Load calculator
          </Link>
        )}
        <WhatsAppButton
          message={generalQuoteMessage()}
          label="Request quote"
          variant="fab"
        />
      </div>
    </div>
  )
}
