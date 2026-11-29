import { SITE } from '../data/site'
import { absoluteUrl } from './seo'

export function buildWhatsAppUrl(message: string): string {
  const digits = SITE.whatsappNumber.replace(/\D/g, '')
  const text = encodeURIComponent(message.trim())
  return `https://wa.me/${digits}?text=${text}`
}

export function productQuoteMessage(parts: { product: string; path: string }): string {
  return [
    'Assalamo Alikum',
    '',
    `I would like a quote for ${parts.product}.`,
    absoluteUrl(parts.path),
  ].join('\n')
}

export function generalQuoteMessage(): string {
  return ['Assalamo Alikum', '', 'I would like a quote from B-RUQ.'].join('\n')
}
