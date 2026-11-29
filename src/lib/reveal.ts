import type { CSSProperties } from 'react'

/** Stagger a fade-and-rise. The delay stays short so text is not held off screen. */
export function revealProps(index = 0): { 'data-reveal': ''; style: CSSProperties } {
  return {
    'data-reveal': '',
    style: { ['--reveal-delay' as string]: `${Math.min(index, 4) * 70}ms` },
  }
}
