# Search and sharing

## Every page is its own HTML file

`npm run build` writes a finished HTML file for every public page (`dist/products/bms.html`, `dist/blog/<slug>.html`, and so on). Each file already holds that page's text, title, description, canonical address, link-preview tags and structured data. Google, Bing, WhatsApp and Facebook read the page without running JavaScript. In the browser, React takes over the same HTML, so the site works as before.

The build also writes `dist/sitemap.xml` from the catalog and guides, and `dist/404.html` for unknown addresses. Adding a product or guide to `src/data` adds its page and its sitemap entry on the next build.

The build stops with a list of problems if a page has more than one H1, a title over 70 characters, a description outside 70–170 characters, an image without alt text, or the same title or description as another page.

## Titles, descriptions, headings

Each page names what it sells and "Karachi" or "Pakistan", the words buyers search. Titles stay near 60 characters and descriptions near 155, so search results do not cut them. Product and brand pages say the price is on WhatsApp. No price or customer rating is published, and the site does not publish fake reviews.

## Structured data

Every page carries the shop (`ElectronicsStore`: address, map position, hours, WhatsApp and phone numbers, product lines). Pages add what fits: `WebSite` on the home page, `CollectionPage` and `ItemList` on catalog pages, `Product` with its specs on product pages, `BlogPosting` on guides, `FAQPage` where questions are shown, and `BreadcrumbList` below the home page.

Add the shop's Google Maps, Facebook, Instagram and other profile links to `sameAs` in `src/data/site.ts`. Search engines use them to connect the profiles to the site.

## Images

Large photos are WebP at 1600px and 800px wide. Link previews use a 1200×630 JPEG from `public/images/og/`. Run `npm run images` after adding or replacing a photo.

## Hosting

Serve `dist/`. The host must serve `/products` from `products.html` and use `404.html` for unknown addresses. Vercel (`cleanUrls`), Netlify, Cloudflare Pages and GitHub Pages do this.

Search listings are not a promise of a ranking.
