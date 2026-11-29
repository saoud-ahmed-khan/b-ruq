/**
 * Make web-sized copies of the site photos. Run after adding or replacing an image:
 *   node scripts/optimize-images.mjs
 *
 * - Large PNG photos get WebP copies at 1600px and 800px wide (page use) and a
 *   1200x630 JPEG (link previews on WhatsApp, Facebook, X).
 * - Product JPEGs are re-encoded in place at most 1200px wide.
 * - The logo gets a small PNG and WebP, plus square app icons.
 * Originals are left in place.
 */
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

// Windows keeps cached inputs open, which blocks writing a file back in place.
sharp.cache(false)

const root = path.resolve(import.meta.dirname, '..', 'public', 'images')
const og = path.join(root, 'og')
await mkdir(og, { recursive: true })

const PHOTOS = [
  'hero-ev-solar',
  'bms-home',
  'bms-category-hero',
  'bms-board-banner',
  'guides-night-home',
  'section-solar-home',
]

async function kb(file) {
  return Math.round((await stat(file)).size / 1024)
}

for (const name of PHOTOS) {
  const src = path.join(root, `${name}.png`)
  for (const [suffix, width] of [['', 1600], ['-800', 800]]) {
    const out = path.join(root, `${name}${suffix}.webp`)
    await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out)
    console.log(`${path.basename(out)}  ${await kb(out)} KB`)
  }
  const share = path.join(og, `${name}.jpg`)
  await sharp(src)
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(share)
  console.log(`og/${name}.jpg  ${await kb(share)} KB`)
}

// The default share image for pages without their own photo.
await sharp(path.join(root, 'hero-ev-solar.png'))
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(og, 'b-ruq-share.jpg'))

// Product photos: shrink and re-encode in place.
const products = path.join(root, 'products')
for (const file of await readdir(products)) {
  if (!/\.jpe?g$/i.test(file)) continue
  const full = path.join(products, file)
  const before = await kb(full)
  const buffer = await sharp(await readFile(full))
    .rotate()
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer()
  if (buffer.length / 1024 < before * 0.9) {
    await writeFile(full, buffer)
    console.log(`products/${file}  ${before} -> ${await kb(full)} KB`)
  }
}

// Logo: the header shows it at 160px, schema and the PDF need a clean PNG.
const logo = path.join(root, 'b-ruq-logo.png')
await sharp(logo).resize({ width: 512 }).png({ palette: true, quality: 90 }).toFile(path.join(root, 'b-ruq-logo-512.png'))
await sharp(logo).resize({ width: 320 }).webp({ quality: 82 }).toFile(path.join(root, 'b-ruq-logo-320.webp'))
await sharp(path.join(root, 'b-ruq-logo-hero.png'))
  .resize({ width: 560 })
  .webp({ quality: 82, alphaQuality: 90 })
  .toFile(path.join(root, 'b-ruq-logo-hero.webp'))

// Square icons: the logo centred on the brand's black.
const icons = path.resolve(root, '..', 'icons')
await mkdir(icons, { recursive: true })
for (const size of [32, 180, 192, 512]) {
  const inner = Math.round(size * 0.9)
  const mark = await sharp(logo).resize(inner, inner, { fit: 'contain', background: '#050505' }).toBuffer()
  await sharp({ create: { width: size, height: size, channels: 3, background: '#050505' } })
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toFile(path.join(icons, `icon-${size}.png`))
}
console.log('logo and icons written')
