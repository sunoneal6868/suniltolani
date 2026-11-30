import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { GET } from '../src/app/(site)/route'

const fixture = readFileSync('tests/fixtures/live-index.html', 'utf8')

describe('home page', () => {
  it('serves the current site', async () => {
    const res = await GET()
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toMatch(/^text\/html/)
    expect(await res.text()).toBe(fixture)
  })

  it('has every local file the page asks for', () => {
    const wanted = [...fixture.matchAll(/(?:src|href)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((u) => !/^(https?:|#|mailto:|tel:|data:)/.test(u))
      .map((u) => u.split(/[?#]/)[0].replace(/^\//, ''))
      .filter(Boolean)
    expect(wanted.length).toBeGreaterThan(10)
    expect(wanted.filter((u) => !existsSync(`public/${u}`))).toEqual([])
  })
})
