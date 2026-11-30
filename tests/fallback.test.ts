import { describe, expect, it, vi } from 'vitest'

import { GET } from '../src/app/(site)/route'
import { seedContent } from '../src/seed/content'
import { loadContent } from '../src/site/data'
import { renderHome } from '../src/site/page'
import { snapshot } from '../src/site/snapshot'

vi.mock('../src/site/data', () => ({ loadContent: vi.fn() }))

describe('visiting the website', () => {
  it('shows the Studio content and lets the network keep it for a minute', async () => {
    const content = structuredClone(seedContent)
    content.home.tagline = 'Fresh from the Studio'
    vi.mocked(loadContent).mockResolvedValueOnce(content)
    const res = await GET()
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toContain('s-maxage=60, stale-while-revalidate=86400')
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
