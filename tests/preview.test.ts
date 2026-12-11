import { readFileSync } from 'node:fs'
import vm from 'node:vm'

import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import { GET as preview } from '../src/app/(site)/preview/route'
import { GET as site } from '../src/app/(site)/route'
import config from '../src/payload.config'
import { runSeed } from '../src/seed/run'

vi.mock('next/cache', () => ({ revalidateTag: () => {}, unstable_cache: (fn: unknown) => fn }))

const CONTENT = ['testimonials', 'books', 'ventures', 'gallery', 'press', 'essays']

describe('Live Preview in the Studio', () => {
  it('is on for every page and list, at phone, tablet and desktop width', async () => {
    const c = await config
    // invoices and pre-assessments are not shown on the website, so they have no preview
    const items = [...c.globals.filter((g) => g.admin?.group !== 'Klien'), ...c.collections.filter((x) => CONTENT.includes(x.slug))]
    expect(items).toHaveLength(12 + CONTENT.length)
    for (const item of items) {
      const live = item.admin?.livePreview
      expect([item.slug, typeof live?.url === 'function' ? await live.url({} as never) : live?.url]).toEqual([item.slug, '/preview'])
      expect([item.slug, live?.breakpoints?.map((b) => b.width)]).toEqual([item.slug, [390, 820, 1440]])
    }
  })
})

describe('the preview page script', () => {
  it('tells the Studio it is ready, otherwise edits never reach it', () => {
    const posted: unknown[] = []
    const page: Record<string, unknown> = {
      location: { origin: 'https://studio.test', reload() {} },
      addEventListener() {},
      sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
      scrollY: 0,
      scrollTo() {},
      document: { createElement: () => ({ style: {}, setAttribute() {} }), body: { appendChild() {} } },
      setTimeout,
      clearTimeout,
    }
    page.window = page
    page.parent = { postMessage: (message: unknown, origin: string) => posted.push([message, origin]) }
    vm.runInNewContext(readFileSync('public/preview.js', 'utf8'), page)
    expect(posted).toEqual([[{ type: 'payload-live-preview', ready: true }, 'https://studio.test']])
  })
})

describe.skipIf(!process.env.DATABASE_URL)('the draft preview page', () => {
  let payload: Payload
  let token = ''
  const email = 'preview-tester@example.test'
  const published = 'The Clarity Architect'
  const draft = 'Draft only, not for visitors'

  beforeAll(async () => {
    payload = await getPayload({ config })
    await runSeed(payload)
    await payload.delete({ collection: 'users', where: { email: { equals: email } } })
    await payload.create({ collection: 'users', data: { name: 'Tester', email, password: 'a-long-test-password-123', roles: ['editor'] } as never })
    token = (await payload.login({ collection: 'users', data: { email, password: 'a-long-test-password-123' } })).token!
    await payload.updateGlobal({ slug: 'home' as never, data: { tagline: published, _status: 'published' } as never })
    await payload.updateGlobal({ slug: 'home' as never, data: { tagline: draft, _status: 'draft' } as never, draft: true })
  }, 180_000)

  afterAll(async () => {
    await payload.updateGlobal({ slug: 'home' as never, data: { tagline: published, _status: 'published' } as never })
    await payload.delete({ collection: 'users', where: { email: { equals: email } } })
  })

  const ask = (auth?: string) => preview(new Request('http://localhost/preview', { headers: auth ? { Authorization: `JWT ${auth}` } : {} }))

  it('refuses visitors who are not signed in', async () => {
    const res = await ask()
    expect(res.status).toBe(401)
    expect(res.headers.get('x-robots-tag')).toBe('noindex, nofollow')
    expect(await res.text()).not.toContain(draft)
  })

  it('shows the draft to a signed-in editor, never cached or indexed', async () => {
    const res = await ask(token)
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toBe('private, no-store')
    expect(res.headers.get('x-robots-tag')).toBe('noindex, nofollow')
    const page = await res.text()
    expect(page).toContain(draft)
    // reloads itself when the Studio saves, and says it is a preview
    expect(page).toContain('<script src="preview.js')
  })

  it('keeps showing the published words on the public page', async () => {
    const page = await (await site()).text()
    expect(page).toContain(published)
    expect(page).not.toContain(draft)
  })

  it('refuses to publish text longer than the design allows', async () => {
    // drafts save as you type; the limit stops it at Publish, before any visitor sees it
    await expect(payload.updateGlobal({ slug: 'home' as never, data: { heroWord: 'x'.repeat(21), _status: 'published' } as never })).rejects.toThrow('Tulisan besar')
    expect(((await payload.findGlobal({ slug: 'home' as never })) as unknown as { heroWord: string }).heroWord).toBe('Clarity Architect')
  })
})
