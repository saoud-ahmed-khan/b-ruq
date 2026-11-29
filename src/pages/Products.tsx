import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { categories } from '../data/catalog'
import { breadcrumbJsonLd, itemListJsonLd } from '../lib/seo'

export function Products() {
  return (
    <>
      <Seo
        title="Products | Lithium Batteries, BMS, Solar Panels & Systems | B-RUQ Karachi"
        description="Browse B-RUQ LiFePO4 batteries, Daly BMS boards, solar panels, and full solar setups. WhatsApp a quote. Delivery covers all of Pakistan."
        path="/products"
        jsonLd={[
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
            ]),
          },
          {
            id: 'ld-list',
            data: itemListJsonLd(
              'B-RUQ product lines',
              categories.map((category) => ({
                name: category.name,
                path: `/products/${category.slug}`,
              })),
            ),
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
            <img
              src={c.id === 'bms' ? '/images/bms-home.png' : c.image}
              alt={
                c.id === 'bms'
                  ? 'Green BMS board with a silver cover on a white stand'
                  : c.id === 'lithium-batteries'
                    ? 'Black B-RUQ lithium battery with gold eagle logo and red positive terminal'
                    : `${c.name} from B-RUQ in Karachi`
              }
              width={c.id === 'bms' ? 1672 : 1200}
              height={c.id === 'bms' ? 941 : 800}
              loading="lazy"
            />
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
