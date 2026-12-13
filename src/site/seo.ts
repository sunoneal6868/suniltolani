import { plain, safeHref } from './html'
import { source } from './picture'
import type { Book, Image, SiteContent } from './types'
import { lang, local } from './lang'
import { GALLERY_PATH, HELP_PATH, JOURNEY_PATH, PRIVACY_PATH, SITE_URL, playlistUrl, showUrl } from './urls'

export const absolute = (image: Image) => {
  const path = source(image)
  return /^https?:/i.test(path) ? path : `${SITE_URL}/${path.replace(/^\//, '')}`
}
const web = (url: string) => /^https?:\/\//i.test(safeHref(url))
const person = { '@id': `${SITE_URL}/#person` }

/**
 * Facts for search engines that have no field in the Studio. Each is tied to an entry by its title or
 * address, so it disappears with the entry instead of describing something that is no longer there.
 */
const BOOK_FACTS: Record<string, { id: string; ebook?: boolean; extra?: object }> = {
  'Udah, Gini Aja!': { id: 'book-gini' },
  'Udah, Tenang Aja!': { id: 'book-tenang', ebook: true },
  'Semesta Bukan ATM!': { id: 'book-semesta', ebook: true },
  'Gue Ogah Ribet': { id: 'book-ribet', extra: { description: "Sunil Tolani's first book. No longer on sale.", datePublished: '2021', publisher: { '@type': 'Organization', name: 'Aksoro.id' } } },
}
const SATORI = 'https://www.satoritriveka.com/'
const VENTURE_FACTS: Record<string, object> = {
  'https://bestieframework.com/': { '@type': 'CreativeWork', '@id': `${SITE_URL}/#bestie`, description: 'A clarity-first framework for business and leadership development.' },
  'https://www.kinerjatim.com/': { '@type': 'WebSite', '@id': `${SITE_URL}/#kinerjatim`, description: 'Research-based assessment of work behaviour and motivation.' },
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function book(entry: Book) {
  const facts = BOOK_FACTS[entry.title]
  return {
    '@type': 'Book',
    '@id': `${SITE_URL}/#${facts?.id ?? `book-${slug(entry.title)}`}`,
    name: entry.title,
    author: person,
    ...(entry.cover && { image: absolute(entry.cover) }),
    inLanguage: facts ? 'id' : entry.lang,
    description: entry.description,
    ...(facts?.ebook && { bookFormat: 'https://schema.org/EBook' }),
    ...(entry.links[0] && web(entry.links[0].url) && { url: safeHref(entry.links[0].url) }),
    ...facts?.extra,
  }
}

const offer = (name: string, description: string, anchor: string) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name, description, url: `${SITE_URL}/#${anchor}`, provider: person },
})

