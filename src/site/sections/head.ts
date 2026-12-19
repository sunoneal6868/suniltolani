import { html, raw, type Raw } from '../html'
import { absolute, structuredData } from '../seo'
import type { SiteContent } from '../types'
import { SITE_URL } from '../urls'
import { lang, local } from '../lang'

/** A page other than the home page: its own title, summary, address, data for search engines and styles. */
export type PageMeta = { title: string; description: string; path: string; data: object; styles?: string[] }

export function head(c: SiteContent, page?: PageMeta, styles: string[] = []): Raw {
  const { site, home } = c
  const [first, ...rest] = home.name.split(' ')
  const share = site.shareImage
  const title = page?.title ?? site.seoTitle
  const description = page?.description ?? site.seoDescription
  const path = page?.path ?? '/'
  const url = `${SITE_URL}${local(path)}`
  const [locale, other] = lang() === 'id' ? ['id_ID', 'en_US'] : ['en_US', 'id_ID']
  // pages below the home page ask for files from the root
  const at = page ? '/' : ''
  // set GOOGLE_SITE_VERIFICATION in Vercel to the code Google Search Console gives, to prove the site is Sunil's
  const verification = process.env.GOOGLE_SITE_VERIFICATION?.trim()
  // "<" is written as an escape so no title can end the script early
  const data = JSON.stringify(page?.data ?? structuredData(c), null, 1).replace(/</g, '\\u003c')
  return html`<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
<meta name="description" content="${description}" />
<meta name="author" content="${home.name}" />
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
${verification && html`<meta name="google-site-verification" content="${verification}" />
`}<link rel="canonical" href="${url}" />
<link rel="alternate" hreflang="en" href="${SITE_URL}${local(path, 'en')}" />
<link rel="alternate" hreflang="id" href="${SITE_URL}${local(path, 'id')}" />
<link rel="alternate" hreflang="x-default" href="${SITE_URL}${local(path, 'en')}" />
<meta name="theme-color" content="#100f0e" />
<meta property="og:type" content="${page ? 'website' : 'profile'}" />
<meta property="og:site_name" content="${home.name}" />
<meta property="og:url" content="${url}" />
<meta property="og:locale" content="${locale}" />
<meta property="og:locale:alternate" content="${other}" />
<meta property="og:title" content="${page?.title ?? site.shareTitle}" />
<meta property="og:description" content="${page?.description ?? site.shareDescription}" />
${share && html`<meta property="og:image" content="${absolute(share)}" />
<meta property="og:image:width" content="${share.width ?? 1200}" />
<meta property="og:image:height" content="${share.height ?? 630}" />
<meta property="og:image:alt" content="${site.shareImageAlt}" />`}
<meta property="profile:first_name" content="${first}" />
<meta property="profile:last_name" content="${rest.join(' ')}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${page?.title ?? site.shareTitle}" />
<meta name="twitter:description" content="${page?.description ?? site.shareDescription}" />
${share && html`<meta name="twitter:image" content="${absolute(share)}" />`}
<link rel="icon" href="/favicon.ico" sizes="32x32" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI assistants" />
<script type="application/ld+json">
${raw(data)}
</script>
<link rel="preconnect" href="https://api.fontshare.com" />
<link href="https://api.fontshare.com/v2/css?f[]=boska@300,400,401,500&f[]=switzer@400,500,600&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="${at}style.css?v=37" />
<link rel="stylesheet" href="${at}motion.css?v=33" />
${[...(page?.styles ?? []), ...styles].map((href) => html`<link rel="stylesheet" href="${href}" />
`)}
</head>`
}
