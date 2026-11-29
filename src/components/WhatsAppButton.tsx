import { buildWhatsAppUrl } from '../lib/whatsapp'
import { SITE } from '../data/site'

interface Props {
  message: string
  label?: string
  variant?: 'primary' | 'ghost' | 'fab'
  className?: string
  showIcon?: boolean
}

export function WhatsAppButton({
  message,
  label = 'Request quote',
  variant = 'primary',
  className = '',
  showIcon = true,
}: Props) {
  const href = buildWhatsAppUrl(message)
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-btn wa-btn--${variant} ${className}`.trim()}
      aria-label={
        variant === 'fab'
          ? 'Need a Quote? Chat with us on WhatsApp'
          : `${label} — opens WhatsApp`
      }
    >
      {variant === 'fab' ? (
        <>
          <span className="wa-btn__pill">
            <span className="wa-btn__chat" aria-hidden="true">
              <ChatIcon />
            </span>
            <span className="wa-btn__rule" aria-hidden="true" />
            <span className="wa-btn__copy">
              <span className="wa-btn__title">Need a Quote?</span>
              <span className="wa-btn__sub">Chat with us on WhatsApp</span>
            </span>
          </span>
          <span className="wa-btn__mark">{showIcon ? <WhatsAppIcon /> : null}</span>
        </>
      ) : (
        <>
          {showIcon ? <WhatsAppIcon /> : null}
          <span>{label}</span>
        </>
      )}
      {SITE.whatsappIsPlaceholder && variant !== 'fab' ? (
        <span className="wa-btn__hint">Number pending</span>
      ) : null}
    </a>
  )
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        d="M6.1 5.4h11.4a2.1 2.1 0 0 1 2.1 2.1v6.6a2.1 2.1 0 0 1-2.1 2.1H10l-3.4 2.6v-2.6H6.1a2.1 2.1 0 0 1-2.1-2.1V7.5a2.1 2.1 0 0 1 2.1-2.1z"
      />
      <circle cx="8.3" cy="10.8" r="0.95" fill="currentColor" />
      <circle cx="12" cy="10.8" r="0.95" fill="currentColor" />
      <circle cx="15.7" cy="10.8" r="0.95" fill="currentColor" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.99.59 3.84 1.6 5.4L2 22l4.92-1.7a9.9 9.9 0 0 0 5.12 1.42h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.75 13.99c-.24.68-1.4 1.25-1.93 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.39-.14-.2-1.16-1.54-1.16-2.94 0-1.4.73-2.09.99-2.38.26-.29.57-.36.76-.36h.55c.17 0 .4-.07.63.48.24.56.81 1.98.88 2.12.07.14.12.31.02.5-.1.2-.15.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.56.17.28.74 1.22 1.59 1.98 1.1.97 2.02 1.28 2.31 1.42.28.14.45.12.62-.07.17-.2.72-.84.91-1.13.19-.28.38-.24.64-.14.26.1 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.7-.17 1.38z"
      />
    </svg>
  )
}
