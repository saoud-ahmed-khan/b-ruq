/**
 * Site-wide config. Swap env values without redesign.
 *
 * Business: all four lines are first-class (batteries, BMS, panels, systems).
 * Search strategy: lean SEO/AEO/blog toward BMS keywords (less PK competition).
 */

export const SITE = {
  name: 'B-RUQ',
  legalName: 'B-RUQ',
  tagline: 'Power Today... Better Tomorrow',
  categoryLine: 'LITHIUM BATTERIES · BMS · SOLAR',
  description:
    'B-RUQ supplies LiFePO4 lithium batteries, Daly and Chinese BMS boards, solar panels, and complete solar setups. WhatsApp a quote. Quotes and delivery cover all of Pakistan. No online prices.',
  address: {
    street: 'M-18, 1st Floor, Odean Center, Regal Chowk, Saddar',
    city: 'Karachi',
    region: 'Sindh',
    country: 'Pakistan',
    countryCode: 'PK',
    postalCode: '74400',
    full: 'M-18, 1st Floor, Odean Center, Regal Chowk, Saddar, Karachi, Pakistan',
  },
  geo: {
    latitude: 24.8615,
    longitude: 67.0271,
  },
  /** WhatsApp chat number: +92 312 2161575 → wa.me/923122161575 */
  whatsappDisplay: '+92 312 2161575',
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ||
    '923122161575',
  /** Call numbers. These are not the WhatsApp button. */
  phones: ['+92 334 0394152', '+92 327 3712927'] as const,
  whatsappIsPlaceholder: (() => {
    const n = (
      (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ||
      '923122161575'
    )
    return !n || n === '923000000000'
  })(),
  /** Public canonical origin. Do not swap this for the dev server origin. */
  siteUrl: 'https://www.b-ruq.com',
  logoPath: '/images/b-ruq-logo-512.png',
  hours: 'Mon–Sat 11:00–21:00 PKT',
  /**
   * Public profiles of the business: Google Maps listing, Facebook, Instagram,
   * TikTok, YouTube. Add each full URL here. Search engines use these links to
   * tie the profiles to this site.
   */
  sameAs: [] as string[],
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