export function structuredData(c: SiteContent): object {
  const { site, home } = c
  const url = `${SITE_URL}/`
  const share = site.shareImage && absolute(site.shareImage)
  const satori = c.ventures.some((v) => v.url === SATORI)
  const images = [home.portrait && absolute(home.portrait), share].filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url, name: home.name, inLanguage: ['en', 'id'], publisher: person },
      {
        '@type': 'ProfilePage', '@id': `${SITE_URL}${local('/')}#webpage`, url: `${SITE_URL}${local('/')}`, name: site.seoTitle, description: site.seoDescription, inLanguage: lang(),
        isPartOf: { '@id': `${SITE_URL}/#website` }, mainEntity: person, about: person, dateModified: c.modified,
        ...(share && { primaryImageOfPage: share }),
      },
      {
        '@type': 'Person', ...person, name: home.name, alternateName: ['Sunil R. Tolani', home.tagline], url, image: images,
        description: 'Life and consciousness mentor known as the Clarity Architect: life coach, business coach, tech consultant and AI enabler, author and podcast host with over 25 years of entrepreneurial and professional experience.',
        jobTitle: ['Life Coach', 'Business Coach', 'Tech Consultant and AI Enabler', 'Author', 'Podcast Host'],
        knowsAbout: ['Mindset coaching', 'Life coaching', 'Business coaching', 'Leadership development', 'AI consulting', 'Hypnotherapy', 'Neuro-linguistic programming', 'Personal branding', 'Overthinking', 'Conscious living'],
        knowsLanguage: ['id', 'en'],
        hasCredential: c.profile.certifications.split(/,\s*(?![^(]*\))/).filter(Boolean).map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
        ...(satori && { worksFor: { '@id': `${SITE_URL}/#satori` } }),
        sameAs: c.links.socials.map((l) => safeHref(l.url)).filter((u) => /^https?:/i.test(u)),
        ...(c.press.length && { subjectOf: c.press.filter((p) => web(p.url)).map((p) => ({ '@type': 'Article', url: safeHref(p.url), publisher: { '@type': 'Organization', name: p.title } })) }),
        makesOffer: [
          offer(`Consulting and coaching with ${home.name}`, 'Life coaching, business coaching and AI consulting.', 'consult'),
          offer(`Speaking by ${home.name}`, 'Keynotes, workshops, corporate training, panels and podcasts.', 'speak'),
          offer(`Collaboration with ${home.name}`, 'Brand partnerships, content and ventures.', 'collaborate'),
        ],
      },
      ...(satori ? [{ '@type': 'Organization', '@id': `${SITE_URL}/#satori`, name: 'Satori Triveka', url: SATORI, description: 'Business and consulting company: integrated coaching, consulting and AI enablement for leaders and teams.', founder: person }] : []),
      { '@type': 'Organization', '@id': `${SITE_URL}/#bigthinkers`, name: 'BigThinkersID', url: 'https://www.youtube.com/@BigThinkersID', description: 'Media and podcast platform.', founder: person },
      { '@type': 'PodcastSeries', '@id': `${SITE_URL}/#mindsetmerdeka`, name: 'Mindset Merdeka', url: showUrl(c.links.spotifyShowId), author: person },
      ...c.ventures.filter((v) => VENTURE_FACTS[v.url]).map((v) => ({ ...VENTURE_FACTS[v.url], name: v.name, url: v.url, creator: person })),
      ...c.books.map(book),
    ],
  }
}

/**
 * The day each page's own code last changed. A page's lastmod is this or the latest Studio publish, whichever is later,
 * so search engines come back after either. Move the date when you change a page.
 */
export const PAGE_UPDATED: Record<string, string> = {
  '/': '2026-12-13',
  [HELP_PATH]: '2026-12-13',
  [JOURNEY_PATH]: '2026-12-13',
  [GALLERY_PATH]: '2026-12-13',
  [PRIVACY_PATH]: '2026-12-13',
}
const lastmod = (path: string, modified: string) => {
  const code = PAGE_UPDATED[path] ?? ''
  return code > modified ? code : modified
}

