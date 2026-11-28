import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export function NotFound() {
  return (
    <>
      <Seo
        title="Page not found | B-RUQ"
        description="The page you requested was not found on B-RUQ."
        path="/404"
        noindex
      />
      <div className="page-hero">
        <h1>Page not found</h1>
        <p>
          Try the{' '}
          <Link to="/products" className="text-link">
            product catalog
          </Link>{' '}
          or{' '}
          <Link to="/blog" className="text-link">
            guides
          </Link>
          .
        </p>
      </div>
    </>
  )
}
