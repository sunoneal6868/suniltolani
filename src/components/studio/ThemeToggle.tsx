'use client'
import { useTheme } from '@payloadcms/ui'
import React from 'react'

import { Icon } from './Icon'

const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>'
const MOON = '<path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z"/>'

/** Day or night. The choice is remembered on this device. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const night = theme === 'dark'
  const label = night ? 'Ganti ke tampilan siang' : 'Ganti ke tampilan malam'
  return (
    <button type="button" className="theme-toggle" onClick={() => setTheme(night ? 'light' : 'dark')} aria-label={label} title={label}>
      <Icon paths={night ? SUN : MOON} />
    </button>
  )
}
