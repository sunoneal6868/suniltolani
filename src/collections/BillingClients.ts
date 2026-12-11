import type { CollectionConfig } from 'payload'

import { admins } from '../access/roles'

/** WhatsApp or phone as digits only, with a leading 0 turned into 62. Empty when too short to match on. */
export const phoneKey = (raw: unknown): string => {
  let digits = String(raw ?? '').replace(/\D/g, '')
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`
  return digits.length >= 8 ? digits : ''
}

export const emailKey = (raw: unknown): string => String(raw ?? '').trim().toLowerCase()

/** Clients used on invoices. Saved automatically when an invoice is saved, matched by WhatsApp or email. */
export const BillingClients: CollectionConfig = {
  slug: 'billing-clients',
  labels: { singular: 'Klien', plural: 'Klien' },
  admin: {
    group: 'Klien',
    hideAPIURL: true,
    useAsTitle: 'name',
    defaultColumns: ['name', 'company', 'phone', 'email', 'updatedAt'],
    description:
      'Klien di invoice. Tidak perlu ditambah di sini: klien yang diketik di invoice tersimpan otomatis, dicocokkan dari WhatsApp atau email.',
  },
  access: { read: admins, create: admins, update: admins, delete: admins },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Nama' },
    { name: 'company', type: 'text', label: 'Perusahaan / brand' },
    { name: 'phone', type: 'text', label: 'WhatsApp / telepon' },
    { name: 'email', type: 'email', label: 'Email' },
    { name: 'address', type: 'textarea', label: 'Alamat' },
    {
      name: 'invoices',
      type: 'join',
      collection: 'documents',
      on: 'clientRef',
      label: 'Penawaran dan invoice',
      admin: { description: 'Semua penawaran dan invoice untuk klien ini.' },
    },
  ],
}
