import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { CategoryPage } from './pages/CategoryPage'
import { BrandPage } from './pages/BrandPage'
import { ProductDetail } from './pages/ProductDetail'
import { Blog } from './pages/Blog'
import { BlogPostPage } from './pages/BlogPost'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { LoadCalculator } from './pages/LoadCalculator'
import { NotFound } from './pages/NotFound'

/** Routes only. The browser wraps them in BrowserRouter; the prerender uses StaticRouter. */
export default function App() {
  return (
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:categorySlug" element={<CategoryPage />} />
          <Route
            path="products/:categorySlug/:brandSlug"
            element={<BrandPage />}
          />
          <Route
            path="products/:categorySlug/:brandSlug/:variantSlug"
            element={<ProductDetail />}
          />
          <Route path="load-calculator" element={<LoadCalculator />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  )
}
