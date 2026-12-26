import type { Field } from 'payload'
import { describe, expect, it } from 'vitest'

import config from '../src/payload.config'
import { ICONS, navIconCss } from '../src/studio/icons'
import { MODULES } from '../src/studio/modules'
import { rowTitle } from '../src/studio/rowTitle'

type Found = { path: string; field: Field }

function walk(fields: Field[], prefix = ''): Found[] {
  return fields.flatMap((field): Found[] => {
    if (field.type === 'tabs') return field.tabs.flatMap((tab) => walk(tab.fields as Field[], 'name' in tab && tab.name ? `${prefix}${tab.name}.` : prefix))
    if (field.type === 'row' || field.type === 'collapsible') return walk(field.fields, prefix)
    if (!('name' in field)) return []
    const own = { path: prefix + field.name, field }
    return 'fields' in field ? [own, ...walk(field.fields, `${own.path}.`)] : [own]
  })
}

const content = ['testimonials', 'books', 'ventures', 'gallery', 'press', 'essays']

describe('row names', () => {
  it('shows what is in the row instead of a number', () => {
    expect(rowTitle({ title: 'Technology', text: 'Digital transformation' }, 1)).toBe('Technology')
    expect(rowTitle({ label: 'Instagram', url: 'https://instagram.com/x' }, 1)).toBe('Instagram')
    expect(rowTitle({ text: 'or *speak.*' }, 3)).toBe('or speak.')
  })

  it('shortens long text and numbers an empty row', () => {
    const long = rowTitle({ text: 'a'.repeat(120) }, 1)
    expect(long).toHaveLength(60)
    expect(long.endsWith('…')).toBe(true)
    expect(rowTitle({ title: '   ' }, 2)).toBe('Baris 2')
    expect(rowTitle(undefined, 4)).toBe('Baris 4')
  })

  it('is used by every list an editor opens, closed at first and with an Indonesian add button', async () => {
    const c = await config
    // the website's own pages; the client pages (invoices, pre-assessments) are tools, not website text
    const owned = [...c.collections.filter((x) => content.includes(x.slug)), ...c.globals.filter((g) => g.admin?.group !== 'Klien')]
    const arrays = owned.flatMap((item) => walk(item.fields).filter((f) => f.field.type === 'array').map((f) => ({ at: `${item.slug}.${f.path}`, field: f.field as Extract<Field, { type: 'array' }> })))
    expect(arrays.length).toBeGreaterThan(8)
    const words = ['Baris', 'Tombol', 'Peran', 'Kalimat', 'Paragraf', 'Nilai', 'Bidang', 'Panel', 'Link', 'Menu']
    for (const { at, field } of arrays) {
      expect([at, field.admin?.initCollapsed]).toEqual([at, true])
      expect([at, field.admin?.components?.RowLabel]).toEqual([at, '/components/studio/RowLabel#RowLabel'])
      expect(words, at).toContain((field.labels as { singular?: string } | undefined)?.singular)
    }
  })
})

describe('menu icons', () => {
  it('gives every menu item its own icon', () => {
    const css = navIconCss()
    for (const card of MODULES.flatMap((m) => m.cards)) {
      const [kind, slug] = card.path.split('/')
      expect(ICONS[card.path], card.path).toBeTruthy()
      expect(css).toContain(`#nav-${kind === 'globals' ? 'global-' : ''}${slug}{--icon:url(`)
    }
  })
})

describe('long pages', () => {
  it('shows only what the home page still uses, without changing what is stored', async () => {
    const home = (await config).globals.find((g) => g.slug === 'home')!
    const shown = walk(home.fields.filter((f) => !(f.admin as { hidden?: boolean } | undefined)?.hidden)).map((f) => f.path).filter((p) => ['name', 'tagline', 'portrait', 'headline', 'intro'].includes(p))
    expect(shown.sort()).toEqual(['name', 'portrait', 'tagline'])
    const names = walk(home.fields).map((f) => f.path).filter((p) => !p.includes('.') && !['updatedAt', 'createdAt', 'globalType', '_status'].includes(p))
    expect(names.sort()).toEqual(['actions', 'badge', 'band', 'headline', 'heroWord', 'intro', 'mirror', 'name', 'opening', 'portrait', 'proof', 'roles', 'tagline'])
  })
})
