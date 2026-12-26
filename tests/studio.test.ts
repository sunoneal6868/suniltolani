import { describe, expect, it } from 'vitest'

import config from '../src/payload.config'
import { seedContent } from '../src/seed/content'
import { renderJourney } from '../src/site/journey'
import { renderHome } from '../src/site/page'
import { greeting } from '../src/studio/greeting'
import { MODULES } from '../src/studio/modules'
import { SITE_MAP } from '../src/studio/siteMap'

describe('Studio modules', () => {
  it('groups the menu the way the owner asked', () => {
    expect(MODULES.map((m) => m.group)).toEqual(['Halaman', 'Koleksi', 'Gambar', 'Link', 'Klien', 'Pengaturan'])
  })

  it('has one card for every page and collection an editor can open', async () => {
    const c = await config
    const editable = [
      ...c.collections.filter((x) => !x.admin?.hidden && !x.slug.startsWith('payload-')).map((x) => `collections/${x.slug}`),
      ...c.globals.filter((g) => !g.admin?.hidden).map((g) => `globals/${g.slug}`),
    ].sort()
    expect(MODULES.flatMap((m) => m.cards.map((card) => card.path)).sort()).toEqual(editable)
  })

  it('files each page under the same menu group as its card', async () => {
    const c = await config
    for (const m of MODULES)
      for (const card of m.cards) {
        const [kind, slug] = card.path.split('/')
        const item = kind === 'globals' ? c.globals.find((g) => g.slug === slug) : c.collections.find((x) => x.slug === slug)
        expect([card.path, item?.admin?.group]).toEqual([card.path, m.group])
      }
  })

  it('gives each part of the website its own page', async () => {
    const c = await config
    const pages = c.globals.filter((g) => g.admin?.group === 'Halaman' && !g.admin.hidden).map((g) => g.label)
    expect(pages).toEqual(['Beranda', 'Profil', 'Fields', 'Media', 'In Action & kalimat footer', 'Form'])
    expect(c.globals.filter((g) => g.admin?.group === 'Link').map((g) => g.label)).toEqual(['Menu', 'Sosial media & link tombol'])
  })

  it('maps only parts that are on the page, to forms that can be opened', () => {
    const content = structuredClone(seedContent)
    content.headings.inAction.show = true
    content.gallery = [{ photo: content.home.portrait!, title: 'Talk', type: 'Speaking', place: 'Jakarta', order: 1 }]
    const paths = MODULES.flatMap((m) => m.cards.map((card) => card.path))
    for (const [page, render] of [[SITE_MAP[0], renderHome], [SITE_MAP[1], renderJourney]] as const) {
      const html = render(content)
      for (const part of page.parts) {
        expect(paths).toContain(part.path)
        const last = part.at.split(' ').at(-1)!
        const mark = last.startsWith('#') ? `id="${last.slice(1)}"` : new RegExp(`class="[^"]*\\b${last.slice(1)}\\b`)
        if (typeof mark === 'string') expect(html, part.at).toContain(mark)
        else expect(html, part.at).toMatch(mark)
      }
    }
  })

  it('greets by the clock in Jakarta', () => {
    expect(greeting(new Date('2026-12-27T00:00:00Z'))).toBe('Selamat pagi')
    expect(greeting(new Date('2026-12-27T06:00:00Z'))).toBe('Selamat siang')
    expect(greeting(new Date('2026-12-27T10:00:00Z'))).toBe('Selamat sore')
    expect(greeting(new Date('2026-12-26T19:00:00Z'))).toBe('Selamat malam')
  })
})
