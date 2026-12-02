import { readFileSync } from 'node:fs'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import config from '../src/payload.config'
import { seedContent } from '../src/seed/content'
import { GLOBALS, runSeed } from '../src/seed/run'
import { readContent } from '../src/site/data'
import { renderHome } from '../src/site/page'
import type { Image } from '../src/site/types'
import { outline } from './outline'

const revalidateTag = vi.fn()
vi.mock('next/cache', () => ({ revalidateTag: (...args: unknown[]) => revalidateTag(...args), unstable_cache: (fn: unknown) => fn }))

describe.skipIf(!process.env.DATABASE_URL)('reading the Studio', () => {
  let payload: Payload

  /** Other tests edit the content, so put the imported website back first. */
  beforeAll(async () => {
    payload = await getPayload({ config })
    for (const slug of ['testimonials', 'books', 'ventures', 'press', 'essays', 'gallery', 'media'])
      await payload.delete({ collection: slug as never, where: { id: { exists: true } } })
    await runSeed(payload)
    const withIds = async (value: unknown): Promise<unknown> => {
      if (value && typeof value === 'object' && 'originalAsset' in value) {
        const found = await payload.find({ collection: 'media', where: { originalAsset: { equals: (value as Image).originalAsset } }, limit: 1, depth: 0 })
        return found.docs[0].id
      }
      if (Array.isArray(value)) return Promise.all(value.map(withIds))
      if (value && typeof value === 'object') return Object.fromEntries(await Promise.all(Object.entries(value).map(async ([k, v]) => [k, await withIds(v)])))
      return value
    }
    for (const [slug, key] of GLOBALS)
      await payload.updateGlobal({ slug: slug as never, data: { ...((await withIds(seedContent[key])) as object), _status: 'published' } as never })
  }, 180_000)

  it('builds today’s page from what was imported', async () => {
    const content = await readContent(payload)
    // the day shown to search engines is the day of the last edit
    expect(content.modified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(outline(renderHome({ ...content, modified: seedContent.modified }))).toEqual(outline(readFileSync('tests/fixtures/live-index.html', 'utf8')))
  })

  it('keeps drafts away from visitors and shows them in a preview', async () => {
    await payload.updateGlobal({ slug: 'home' as never, data: { tagline: 'Draft tagline', _status: 'draft' } as never, draft: true })
    const [quote] = (await payload.find({ collection: 'testimonials' as never, limit: 1, sort: 'order' })).docs as unknown as { id: number }[]
    await payload.update({ collection: 'testimonials' as never, id: quote.id, data: { quote: 'Draft words', _status: 'draft' } as never, draft: true })
    const seen = await readContent(payload)
    expect(seen.home.tagline).toBe('The Clarity Architect')
    expect(seen.testimonials[0].quote).not.toBe('Draft words')
    const preview = await readContent(payload, { draft: true, user: { id: 1, collection: 'users', roles: ['admin'] } })
    expect(preview.home.tagline).toBe('Draft tagline')
    expect(preview.testimonials[0].quote).toBe('Draft words')
  })

  it('refreshes the website after a publish', async () => {
    revalidateTag.mockClear()
    await payload.updateGlobal({ slug: 'headings' as never, data: { footerLine: 'New footer.', _status: 'published' } as never })
    expect(revalidateTag).toHaveBeenCalledWith('cms', { expire: 0 })
    expect((await readContent(payload)).headings.footerLine).toBe('New footer.')
  })

  it('refuses to build a page from an empty Studio', async () => {
    const empty = { find: async () => ({ docs: [] }), findGlobal: async () => ({}) } as unknown as Payload
    await expect(readContent(empty)).rejects.toThrow('not imported')
  })
})
