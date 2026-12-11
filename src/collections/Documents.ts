import type {
  CollectionAfterChangeHook,
  CollectionBeforeChangeHook,
  CollectionBeforeDeleteHook,
  CollectionBeforeValidateHook,
  CollectionConfig,
  Endpoint,
  PayloadRequest,
} from 'payload'
import { APIError } from 'payload'

import { admins, hasRole } from '../access/roles'
import { ensureAssessment } from '../assessment/ensure'
import { buildDocumentPdf, type DocumentForPdf, type Profile } from '../billing/pdf'
import { SERVICES, templateFor } from '../billing/services'
import { parseShareToken, shareSecretReady, shareToken } from '../billing/share'
import { emailKey, phoneKey } from './BillingClients'

type Rec = Record<string, unknown>

/** When an invoice for Life, Business or Hypnotherapy is saved as Paid, its pre-assessment link is made right away. */
const autoAssessment: CollectionAfterChangeHook = async ({ doc, req }) => {
  const invoice = doc as unknown as Rec
  if (invoice.type !== 'invoice' || invoice.status !== 'paid' || !templateFor(invoice.serviceType)) return doc
  try {
    await ensureAssessment(req, invoice)
  } catch (error) {
    req.payload.logger.error({ err: error, msg: 'Could not create the pre-assessment link for a paid invoice' })
  }
  return doc
}

/** A relationship value is an id, or the populated document when it was already read with depth. */
const refId = (value: unknown): string => {
  if (value && typeof value === 'object') return String((value as { id?: unknown }).id ?? '')
  return value ? String(value) : ''
}

/** Picking a saved client fills the client details (checked before validation, so the name is there). */
const fillPickedClient: CollectionBeforeValidateHook = async ({ data, req, originalDoc }) => {
  const doc = (data ?? {}) as Rec
  const newRef = refId(doc.clientRef)
  doc.clientRef = newRef && !Number.isNaN(Number(newRef)) ? Number(newRef) : null
  const oldRef = refId((originalDoc as Rec | undefined)?.clientRef)
  if (!newRef || newRef === oldRef) return data
  const picked = (await req.payload
    .findByID({ collection: 'billing-clients', id: newRef, depth: 0, overrideAccess: true, req })
    .catch(() => null)) as Rec | null
  if (!picked) return data
  doc.client = {
    name: String(picked.name ?? ''),
    company: String(picked.company ?? ''),
    email: String(picked.email ?? ''),
    phone: String(picked.phone ?? ''),
    address: String(picked.address ?? ''),
  }
  return data
}

/** A typed client with no saved link is matched by WhatsApp or email, or saved as a new client. */
const saveTypedClient: CollectionBeforeChangeHook = async ({ data, req }) => {
  const doc = data as Rec
  if (doc.clientRef) return data
  const client = (doc.client ?? {}) as Rec
  const name = String(client.name ?? '').trim()
  if (!name) return data
  const phone = phoneKey(client.phone)
  const email = emailKey(client.email)
  if (phone || email) {
    const known = await req.payload.find({ collection: 'billing-clients', pagination: false, depth: 0, overrideAccess: true, req })
    const match = known.docs.find((c) => (phone && phoneKey(c.phone) === phone) || (email && emailKey(c.email) === email))
    if (match) {
      doc.clientRef = match.id
      return data
    }
  }
  const created = await req.payload.create({
    collection: 'billing-clients',
    data: { name, company: String(client.company ?? ''), phone: String(client.phone ?? ''), email: String(client.email ?? ''), address: String(client.address ?? '') },
    overrideAccess: true,
    req,
  })
  doc.clientRef = created.id
  return data
}

/** An invoice with a pre-assessment cannot be deleted: the pre-assessment keeps the client's answers and the link. */
const guardDelete: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const linked = await req.payload.find({ collection: 'pre-assessments', where: { invoice: { equals: id as number } }, limit: 1, depth: 0, overrideAccess: true, req })
  if (linked.totalDocs > 0) {
    throw new APIError('Invoice ini punya pre-assessment. Hapus pre-assessment-nya dulu, lalu hapus invoice ini.', 400)
  }
}

const prefixOf = (type: string) => (type === 'invoice' ? 'INV' : 'QT')

/** Next number for this type and year, e.g. INV-2026-0007. */
const nextNumber = async (req: PayloadRequest, type: string, year: number) => {
  const prefix = `${prefixOf(type)}-${year}-`
  const last = await req.payload.find({ collection: 'documents', where: { number: { like: prefix } }, sort: '-number', limit: 1, depth: 0, overrideAccess: true, req })
  const current = Number(String((last.docs[0] as { number?: string } | undefined)?.number ?? '').split('-').pop()) || 0
  return `${prefix}${String(current + 1).padStart(4, '0')}`
}

