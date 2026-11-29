/**
 * Runs after `vite build` and `vite build --ssr`. For every public URL it writes
 * dist/<path>.html holding that page's real content, title, description,
 * canonical, social tags and JSON-LD, so search engines and link previews
 * (WhatsApp, Facebook) see each page without running JavaScript.
 * It also writes dist/404.html and dist/sitemap.xml.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
// /products is served from products.html, so the URL keeps no trailing slash and matches the canonical.
const ssrDir = path.join(root, 'dist-ssr')
const SITE_URL = 'https://b-ruq.com'

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--seo:start-->') || !template.includes('<!--app-->')) {
  throw new Error('index.html is missing the <!--seo:start--> or <!--app--> marker')
}

const { render, routes } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

function page(url) {
  const { html, head } = render(url)
  let out = template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, head)
    .replace('<!--app-->', html)
  if (url === '/') out = out.replace('<html lang="en-PK">', '<html lang="en-PK" class="is-home">')
  return { out, html, head }
}

const problems = []
const titles = new Map()
const descriptions = new Map()

function check(url, html, head) {
  const title = /<title>([^<]*)<\/title>/.exec(head)?.[1] ?? ''
  const description = /<meta name="description" content="([^"]*)"/.exec(head)?.[1] ?? ''
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0
  const decoded = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  if (h1s !== 1) problems.push(`${url}: ${h1s} <h1> elements`)
  if (decoded(title).length > 70) problems.push(`${url}: title is ${decoded(title).length} chars`)
  if (decoded(description).length > 170) problems.push(`${url}: description is ${decoded(description).length} chars`)
  if (decoded(description).length < 70) problems.push(`${url}: description is only ${decoded(description).length} chars`)
  if (titles.has(title)) problems.push(`${url}: same title as ${titles.get(title)}`)
  if (descriptions.has(description)) problems.push(`${url}: same description as ${descriptions.get(description)}`)
  if (/<img(?![^>]*\balt=)[^>]*>/.test(html)) problems.push(`${url}: an <img> has no alt`)
  titles.set(title, url)
  descriptions.set(description, url)
}

const list = routes()
for (const route of list) {
  const { out, html, head } = page(route.path)
  check(route.path, html, head)
  const file =
    route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, `${route.path}.html`)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, out)
}

// Hosts serve this with a 404 status for unknown URLs.
await writeFile(path.join(dist, '404.html'), page('/404').out)

const today = new Date().toISOString().slice(0, 10)
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...list.map((r) => {
    const loc = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${r.lastmod ?? today}</lastmod>`,
      `    <changefreq>${r.changefreq}</changefreq>`,
      `    <priority>${r.priority.toFixed(1)}</priority>`,
      '  </url>',
    ].join('\n')
  }),
  '</urlset>',
  '',
].join('\n')
await writeFile(path.join(dist, 'sitemap.xml'), sitemap)

await rm(ssrDir, { recursive: true, force: true })

console.log(`prerendered ${list.length} pages + 404.html, sitemap.xml has ${list.length} URLs`)
if (problems.length) {
  console.log('\nSEO checks:')
  problems.forEach((p) => console.log(`  - ${p}`))
  process.exitCode = 1
}
