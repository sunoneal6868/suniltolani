import { readFileSync } from 'node:fs'
import path from 'node:path'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import config from '../src/payload.config'
import { seedContent } from '../src/seed/content'
import { runSeed, seedEndpoint } from '../src/seed/run'

const entities: Record<string, string> = { '&rsquo;': '’', '&lsquo;': '‘', '&ldquo;': '“', '&rdquo;': '”', '&amp;': '&', '&#183;': '·', '&quot;': '"', '&#39;': "'" }
const decode = (s: string) => s.replace(/&[#a-z0-9]+;/gi, (e) => entities[e] ?? e)
// the page as it stood before the December 2026 redesign, which showed every word the Studio was seeded with
const source = readFileSync('tests/fixtures/seed-source.html', 'utf8') + readFileSync('tests/fixtures/live-script.js', 'utf8')
const raw = decode(source)
const visible = decode(source.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, ''))

/** Every piece of text in the seed, except file names, fixed choices and machine values. */
const texts = (value: unknown, key = ''): string[] => {
  if (['originalAsset', 'kind', 'look', 'lang', 'date', 'modified'].includes(key)) return []
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap((v) => texts(v, key))
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => texts(v, k))
  return []
}

describe('content taken from the live site', () => {
  it('has what the page shows today', () => {
    expect(seedContent.testimonials).toHaveLength(5)
    expect(seedContent.books).toHaveLength(4)
    expect(seedContent.books.filter((b) => b.featured)).toHaveLength(1)
    expect(seedContent.books.filter((b) => b.links.length === 0)).toHaveLength(1)
    expect(seedContent.ventures.filter((v) => v.kind === 'service')).toHaveLength(2)
    expect(seedContent.ventures.filter((v) => v.kind === 'product')).toHaveLength(3)
    expect(seedContent.press).toHaveLength(5)
    expect(seedContent.essays).toHaveLength(3)
    expect(seedContent.gallery).toHaveLength(0)
    expect(seedContent.headings.inAction.show).toBe(false)
    expect(seedContent.site.whatsapp).toBe('6281218182841')
  })

  it('copies the words exactly, without rewriting any', () => {
    const missing = texts(seedContent)
      .map((t) => t.replace(/\*/g, ''))
      .filter((t) => t && !raw.includes(t) && !visible.includes(t))
    expect(missing).toEqual([])
  })
})

const collections = ['testimonials', 'books', 'ventures', 'press', 'essays', 'gallery', 'media'] as const

describe.skipIf(!process.env.DATABASE_URL)('importing into the Studio', () => {
  let payload: Payload
  let first: { created: number; skipped: number }
  const all = async (slug: string, extra: object = {}) => (await payload.find({ collection: slug as never, limit: 100, ...extra })).docs as unknown as Record<string, unknown>[]
  const global = async (slug: string, extra: object = {}) => (await payload.findGlobal({ slug: slug as never, depth: 1, ...extra })) as unknown as Record<string, any>

  beforeAll(async () => {
    payload = await getPayload({ config })
    for (const slug of collections) await payload.delete({ collection: slug as never, where: { id: { exists: true } } })
    first = await runSeed(payload)
  }, 180_000)

  it('creates every entry and photo', async () => {
    expect((await all('testimonials')).length).toBe(5)
    expect((await all('books')).length).toBe(4)
    expect((await all('ventures')).length).toBe(5)
    expect((await all('press')).length).toBe(5)
    expect((await all('essays')).length).toBe(3)
    const media = await all('media')
    expect(media.length).toBe(12)
    expect(media.every((m) => typeof m.originalAsset === 'string')).toBe(true)
    expect(first.created).toBeGreaterThanOrEqual(5 + 4 + 5 + 5 + 3 + 12 + 12)
    expect((await global('links')).socials).toHaveLength(8)
    expect((await global('page-media')).photo.originalAsset).toBe('bigthinkers-solo.jpg')
    expect((await global('headings')).footerLine).toBe('Question deeply. Live consciously. *Create freely.*')
    const home = await global('home')
    expect(home.headline.map((l: { text: string }) => l.text)).toEqual(['Coaching,', '*consulting and*', 'speaking.'])
    expect(home.portrait.originalAsset).toBe('portrait.jpg')
    expect(home._status).toBe('published')
  })

  it('creates nothing the second time and never overwrites an edit', async () => {
    const [quote] = await all('testimonials')
    await payload.update({ collection: 'testimonials' as never, id: quote.id as number, data: { quote: 'Edited by the owner.' } as never })
    await payload.updateGlobal({ slug: 'headings' as never, data: { footerLine: 'Edited footer.' } as never })
    const again = await runSeed(payload)
    expect(again.created).toBe(0)
    expect((await all('testimonials')).some((t) => t.quote === 'Edited by the owner.')).toBe(true)
    expect((await global('headings')).footerLine).toBe('Edited footer.')
  })

  it('never shows a draft to visitors', async () => {
    await payload.updateGlobal({ slug: 'home' as never, data: { tagline: 'Secret draft', _status: 'draft' } as never, draft: true })
    expect((await global('home', { overrideAccess: false, draft: true })).tagline).not.toBe('Secret draft')
    expect((await global('home', { draft: true })).tagline).toBe('Secret draft')
    expect((await all('testimonials', { overrideAccess: false })).length).toBe(5)
  })

  it('treats a replaced photo as a new one', async () => {
    const [photo] = await all('media', { where: { originalAsset: { equals: 'portrait.jpg' } } })
    await payload.update({ collection: 'media', id: photo.id as number, data: {}, filePath: path.resolve('public/assets/og-image.jpg') })
    const [after] = await all('media', { where: { id: { equals: photo.id } } })
    expect(after.originalAsset ?? null).toBeNull()
  })

  it('lets only an admin start an import', async () => {
    const call = (user: unknown) => seedEndpoint.handler({ user, payload } as never)
    expect((await call(null)).status).toBe(403)
    expect((await call({ roles: ['editor'] })).status).toBe(403)
  })
})
