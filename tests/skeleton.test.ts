import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderHome } from '../src/site/page'

/** Built by the app itself rather than kept as files. */
const routes = ['llms.txt', 'sitemap.xml', 'how-can-i-help', 'my-journey', 'id', 'id/how-can-i-help', 'id/my-journey', 'gallery', 'id/gallery', 'privacy-policy', 'id/privacy-policy']

describe('home page', () => {
  it('has every local file the page asks for', () => {
    const wanted = [...renderHome(seedContent).matchAll(/(?:src|href)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((u) => !/^(https?:|#|mailto:|tel:|data:)/.test(u))
      .map((u) => u.split(/[?#]/)[0].replace(/^\//, ''))
      .filter((u) => u && !routes.includes(u))
    expect(wanted.length).toBeGreaterThan(10)
    expect(wanted.filter((u) => !existsSync(`public/${u}`))).toEqual([])
  })
})
