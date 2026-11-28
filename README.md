# B-RUQ Website

Modern React (Vite + TypeScript) marketing site for **B-RUQ** — lithium batteries, BMS, solar panels, and full solar setups in Karachi / Pakistan.

## Product strategy

- All four product lines are first-class in the catalog and homepage.
- SEO, AEO, FAQs, and blog content lean toward **BMS** keywords (Daly YH/YK/YM and related Chinese brands) for search market capture.

## WhatsApp config

Set the business number (digits only, international format) in `.env`:

```bash
VITE_WHATSAPP_NUMBER=923001234567
VITE_SITE_URL=https://your-live-domain.example
```

Copy from `.env.example`. Until a real number is set, the placeholder `923000000000` is used and UI hints show “Number pending”.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Routes

- `/` — Home
- `/products` — Category index
- `/products/:category` — Brands
- `/products/:category/:brand` — Variants
- `/products/:category/:brand/:variant` — Detail + WhatsApp CTA
- `/blog`, `/blog/:slug` — Guides (BMS-weighted)
- `/about`, `/contact`

No prices are displayed. Quotes go through WhatsApp deep links with prefilled product context.