/** Line amounts, discount, tax and total from the lines. Shared with the tests. */
export const totals = (doc: Rec) => {
  const useQuantity = Boolean(doc.useQuantity)
  const items = ((doc.items as Rec[] | undefined) ?? []).map((item) => ({
    ...item,
    amount: useQuantity ? Math.round((Number(item.quantity) || 0) * (Number(item.unitPrice) || 0)) : Math.round(Number(item.amount) || 0),
  }))
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
  const discount = Math.min(Math.max(Math.round(Number(doc.discount) || 0), 0), subtotal)
  const taxable = subtotal - discount
  const tax = doc.tax as { enabled?: boolean; ratePercent?: number } | undefined
  const taxAmount = tax?.enabled ? Math.round((taxable * (Number(tax.ratePercent) || 0)) / 100) : 0
  return { items, subtotal, discount, taxAmount, total: taxable + taxAmount }
}

/** Fills the number on create and recalculates line amounts and totals on every save. */
const prepare: CollectionBeforeChangeHook = async ({ data, req, operation, originalDoc }) => {
  const doc = data as Rec
  // A free session package is always one session, unless the invoice was already free.
  const pkg = doc.pkg as Rec | undefined
  const wasFree = ((originalDoc as Rec | undefined)?.pkg as Rec | undefined)?.category === 'free'
  if (pkg?.category === 'free' && !wasFree) pkg.sessionCount = 1
  if (operation === 'create' && !doc.number) {
    doc.number = await nextNumber(req, String(doc.type ?? 'quotation'), new Date(String(doc.date ?? Date.now())).getFullYear())
  }
  Object.assign(doc, totals(doc))
  return doc as typeof data
}

const json = (body: unknown, status = 200) => Response.json(body, { status })

/** Builds the PDF for one document from its current saved data. */
const renderPdf = async (req: PayloadRequest, id: string) => {
  const doc = (await req.payload.findByID({ collection: 'documents', id, depth: 0, overrideAccess: true, req }).catch(() => null)) as (DocumentForPdf & { number?: string }) | null
  if (!doc) return null
  const profile = (await req.payload.findGlobal({ slug: 'billing-profile', depth: 0, overrideAccess: true, req })) as Profile
  return { doc, pdf: await buildDocumentPdf(doc, profile) }
}

const pdfHeaders = (filename: string) => ({
  'Content-Type': 'application/pdf',
  'Content-Disposition': `attachment; filename="${filename.replace(/[^A-Za-z0-9_-]/g, '')}.pdf"`,
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
})

/** GET /api/documents/:id/pdf: admins only, made on demand, downloaded as a file. */
const pdfEndpoint: Endpoint = {
  path: '/:id/pdf',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user, 'admin')) return json({ error: 'Forbidden' }, 403)
    const result = await renderPdf(req, String(req.routeParams?.id ?? ''))
    if (!result) return json({ error: 'Not found' }, 404)
    return new Response(new Uint8Array(result.pdf), { headers: pdfHeaders(result.doc.number ?? 'document') })
  },
}

/** GET /api/documents/:id/share-link: admins only. Returns the public link to send on WhatsApp. */
const shareLinkEndpoint: Endpoint = {
  path: '/:id/share-link',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user, 'admin')) return json({ error: 'Forbidden' }, 403)
    if (!shareSecretReady()) return json({ error: 'Link belum bisa dibuat di server ini.' }, 503)
    const doc = await req.payload.findByID({ collection: 'documents', id: String(req.routeParams?.id ?? ''), depth: 0, overrideAccess: true, req }).catch(() => null)
    if (!doc) return json({ error: 'Not found' }, 404)
    const origin = new URL(req.url ?? '').origin
    return json({ url: `${origin}/api/documents/share/${shareToken(String(doc.id))}` })
  },
}

/** GET /api/documents/share/:token: the PDF for anyone holding the link. Works without signing in. */
const sharePdfEndpoint: Endpoint = {
  path: '/share/:token',
  method: 'get',
  handler: async (req) => {
    const id = parseShareToken(String(req.routeParams?.token ?? ''))
    if (!id || !shareSecretReady()) return json({ error: 'Not found' }, 404)
    const result = await renderPdf(req, id)
    if (!result) return json({ error: 'Not found' }, 404)
    return new Response(new Uint8Array(result.pdf), { headers: pdfHeaders(result.doc.number ?? 'document') })
  },
}

