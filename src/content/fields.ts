import type { CollectionConfig, Field, GlobalConfig } from 'payload'

import { admins, editors, publishedOrTeam } from '../access/roles'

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
export const list = (name: string, label: string, fields: Field[], rows?: { min?: number; max?: number }): Field => ({
  name,
  label,
  type: 'array',
  fields,
  minRows: rows?.min,
  maxRows: rows?.max,
})
export const group = (name: string, label: string, fields: Field[]): Field => ({ name, label, type: 'group', fields })
export const link = (name: string, label: string): Field => group(name, label, [text('label', 'Tulisan yang tampil', 60), text('url', 'Alamat link', 600)])
export const links = (name: string, label: string): Field => list(name, label, [text('label', 'Tulisan yang tampil', 60), text('url', 'Alamat link', 600)])
export const titled = (name: string, label: string, rows?: { min?: number; max?: number }): Field =>
  list(name, label, [text('title', 'Judul', 60), long('text', 'Teks', 300)], rows)

const emphasis = 'Apit kata dengan *bintang* supaya tampil miring.'
export const withEmphasis = (field: Field): Field => ({ ...field, admin: { description: emphasis } }) as Field

const drafts = { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 30 }
const access = { read: publishedOrTeam, readVersions: editors, create: editors, update: editors, delete: admins }

export const contentCollection = (
  slug: string,
  labels: { singular: string; plural: string },
  useAsTitle: string,
  fields: Field[],
): CollectionConfig => ({
  slug,
  labels,
  admin: { useAsTitle, group: 'Koleksi', hideAPIURL: true },
  access,
  versions: drafts,
  defaultSort: 'order',
  fields: [...fields, { name: 'order', label: 'Urutan', type: 'number', defaultValue: 10, admin: { position: 'sidebar', description: 'Angka kecil tampil lebih dulu.' } }],
})

export const contentGlobal = (group: 'Halaman' | 'Link' | 'Pengaturan', slug: string, label: string, fields: Field[], description?: string): GlobalConfig => ({
  slug,
  label,
  admin: { group, hideAPIURL: true, description },
  access: { read: publishedOrTeam, readVersions: editors, update: editors },
  versions: { drafts: { autosave: { interval: 1500 } }, max: 30 },
  fields,
})
