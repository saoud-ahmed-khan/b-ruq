import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { categories } from '../data/catalog'
import { breadcrumbJsonLd } from '../lib/seo'

export function Products() {
  return (
    <>
      <Seo
        title="Products | Lithium Batteries, BMS, Solar Panels & Systems | B-RUQ Karachi"
        description="Browse B-RUQ LiFePO4 lithium batteries, Daly and Chinese BMS, solar panels, and full solar setups. Showroom in Saddar, Karachi. WhatsApp quotes and delivery across Pakistan."
        path="/products"
        jsonLd={[
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
            ]),
          },
        ]}
      />
      <div className="page-hero">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Products' },
          ]}
        />
        <h1>Products</h1>
        <p>
          Four equal lines for Pakistan solar and backup power. Pick a category
          to browse brands and variants — every detail page includes a WhatsApp
          quote with product context.
        </p>
      </div>
      <div className="section category-grid">
        {categories.map((c) => (
          <Link key={c.id} to={`/products/${c.slug}`} className="category-tile">
            <img src={c.image} alt="" loading="lazy" />
            <div>
              <h2>{c.name}</h2>
              <p>{c.summary}</p>
              <span className="text-link">View brands</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