const hasTemplate = (data: Partial<Rec> | undefined) => data?.type === 'invoice' && Boolean(templateFor(data?.serviceType))
const day = { pickerAppearance: 'dayOnly' as const, displayFormat: 'dd MMM yyyy' }

export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: { singular: 'Penawaran atau invoice', plural: 'Penawaran & invoice' },
  admin: {
    group: 'Klien',
    hideAPIURL: true,
    useAsTitle: 'number',
    defaultColumns: ['number', 'type', 'client', 'serviceType', 'status', 'total', 'date'],
    description:
      'Buat penawaran atau invoice, lalu unduh PDF atau salin link-nya untuk WhatsApp. Invoice Life Coaching, Business Coaching dan Sesi Hipnoterapi yang ditandai Lunas otomatis dapat link pre-assessment.',
  },
  access: { read: admins, create: admins, update: admins, delete: admins },
  endpoints: [pdfEndpoint, shareLinkEndpoint, sharePdfEndpoint],
  hooks: {
    beforeValidate: [fillPickedClient],
    beforeChange: [prepare, saveTypedClient],
    beforeDelete: [guardDelete],
    afterChange: [autoAssessment],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Jenis',
          required: true,
          defaultValue: 'invoice',
          options: [
            { label: 'Penawaran', value: 'quotation' },
            { label: 'Invoice', value: 'invoice' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'status',
          type: 'select',
          label: 'Status',
          required: true,
          defaultValue: 'draft',
          admin: { width: '50%', description: 'Diubah manual. Tandai Lunas setelah transfer masuk.' },
          options: [
            { label: 'Draft', value: 'draft' },
            { label: 'Terkirim', value: 'sent' },
            { label: 'Dibayar sebagian', value: 'partially_paid' },
            { label: 'Lunas', value: 'paid' },
            { label: 'Dikembalikan', value: 'refunded' },
            { label: 'Batal', value: 'void' },
            { label: 'Kedaluwarsa', value: 'expired' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'serviceType',
          type: 'select',
          required: true,
          defaultValue: 'life_coaching',
          label: 'Layanan',
          options: SERVICES.map((s) => ({ label: s.value === 'other' ? 'Lainnya (ketik sendiri)' : s.en, value: s.value })),
          admin: { width: '50%', description: 'Life Coaching, Business Coaching dan Sesi Hipnoterapi dapat pre-assessment setelah lunas.' },
        },
        {
          name: 'serviceOther',
          type: 'text',
          label: 'Nama layanan',
          admin: { width: '50%', condition: (data) => data?.serviceType === 'other' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'number', type: 'text', label: 'Nomor', unique: true, admin: { readOnly: true, width: '50%', description: 'Diisi otomatis saat disimpan.' } },
        {
          name: 'language',
          type: 'select',
          label: 'Bahasa PDF',
          defaultValue: 'id',
          options: [
            { label: 'Bahasa Indonesia', value: 'id' },
            { label: 'English', value: 'en' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'date', type: 'date', label: 'Tanggal', required: true, defaultValue: () => new Date().toISOString(), admin: { width: '34%', date: day } },
        {
          name: 'validUntil',
          type: 'date',
          label: 'Berlaku sampai',
          defaultValue: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          admin: { width: '33%', condition: (data) => data?.type === 'quotation', date: day },
        },
        { name: 'dueDate', type: 'date', label: 'Jatuh tempo', admin: { width: '33%', condition: (data) => data?.type === 'invoice', date: day } },
      ],
    },
    {
      name: 'clientRef',
      type: 'relationship',
      relationTo: 'billing-clients',
      label: 'Klien tersimpan',
      admin: {
        position: 'sidebar',
        description: 'Opsional. Pilih klien tersimpan untuk mengisi data di bawah. Klien baru tersimpan otomatis saat invoice disimpan.',
      },
    },
    {
      name: 'client',
      type: 'group',
      label: 'Klien',
      fields: [
        { name: 'name', type: 'text', label: 'Nama', required: true },
        { name: 'company', type: 'text', label: 'Perusahaan / brand' },
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'phone', type: 'text', label: 'WhatsApp' },
        { name: 'address', type: 'textarea', label: 'Alamat' },
      ],
    },
    {
      name: 'useQuantity',
      type: 'checkbox',
      defaultValue: false,
      label: 'Pakai jumlah dan harga satuan (produk atau buku)',
      admin: { description: 'Mati untuk layanan: ketik jumlah per baris. Nyala untuk produk: qty x harga satuan dihitung otomatis.' },
    },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      label: 'Rincian',
      labels: { singular: 'Baris', plural: 'Baris' },
      fields: [
        { name: 'description', type: 'text', label: 'Deskripsi', required: true },
        { name: 'quantity', type: 'number', defaultValue: 1, min: 0, label: 'Qty', admin: { condition: (data) => Boolean(data?.useQuantity) } },
        { name: 'unitPrice', type: 'number', min: 0, label: 'Harga satuan (IDR)', admin: { condition: (data) => Boolean(data?.useQuantity) } },
        { name: 'amount', type: 'number', min: 0, label: 'Jumlah (IDR)', admin: { condition: (data) => !data?.useQuantity } },
      ],
    },
    {
      name: 'pkg',
      type: 'group',
      label: 'Paket (untuk pre-assessment)',
      admin: {
        condition: (data) => hasTemplate(data),
        description: 'Isi di invoice Life Coaching, Business Coaching atau Sesi Hipnoterapi. Angka ini masuk ke perjanjian yang ditandatangani klien.',
      },
      fields: [
        {
          name: 'category',
          type: 'select',
          label: 'Kategori',
          defaultValue: 'paid',
          options: [
            { label: 'Berbayar', value: 'paid' },
            { label: 'Sesi gratis (jadi 1 sesi)', value: 'free' },
          ],
          admin: { description: 'Gratis: pakai dengan diskon 100%. Jumlah sesi otomatis jadi 1.' },
        },
        {
          type: 'row',
          fields: [
            { name: 'sessionCount', type: 'number', min: 0, defaultValue: 6, label: 'Jumlah sesi', admin: { width: '33%', description: 'Hipnoterapi biasanya 1 sampai 3 sesi.' } },
            { name: 'sessionDurationMin', type: 'number', min: 0, defaultValue: 60, label: 'Durasi sesi (menit)', admin: { width: '33%' } },
            { name: 'bonusDurationMin', type: 'number', min: 0, defaultValue: 30, label: 'Bonus per sesi (menit)', admin: { width: '34%', description: 'Isi 0 kalau tidak ada.' } },
          ],
        },
        { name: 'programDurationDays', type: 'number', min: 1, defaultValue: 90, label: 'Masa program (hari sejak aktif)' },
      ],
    },
    {
      name: 'discount',
      type: 'number',
      min: 0,
      defaultValue: 0,
      label: 'Diskon (IDR)',
      admin: { description: 'Opsional. Dikurangi sebelum pajak.' },
    },
    {
      name: 'tax',
      type: 'group',
      label: 'Pajak (opsional)',
      fields: [
        { name: 'enabled', type: 'checkbox', defaultValue: false, label: 'Tambah pajak' },
        { name: 'ratePercent', type: 'number', defaultValue: 11, min: 0, max: 100, label: 'Tarif (%)' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'subtotal', type: 'number', label: 'Subtotal', admin: { readOnly: true, width: '33%' } },
        { name: 'taxAmount', type: 'number', label: 'Pajak (IDR)', admin: { readOnly: true, width: '33%' } },
        { name: 'total', type: 'number', label: 'Total (IDR)', admin: { readOnly: true, width: '34%' } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Rekening di invoice ini',
      admin: {
        initCollapsed: true,
        condition: (data) => data?.type === 'invoice',
        description: 'Kosongkan untuk memakai rekening dari Profil invoice. Isi kalau invoice ini perlu rekening lain.',
      },
      fields: [
        {
          name: 'bank',
          type: 'group',
          label: false,
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'bankName', type: 'text', label: 'Bank', admin: { width: '50%' } },
                { name: 'bankBranch', type: 'text', label: 'Cabang', admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'accountName', type: 'text', label: 'Atas nama', admin: { width: '50%' } },
                { name: 'accountNumber', type: 'text', label: 'Nomor rekening', admin: { width: '50%' } },
              ],
            },
          ],
        },
      ],
    },
    { name: 'notes', type: 'textarea', label: 'Catatan (tercetak di PDF)' },
    {
      name: 'terms',
      type: 'textarea',
      label: 'Syarat dan ketentuan (tercetak di PDF)',
      admin: { description: 'Kosongkan untuk memakai syarat bawaan dari Profil invoice.' },
    },
    {
      name: 'actions',
      type: 'ui',
      admin: { components: { Field: '/components/studio/DocumentActions#DocumentActions' } },
    },
  ],
}