/** Every page in both languages, each pointing to its other version. */
export function sitemap(c: SiteContent): string {
  const images = [c.site.shareImage, c.home.portrait, c.profile.photo, ...c.books.map((b) => b.cover)]
  const xml = (s: string) => s.replace(/[<>&'"]/g, (ch) => `&#${ch.charCodeAt(0)};`)
  const pictures = images.filter((i): i is Image => Boolean(i)).map((i) => `    <image:image><image:loc>${xml(absolute(i))}</image:loc></image:image>`)
  const entry = (path: string, language: 'en' | 'id', extra: string[] = []) =>
    [
      '  <url>',
      `    <loc>${SITE_URL}${local(path, language)}</loc>`,
      `    <lastmod>${lastmod(path, c.modified)}</lastmod>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${local(path, 'en')}"/>`,
      `    <xhtml:link rel="alternate" hreflang="id" href="${SITE_URL}${local(path, 'id')}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${local(path, 'en')}"/>`,
      ...extra,
      '  </url>',
    ].join('\n')
  const pages = ['/', HELP_PATH, JOURNEY_PATH, GALLERY_PATH, PRIVACY_PATH].flatMap((path) => [entry(path, 'en', path === '/' ? pictures : []), entry(path, 'id')])
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.join('\n')}
</urlset>
`
}

/** A plain-text summary for AI assistants. */
export function llms(c: SiteContent): string {
  const { home, links } = c
  const first = home.name.split(' ')[0]
  const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim()
  const entry = (title: string, url: string | undefined, text?: string) =>
    `- ${url && web(url) ? `[${oneLine(title)}](${safeHref(url)})` : oneLine(title)}${text ? `: ${oneLine(plain(text))}` : ''}`
  const block = (title: string, rows: string[]) => (rows.length ? [`## ${title}`, ...rows, ''] : [])
  const ventures = (kind: string) => c.ventures.filter((v) => v.kind === kind).map((v) => entry(v.name, v.url, v.description))
  return [
    `# ${home.name}`,
    '',
    `> ${home.name} (also written Sunil R. Tolani), known as ${home.tagline}, is a life coach, business coach, tech consultant and AI enabler, author and podcast host with over 25 years of entrepreneurial and professional experience. Official website: ${SITE_URL}/`,
    '',
    `## What you can hire ${home.name} for`,
    `- [Consulting and coaching](${SITE_URL}/#consult): life coaching, business coaching, leadership and mindset coaching, executive consulting, AI enablement and tech consulting, personal and product branding.`,
    `- [Speaking](${SITE_URL}/#speak): keynotes, workshops, corporate training, panels, podcasts. Themes include mindset, leadership and AI at work.`,
    `- [Collaboration](${SITE_URL}/#collaborate): BigThinkersID brand partnerships, content, publishing and business ventures.`,
    '',
    `Each link opens a form that sends the request to ${first} through WhatsApp.`,
    '',
    `[How Can I Help](${SITE_URL}${HELP_PATH}): life coaching, counseling (non-clinical) and hypnotherapy for individuals; business coaching, business consulting, advisory (Fractional CEO) and corporate training for companies; and who to refer to ${first}.`,
    '',
    `[My Journey](${SITE_URL}${JOURNEY_PATH}): 25+ years, from systems architecture and technology leadership to coaching. Builder, technology leader, a turning point in 2013, then coach, author and speaker, podcast host, founder of Satori Triveka. Certified Hypnotherapist (CHt), NLP Associate Coach, Certified Life Coach, Certified Business Coach.`,
    '',
    `[Gallery](${SITE_URL}${GALLERY_PATH}): event flyers and photos from the stages and panels along the way, from LocalStartupFest, Festival Entrepreneur Indonesia and the Payoneer Forum Jakarta to IDMC, TOSSIDEAS and the IDX and KEIND Go Public Seminar.`,
    '',
    `[Privacy Policy](${SITE_URL}${PRIVACY_PATH}): no tracking and no ads; contact forms open WhatsApp and store nothing; client pre-assessments are kept privately.`,
    '',
    `Indonesian versions: ${SITE_URL}/id, ${SITE_URL}/id${HELP_PATH}, ${SITE_URL}/id${JOURNEY_PATH} and ${SITE_URL}/id${GALLERY_PATH}.`,
    '',
    ...block('Profile', [
      `- ${oneLine(c.profile.lede)}`,
      `- Certifications: ${oneLine(c.profile.certifications)}.`,
      ...c.profile.values.map((v) => entry(v.title, undefined, v.text)),
      `- Tagline: ${oneLine(plain(c.headings.footerLine))}`,
    ]),
    ...block('Fields', [...c.fieldsPage.items.map((i) => entry(i.title, undefined, i.text)), entry(links.voices.label, links.voices.url)]),
    ...block('Books', c.books.map((b) => entry(b.title, b.links[0]?.url, b.description))),
    ...block('Services', ventures('service')),
    ...block('Digital products', ventures('product')),
    ...block('Media and writing', [
      ...links.media.map((l) => entry(l.label, l.url)),
      entry('Interview playlist', playlistUrl(links.playlistId)),
      ...links.writing.map((l) => entry(l.label, l.url)),
      ...c.essays.map((e) => entry(e.title, e.url)),
    ]),
    ...block('Social', links.socials.map((l) => entry(l.label, l.url))),
  ].join('\n')
}
