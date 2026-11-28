import { SITE } from '../data/site'

export function buildWhatsAppUrl(message: string): string {
  const digits = SITE.whatsappNumber.replace(/\D/g, '')
  const text = encodeURIComponent(message.trim())
  return `https://wa.me/${digits}?text=${text}`
}

export function productQuoteMessage(parts: {
  category?: string
  brand?: string
  product?: string
  sku?: string
}): string {
  const lines = [
    `Assalam o Alaikum B-RUQ,`,
    `I want a quote from Karachi / Pakistan.`,
    parts.category ? `Category: ${parts.category}` : null,
    parts.brand ? `Brand: ${parts.brand}` : null,
    parts.product ? `Product: ${parts.product}` : null,
    parts.sku ? `SKU: ${parts.sku}` : null,
    `Please share availability and pricing on WhatsApp.`,
  ]
  return lines.filter(Boolean).join('\n')
}

export function generalQuoteMessage(topic?: string): string {
  return [
    `Assalam o Alaikum B-RUQ,`,
    topic
      ? `I am interested in: ${topic}.`
      : `I am interested in your lithium batteries, BMS, solar panels, or full solar setups.`,
    `I can visit the Saddar, Karachi showroom, or I need a quote and delivery anywhere in Pakistan.`,
  ].join('\n')
}
