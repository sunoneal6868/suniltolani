import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

// Only the services the public page really uses.
const csp = [
  "default-src 'self'",
  "script-src 'self' https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline' https://api.fontshare.com",
  "font-src 'self' https://cdn.fontshare.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  'frame-src https://www.youtube-nocookie.com https://open.spotify.com',
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  'upgrade-insecure-requests',
].join('; ')

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: {
    // the import button reads the website's own photos
    '/api/[...slug]': ['./public/assets/**'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
      { source: '/', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/how-can-i-help', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/my-journey', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/gallery', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/id', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/id/how-can-i-help', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/id/my-journey', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/id/gallery', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/privacy-policy', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/id/privacy-policy', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/pre-assessment/:code', headers: [{ key: 'Content-Security-Policy', value: csp }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/studio/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/studio', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
