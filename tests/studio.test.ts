import { describe, expect, it } from 'vitest'

import config from '../src/payload.config'
import { MODULES } from '../src/studio/modules'

describe('Studio modules', () => {
  it('groups the menu the way the owner asked', () => {
    expect(MODULES.map((m) => m.group)).toEqual(['Halaman', 'Koleksi', 'Gambar', 'Link', 'Klien', 'Pengaturan'])
  })

  it('has one card for every page and collection an editor can open', async () => {
    const c = await config
    const editable = [
      ...c.collections.filter((x) => !x.admin?.hidden && !x.slug.startsWith('payload-')).map((x) => `collections/${x.slug}`),
      ...c.globals.map((g) => `globals/${g.slug}`),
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
    const pages = c.globals.filter((g) => g.admin?.group === 'Halaman').map((g) => g.label)
    expect(pages).toEqual(['Beranda', 'Profil', 'Fields', 'Media', 'Tulisan', 'Ajakan kerja sama', 'Get to know me', 'Judul section', 'Form'])
    expect(c.globals.filter((g) => g.admin?.group === 'Link').map((g) => g.label)).toEqual(['Menu', 'Sosial media & link tombol'])
  })
})
