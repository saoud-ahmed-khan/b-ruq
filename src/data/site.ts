/**
 * Site-wide config. Swap env values without redesign.
 *
 * Business: all four lines are first-class (batteries, BMS, panels, systems).
 * Search strategy: lean SEO/AEO/blog toward BMS keywords (less PK competition).
 */

export const SITE = {
  name: 'B-RUQ',
  legalName: 'B-RUQ',
  tradingAs: 'ABZ Solar Energy',
  tagline: 'Power Today... Better Tomorrow',
  categoryLine: 'LITHIUM BATTERIES · BMS · SOLAR',
  description:
    'B-RUQ supplies LiFePO4 lithium batteries, Daly and Chinese BMS boards, solar panels, and complete solar setups. Visit the Saddar, Karachi showroom or WhatsApp a quote. Quotes and delivery cover all of Pakistan. No online prices.',
  address: {
    street: 'M-18, 1st Floor, Odean Center, Regal Chowk, Saddar',
    city: 'Karachi',
    region: 'Sindh',
    country: 'Pakistan',
    countryCode: 'PK',
    full: 'M-18, 1st Floor, Odean Center, Regal Chowk, Saddar, Karachi, Pakistan',
  },
  geo: {
    latitude: 24.8615,
    longitude: 67.0271,
  },
  /** Live owner number: +92 334 0394150 → wa.me/923340394150 */
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ||
    '923340394150',
  whatsappIsPlaceholder: (() => {
    const n = (
      (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ||
      '923340394150'
    ).replace(/\D/g, '')
    return !n || n === '923000000000'
  })(),
  siteUrl: (
    (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
    (typeof window !== 'undefined'
      ? window.location.origin
      : 'https://b-ruq.example.com')
  ).replace(/\/$/, ''),
  logoPath: '/images/b-ruq-logo.png',
  emailPlaceholder: 'quotes@b-ruq.pk',
  hours: 'Mon–Sat 11:00–21:00 PKT',
  /** Discovery / SEO keyword set — BMS terms weighted, all lines present */
  keywords: [
    'BMS Karachi',
    'Daly BMS Pakistan',
    'Daly YH YK YM',
    'battery management system Karachi',
    'JBD BMS Pakistan',
    'JK BMS Karachi',
    'lithium batteries Karachi',
    'LiFePO4 Pakistan',
    'solar panels Karachi',
    'solar system setup Pakistan',
    'B-RUQ Saddar',
  ],
} as const

export type SiteConfig = typeof SITE
