import { html, raw, type Raw } from '../html'
import { absolute, structuredData } from '../seo'
import type { SiteContent } from '../types'
import { SITE_URL } from '../urls'

export function head(c: SiteContent): Raw {
  const { site, home } = c
  const [first, ...rest] = home.name.split(' ')
  const share = site.shareImage
  // "<" is written as an escape so no title can end the script early
  const data = JSON.stringify(structuredData(c), null, 1).replace(/</g, '\\u003c')
  return html`<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${site.seoTitle}</title>
<meta name="description" content="${site.seoDescription}" />
<meta name="author" content="${home.name}" />
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
<link rel="canonical" href="${SITE_URL}/" />
<meta name="theme-color" content="#100f0e" />
<meta property="og:type" content="profile" />
<meta property="og:site_name" content="${home.name}" />
<meta property="og:url" content="${SITE_URL}/" />
<meta property="og:locale" content="en_US" />
<meta property="og:locale:alternate" content="id_ID" />
<meta property="og:title" content="${site.shareTitle}" />
<meta property="og:description" content="${site.shareDescription}" />
${share && html`<meta property="og:image" content="${absolute(share)}" />
<meta property="og:image:width" content="${share.width ?? 1200}" />
<meta property="og:image:height" content="${share.height ?? 630}" />
<meta property="og:image:alt" content="${site.shareImageAlt}" />`}
<meta property="profile:first_name" content="${first}" />
<meta property="profile:last_name" content="${rest.join(' ')}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${site.shareTitle}" />
<meta name="twitter:description" content="${site.shareDescription}" />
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
<link rel="stylesheet" href="style.css?v=29" />
<link rel="stylesheet" href="motion.css?v=33" />
</head>`
}
