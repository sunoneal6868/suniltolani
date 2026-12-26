import type { CollectionConfig, Field, GlobalConfig } from 'payload'

import { admins, editors, publishedOrTeam } from '../access/roles'
import { previewUrl } from '../studio/siteMap'

/** Short builders so every collection and global reads the same way. */
export const text = (name: string, label: string, maxLength?: number, required = true): Field => ({ name, label, type: 'text', required, maxLength })
export const long = (name: string, label: string, maxLength?: number, required = true): Field => ({ name, label, type: 'textarea', required, maxLength })
export const photo = (name: string, label: string, required = true, description?: string): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  required,
  admin: { description },
})
/** Presentation only: rows and unnamed tabs never change what is stored. */
export const row = (...fields: Field[]): Field => ({ type: 'row', fields })
export const wide = (field: Field, width: string): Field => ({ ...field, admin: { ...(field as { admin?: object }).admin, width } }) as Field
export const tabs = (...entries: [string, Field[]][]): Field => ({ type: 'tabs', tabs: entries.map(([label, fields]) => ({ label, fields })) })

/** A list opens as one line per row, named after what is in it. `item` is the word on the add button. */
export const list = (name: string, label: string, item: string, fields: Field[], rows?: { min?: number; max?: number }): Field => ({
  name,
  label,
  type: 'array',
  labels: { singular: item, plural: item },
  admin: { initCollapsed: true, components: { RowLabel: '/components/studio/RowLabel#RowLabel' } },
  fields,
  minRows: rows?.min,
  maxRows: rows?.max,
})
export const group = (name: string, label: string, fields: Field[]): Field => ({ name, label, type: 'group', fields })
const linkFields = (): Field[] => [row(wide(text('label', 'Tulisan yang tampil', 60), '35%'), wide(text('url', 'Alamat link', 600), '65%'))]
export const link = (name: string, label: string): Field => group(name, label, linkFields())
export const links = (name: string, label: string): Field => list(name, label, 'Link', linkFields())
export const titled = (name: string, label: string, item: string, bounds?: { min?: number; max?: number }): Field =>
  list(name, label, item, [text('title', 'Judul', 60), long('text', 'Teks', 300)], bounds)

const emphasis = 'Apit kata dengan *bintang* supaya tampil miring.'
export const withEmphasis = (field: Field): Field => ({ ...field, admin: { description: emphasis } }) as Field

/**
 * A field the current design no longer shows. It stays in the database with its text, but the form leaves it out,
 * and a new entry does not ask for it.
 */
export const unused = (...fields: Field[]): Field[] =>
  fields.map((field) => ({ ...field, admin: { ...(field as { admin?: object }).admin, hidden: true }, ...('name' in field ? { validate: () => true } : {}) }) as Field)

const drafts = { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 30 }

/** The page as visitors will see it, drafts included, beside the form. Signed-in only. */
const preview = (slug: string) => ({
  livePreview: {
    url: previewUrl(slug),
    openByDefault: true,
    breakpoints: [
      { label: 'HP', name: 'mobile', width: 390, height: 844 },
      { label: 'Tablet', name: 'tablet', width: 820, height: 1180 },
      { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
    ],
  },
  preview: () => previewUrl(slug),
})
const access = { read: publishedOrTeam, readVersions: editors, create: editors, update: editors, delete: admins }

export const contentCollection = (
  slug: string,
  labels: { singular: string; plural: string },
  useAsTitle: string,
  options: { about: string; columns: string[] },
  fields: Field[],
): CollectionConfig => ({
  slug,
  labels,
  admin: { useAsTitle, group: 'Koleksi', hideAPIURL: true, description: options.about, defaultColumns: [...options.columns, '_status', 'order'], ...preview(slug) },
  access,
  versions: drafts,
  defaultSort: 'order',
  fields: [...fields, { name: 'order', label: 'Urutan', type: 'number', defaultValue: 10, admin: { position: 'sidebar', description: 'Angka kecil tampil lebih dulu.' } }],
})

export const contentGlobal = (group: 'Halaman' | 'Link' | 'Pengaturan', slug: string, label: string, fields: Field[], description?: string, hidden = false): GlobalConfig => ({
  slug,
  label,
  admin: { group, hideAPIURL: true, hidden, description, ...preview(slug) },
  access: { read: publishedOrTeam, readVersions: editors, update: editors },
  versions: { drafts: { autosave: { interval: 1500 } }, max: 30 },
  fields,
})
