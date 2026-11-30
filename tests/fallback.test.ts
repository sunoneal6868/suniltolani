import { describe, expect, it, vi } from 'vitest'

import { GET } from '../src/app/(site)/route'
import { seedContent } from '../src/seed/content'
import { loadContent } from '../src/site/data'
import { renderHome } from '../src/site/page'
import { snapshot } from '../src/site/snapshot'

vi.mock('../src/site/data', () => ({ loadContent: vi.fn() }))

describe('visiting the website', () => {
  it('shows the Studio content, never older than a minute', async () => {
    const content = structuredClone(seedContent)
    content.home.tagline = 'Fresh from the Studio'
    vi.mocked(loadContent).mockResolvedValueOnce(content)
    const res = await GET()
    expect(res.status).toBe(200)
    // fresh for 30s, and an older copy may only be served for 30s more while the next one is made
    const cache = res.headers.get('cache-control') ?? ''
    const kept = Number(cache.match(/s-maxage=(\d+)/)?.[1]) + Number(cache.match(/stale-while-revalidate=(\d+)/)?.[1])
    expect(kept).toBeLessThanOrEqual(60)
    expect(await res.text()).toContain('Fresh from the Studio')
  })

  it('shows the last known website when the database cannot be reached', async () => {
    vi.spyOn(console, 'error').mockImplementationOnce(() => {})
    vi.mocked(loadContent).mockRejectedValueOnce(new Error('database down'))
    const res = await GET()
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toContain('s-maxage=30')
    expect(await res.text()).toBe(renderHome(snapshot))
  })
})
