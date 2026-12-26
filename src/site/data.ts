/* eslint-disable @typescript-eslint/no-explicit-any */
import { unstable_cache } from 'next/cache'
import { getPayload, type Payload } from 'payload'

import config from '../payload.config'
import { CMS_TAG } from './revalidate'
import type { Image, SiteContent } from './types'

type Doc = Record<string, any>
export type ReadOptions = { draft?: boolean; user?: unknown }

/** A new entry is saved while it is still being typed. It joins the preview once it has these. */
const NEEDS: Record<string, string[]> = {
  testimonials: ['name', 'quote'],
  books: ['title'],
  ventures: ['name', 'url'],
  press: ['title', 'url'],
  essays: ['title', 'url'],
  gallery: ['title', 'photo'],
}

const list = (value: unknown): any[] => (Array.isArray(value) ? value : [])

/** An uploaded picture. The website's own photos keep their file; uploads use the 1600px version when there is one. */
function image(doc: unknown): Image | null {
  if (!doc || typeof doc !== 'object') return null
  const d = doc as Doc
  if (d.originalAsset) return { alt: d.alt ?? '', originalAsset: d.originalAsset, width: d.width, height: d.height }
  const file = d.sizes?.lg?.url ? d.sizes.lg : d
  return file.url ? { alt: d.alt ?? '', url: file.url, width: file.width, height: file.height } : null
}

/**
 * Everything the page needs. Visitors get published content with the permission rules applied;
 * a signed-in team member previewing gets the latest drafts.
 */
export async function readContent(payload: Payload, { draft = false, user }: ReadOptions = {}): Promise<SiteContent> {
  const as = draft ? { draft: true, user: user as never, overrideAccess: false } : { overrideAccess: false }
  let latest = ''
  const note = (doc: Doc) => {
    if (typeof doc.updatedAt === 'string' && doc.updatedAt > latest) latest = doc.updatedAt
    return doc
  }
  const entries = async (collection: string): Promise<Doc[]> => {
    const found = await payload.find({ collection: collection as never, sort: 'order', depth: 1, limit: 100, ...as })
    return (found.docs as unknown as Doc[]).map(note).filter((doc) => NEEDS[collection].every((field) => doc[field]))
  }
  const page = async (slug: string): Promise<Doc> => note((await payload.findGlobal({ slug: slug as never, depth: 1, ...as })) as unknown as Doc)

  const [site, navigation, links, home, profile, fieldsPage, mediaPage, writingPage, workPage, knowPage, headings, engage] = await Promise.all(
    ['site', 'navigation', 'links', 'home', 'profile', 'page-fields', 'page-media', 'page-writing', 'page-work', 'page-know', 'headings', 'engage'].map(page),
  )
  if (!home.name || !site.whatsapp || !engage.consult?.header) throw new Error('Studio content not imported yet')
  const [testimonials, books, ventures, press, essays, gallery] = await Promise.all(
    ['testimonials', 'books', 'ventures', 'press', 'essays', 'gallery'].map(entries),
  )

  return {
    modified: latest.slice(0, 10) || new Date().toISOString().slice(0, 10),
    site: { ...site, shareImage: image(site.shareImage) },
    navigation: { ...navigation, items: list(navigation.items) },
    links: { ...links, socials: list(links.socials), media: list(links.media), writing: list(links.writing) },
    home: {
      ...home,
      headline: list(home.headline),
      portrait: image(home.portrait),
      actions: list(home.actions),
      roles: { ...home.roles, items: list(home.roles?.items) },
      mirror: { ...home.mirror, items: list(home.mirror?.items) },
      band: list(home.band),
    },
    profile: { ...profile, paragraphs: list(profile.paragraphs), values: list(profile.values), photo: image(profile.photo) },
    fieldsPage: { ...fieldsPage, items: list(fieldsPage.items) },
    mediaPage: { ...mediaPage, photo: image(mediaPage.photo) },
    writingPage: { ...writingPage, beliefs: list(writingPage.beliefs) },
    workPage: { ...workPage, panels: list(workPage.panels) },
    knowPage: { ...knowPage, photo: image(knowPage.photo) },
    headings,
    engage,
    testimonials,
    books: books.map((b) => ({ ...b, cover: image(b.cover), links: list(b.links) })),
    ventures: ventures.map((v) => ({ ...v, logo: image(v.logo) })),
    press,
    essays,
    gallery: gallery.map((g) => ({ ...g, photo: image(g.photo), type: g.type ?? '', place: g.place ?? '' })),
  } as unknown as SiteContent
}

/**
 * Kept per deployment: the cache outlives deploys, and a deploy can change content through a migration,
 * which no Studio save announces. A new deployment therefore reads the database afresh.
 */
const published = unstable_cache(
  async () => readContent(await getPayload({ config })),
  ['site-content', process.env.VERCEL_DEPLOYMENT_ID ?? 'local'],
  { tags: [CMS_TAG], revalidate: 3600 },
)

export async function loadContent(options?: ReadOptions): Promise<SiteContent> {
  return options?.draft ? readContent(await getPayload({ config }), options) : published()
}
