import { ValidationError, type CollectionAfterChangeHook, type CollectionBeforeChangeHook, type CollectionConfig, type Endpoint, type PayloadRequest } from 'payload'

import { admins, hasRole } from '../access/roles'
import { agreementClauses } from '../assessment/agreement'
import { ensureAssessment, notEligible } from '../assessment/ensure'
import { buildAssessmentText } from '../assessment/export'
import { notifyOwner } from '../assessment/notify'
import { AGREEMENT_VERSION, EXPECTATION_KEYS, PRIVACY_VERSION, SUPPORT_STYLES, TESTIMONIAL_VERSION, TIMEZONES, containsRiskSignal } from '../assessment/questions'
import { buildAssessmentSummaryPdf } from '../assessment/summaryPdf'
import type { Snapshot } from '../assessment/templates'
import { KIND_LABEL, type TemplateKind } from '../billing/services'

const INACTIVE = 'Tautan ini tidak aktif. Silakan hubungi Sunil Tolani.'
const NOT_FOUND = 'Tautan ini tidak ditemukan. Periksa lagi tautannya, atau hubungi Sunil Tolani.'

const json = (body: unknown, status = 200) => Response.json(body, { status })

type Rec = Record<string, unknown>
type Doc = Rec & { id: number | string; code?: string; invoice?: unknown }

const obj = (v: unknown): Rec => (v && typeof v === 'object' ? (v as Rec) : {})
const paramOf = (req: PayloadRequest, name: string) => String((req.routeParams as Rec | undefined)?.[name] ?? '')
const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const now = () => new Date().toISOString()

/** The questions this client was given. Kept on the pre-assessment, so later template edits never change it. */
export const snapshotOf = (doc: Rec): Snapshot => obj(doc.template) as unknown as Snapshot

/** The invoice behind a pre-assessment. */
const invoiceOf = async (req: PayloadRequest, doc: Doc) => {
  const id = typeof doc.invoice === 'object' && doc.invoice ? (doc.invoice as { id: number }).id : doc.invoice
  return req.payload.findByID({ collection: 'documents', id: id as number, depth: 0, overrideAccess: true }) as Promise<Rec>
}

const findByCode = async (req: PayloadRequest, code: string) => {
  const found = await req.payload.find({ collection: 'pre-assessments', where: { code: { equals: code } }, limit: 1, depth: 0, overrideAccess: true })
  return found.docs[0] as unknown as Doc | undefined
}

/** One pre-assessment per invoice. */
const guardCreate: CollectionBeforeChangeHook = async ({ data, req, operation }) => {
  if (operation !== 'create') return data
  const invoiceId = (data as Rec).invoice
  if (!invoiceId) throw new Error('A pre-assessment needs an invoice.')
  const existing = await req.payload.find({ collection: 'pre-assessments', where: { invoice: { equals: invoiceId } }, limit: 1, depth: 0, overrideAccess: true, req })
  if (existing.totalDocs > 0) throw new Error('This invoice already has a pre-assessment.')
  return data
}

/** Session notes: one row per session, numbered in order, never more rows than the package has sessions. */
const prepareSessions: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  const d = data as Rec
  if (operation === 'update' && d.sessions === undefined) return data
  let rows = Array.isArray(d.sessions) ? (d.sessions as Rec[]) : []
  const max = Number(obj(d.pkg ?? (originalDoc as Rec | undefined)?.pkg).sessionCount ?? 0) || 0
  if (rows.length === 0) rows = [{ note: '' }]
  if (max && rows.length > max) {
    throw new ValidationError({ errors: [{ message: `Paket ini punya ${max} sesi. Catatan sesi tidak bisa lebih dari ${max}.`, path: 'sessions' }], req: req as never })
  }
  d.sessions = rows.map((r, i) => ({ ...r, number: i + 1 }))
  return data
}

/** Tells Sunil when a pre-assessment is finished, or when its answers raise a flag. */
const notifyOnChange: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
  if (operation !== 'update') return doc
  const before = obj(previousDoc)
  const after = doc as Rec
  if (after.status === 'completed' && before.status !== 'completed') await notifyOwner(req, after, 'completed')
  const flagged = (d: Rec) => Boolean(d.riskFlag || d.screeningFlag)
  if (flagged(after) && !flagged(before)) await notifyOwner(req, after, 'flagged')
  return doc
}

/** Makes the link for a paid invoice, or returns the existing one. Admins only. */
const fromInvoice: Endpoint = {
  path: '/from-invoice/:id',
  method: 'post',
  handler: async (req) => {
    if (!hasRole(req.user, 'admin')) return json({ message: 'Forbidden' }, 403)
    let invoice: Rec
    try {
      invoice = (await req.payload.findByID({ collection: 'documents', id: paramOf(req, 'id'), depth: 0, overrideAccess: true })) as unknown as Rec
    } catch {
      return json({ message: 'Invoice tidak ditemukan.' }, 404)
    }
    const why = notEligible(invoice)
    if (why) return json({ message: why }, 400)
    const result = await ensureAssessment(req, invoice)
    if (!result) return json({ message: 'Pre-assessment belum bisa dibuat untuk invoice ini.' }, 400)
    return json({ doc: result.doc, created: result.created }, result.created ? 201 : 200)
  },
}

const fee = (total: unknown) => (total === undefined || total === null ? '' : `IDR ${Math.round(Number(total) || 0).toLocaleString('id-ID')}`)

/** What the client page may see. Internal fields (flags, notes, coach brief) are left out. */
export const publicView = (doc: Doc, profile: Rec, total?: unknown) => {
  const pkg = obj(doc.pkg)
  const kind = doc.kind as TemplateKind
  return {
    code: doc.code,
    status: doc.status,
    kind,
    kindLabel: KIND_LABEL[kind] ?? '',
    programEndedAt: doc.programEndedAt ?? null,
    client: doc.client,
    pkg,
    template: snapshotOf(doc),
    profile: doc.profile ?? {},
    answers: doc.answers ?? {},
    screening: doc.screening ?? {},
    expectations: doc.expectations ?? {},
    consent: { privacyAcceptedAt: obj(doc.consent).privacyAcceptedAt ?? null },
    agreement: { acceptedAt: obj(doc.agreement).acceptedAt ?? null },
    testimonial: { submittedAt: obj(doc.testimonial).submittedAt ?? null },
    contactEmail: String(profile.personalEmail ?? ''),
    clauses: agreementClauses({
      kind,
      providerName: String(profile.personalName ?? ''),
      contactEmail: String(profile.personalEmail ?? ''),
      clientName: String(obj(doc.client).name ?? ''),
      serviceLabel: KIND_LABEL[kind] ?? '',
      sessionCount: Number(pkg.sessionCount ?? 1),
      sessionDurationMin: Number(pkg.sessionDurationMin ?? 60),
      bonusDurationMin: Number(pkg.bonusDurationMin ?? 0),
      programDurationDays: Number(pkg.programDurationDays ?? 90),
      fee: fee(total),
    }),
  }
}

type StepResult = { update: Rec; risk: boolean; screeningFlag?: boolean } | string

/** Each step checks its own input and returns only the fields it may change. */
export const stepUpdates = (step: string, data: Rec, doc: Doc): StepResult => {
  const template = snapshotOf(doc)
  switch (step) {
    case 'consent': {
      if (data.privacyAccepted !== true || data.disclaimerAccepted !== true) return 'Centang kedua kotak untuk melanjutkan.'
      return { update: { consent: { privacyAcceptedAt: now(), privacyVersion: PRIVACY_VERSION, disclaimerAcceptedAt: now() } }, risk: false }
    }
    case 'profile': {
      const prev = obj(doc.profile)
      const next: Rec = { ...prev }
      if ('fullName' in data || 'whatsapp' in data) {
        const fullName = str(data.fullName ?? prev.fullName, 120)
        const whatsapp = str(data.whatsapp ?? prev.whatsapp, 25)
        if (!fullName || !/^\+?[0-9 ()-]{8,20}$/.test(whatsapp)) return 'Nama dan nomor WhatsApp yang valid diperlukan.'
        next.fullName = fullName
        next.whatsapp = whatsapp
      }
      if ('nickname' in data) next.nickname = str(data.nickname, 60)
      if ('timezone' in data) {
        if (!TIMEZONES.includes(data.timezone as never)) return 'Pilih zona waktu.'
        next.timezone = data.timezone
      }
      if ('supportStyle' in data) {
        if (!SUPPORT_STYLES.includes(data.supportStyle as never)) return 'Pilih cara dibantu yang paling sesuai.'
        next.supportStyle = data.supportStyle
      }
      return { update: { profile: next }, risk: false }
    }
    case 'screening': {
      const questions = template.screening ?? []
      if (!questions.length) return 'Bagian ini tidak ada di pre-assessment Anda.'
      const incoming = obj(data.screening)
      const saved: Rec = { ...obj(doc.screening) }
      for (const q of questions) {
        if (!(q.key in incoming)) continue
        if (incoming[q.key] !== 'ya' && incoming[q.key] !== 'tidak') return 'Pilih Ya atau Tidak untuk setiap pertanyaan.'
        saved[q.key] = incoming[q.key]
      }
      const yes = questions.filter((q) => saved[q.key] === 'ya')
      return { update: { screening: saved }, risk: containsRiskSignal(yes.map((q) => q.text)), screeningFlag: yes.length > 0 }
    }
    case 'questionnaire': {
      const incoming = obj(data.answers)
      const keys = [...(template.wheel ?? []).map((a) => a.key), template.priority?.key, ...(template.questions ?? []).map((q) => q.key), template.shared?.key].filter(Boolean) as string[]
      const answers: Rec = { ...obj(doc.answers) }
      // Only the questions on this screen are sent. Keys that are not sent keep their saved answer.
      for (const key of keys) if (key in incoming) answers[key] = str(incoming[key])
      return { update: { answers }, risk: containsRiskSignal(Object.values(answers)) }
    }
    case 'expectations': {
      const exp: Rec = {}
      for (const key of EXPECTATION_KEYS) exp[key] = str(data[key])
      return { update: { expectations: exp }, risk: containsRiskSignal(Object.values(exp)) }
    }
    case 'agreement': {
      if (data.readAndUnderstood !== true || data.acceptTerms !== true) return 'Centang kedua kotak untuk melanjutkan.'
      const signature = str(data.signatureName, 120)
      if (!signature) return 'Ketik nama lengkap Anda sebagai tanda tangan.'
      return { update: { agreement: { acceptedAt: now(), version: AGREEMENT_VERSION, signatureName: signature, readAndUnderstood: true } }, risk: false }
    }
    case 'testimonial': {
      const text = str(data.text, 500)
      if (!text) return 'Tuliskan testimoni Anda terlebih dahulu.'
      if (data.consentPublish !== true || data.consentWithdraw !== true || data.consentVoluntary !== true) return 'Centang ketiga persetujuan sebelum mengirim.'
      const choice = String(data.displayChoice ?? '')
      if (!['full', 'initial', 'nickname', 'anonymous'].includes(choice)) return 'Pilih cara nama Anda ditampilkan.'
      const profile = obj(doc.profile)
      const profession = str(data.profession, 80)
      const full = String(profile.fullName || '')
      const initials = full.split(/\s+/).filter(Boolean).map((w) => `${w[0].toUpperCase()}.`).join(' ')
      const clientName = String(obj(doc.client).name ?? '')
      const nickname = String(profile.nickname || full.split(/\s+/)[0] || clientName.split(/\s+/)[0] || '')
      const displayName = choice === 'full' ? full : choice === 'initial' ? initials : choice === 'nickname' ? [nickname, profession].filter(Boolean).join(', ') : 'Anonim'
      const reflections: Rec = {}
      const incoming = obj(data.reflections)
      for (const key of ['t1', 't2', 't3', 't4']) reflections[key] = str(incoming[key])
      return { update: { testimonial: { text, displayName, profession, reflections, submittedAt: now(), consentAt: now(), consentVersion: TESTIMONIAL_VERSION } }, risk: false }
    }
    default:
      return 'Langkah tidak dikenal.'
  }
}

const profileOf = async (req: PayloadRequest) =>
  (await req.payload.findGlobal({ slug: 'billing-profile', depth: 0, overrideAccess: true }).catch(() => ({}))) as Rec

/** Reads the pre-assessment for the client. Only the code is needed, and only while the invoice is paid. */
const publicGet: Endpoint = {
  path: '/public/:code',
  method: 'get',
  handler: async (req) => {
    const doc = await findByCode(req, paramOf(req, 'code'))
    if (!doc) return json({ message: NOT_FOUND }, 404)
    const invoice = await invoiceOf(req, doc)
    if (invoice.status !== 'paid') return json({ inactive: true, message: INACTIVE }, 403)
    return json({ view: publicView(doc, await profileOf(req), invoice.total) })
  },
}

const saveStep: Endpoint = {
  path: '/public/:code/save',
  method: 'post',
  handler: async (req) => {
    const body = ((await req.json?.().catch(() => ({}))) ?? {}) as { step?: string; data?: Rec }
    const doc = await findByCode(req, paramOf(req, 'code'))
    if (!doc) return json({ message: NOT_FOUND }, 404)
    const invoice = await invoiceOf(req, doc)
    if (invoice.status !== 'paid') return json({ inactive: true, message: INACTIVE }, 403)
    if (body.step === 'testimonial' && !doc.programEndedAt) return json({ message: 'Testimoni dibuka setelah program selesai.' }, 400)
    if (body.step === 'testimonial' && obj(doc.testimonial).submittedAt) return json({ message: 'Testimoni sudah terkirim. Terima kasih.' }, 400)

    const result = stepUpdates(String(body.step ?? ''), obj(body.data), doc)
    if (typeof result === 'string') return json({ message: result }, 400)

    const update: Rec = { ...result.update }
    if (result.risk) update.riskFlag = true
    if (result.screeningFlag !== undefined) update.screeningFlag = result.screeningFlag
    // The first saved step starts the pre-assessment, and the agreement completes it.
    if (body.step === 'agreement') update.status = 'completed'
    else if (doc.status === 'ready') update.status = 'in_progress'

    const saved = await req.payload.update({ collection: 'pre-assessments', id: doc.id, data: update as never, overrideAccess: true })
    return json({ view: publicView(saved as unknown as Doc, await profileOf(req), invoice.total), risk: result.risk })
  },
}

/** The client's own summary as a PDF. Only after the pre-assessment is completed and the invoice is paid. */
const summaryPdf: Endpoint = {
  path: '/public/:code/pdf',
  method: 'get',
  handler: async (req) => {
    const code = paramOf(req, 'code')
    const doc = await findByCode(req, code)
    if (!doc) return json({ message: NOT_FOUND }, 404)
    const invoice = await invoiceOf(req, doc)
    if (invoice.status !== 'paid') return json({ inactive: true, message: INACTIVE }, 403)
    if (doc.status !== 'completed') return json({ message: 'Ringkasan tersedia setelah pre-assessment selesai.' }, 403)
    const pdf = await buildAssessmentSummaryPdf(doc)
    return new Response(new Uint8Array(pdf), {
      headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="ringkasan-${code}.pdf"`, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
    })
  },
}

/** Sunil's plain-text copy of the answers. Admins only. */
const exportTxt: Endpoint = {
  path: '/:id/export-txt',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user, 'admin')) return json({ message: 'Forbidden' }, 403)
    let doc: Doc
    try {
      doc = (await req.payload.findByID({ collection: 'pre-assessments', id: paramOf(req, 'id'), depth: 0, overrideAccess: true })) as unknown as Doc
    } catch {
      return json({ message: 'Not found' }, 404)
    }
    const invoice = await invoiceOf(req, doc)
    const text = buildAssessmentText(doc, Number(invoice.total ?? 0))
    const safeCode = String(doc.code ?? doc.id).replace(/[^a-zA-Z0-9_-]/g, '')
    return new Response(text, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Disposition': `attachment; filename="pre-assessment-${safeCode}.txt"`, 'Cache-Control': 'no-store' },
    })
  },
}

/** Sunil marks that all sessions are done. Only then the testimonial link opens for the client. Admins only. */
const endProgram: Endpoint = {
  path: '/:id/end-program',
  method: 'post',
  handler: async (req) => {
    if (!hasRole(req.user, 'admin')) return json({ message: 'Forbidden' }, 403)
    let doc: Doc
    try {
      doc = (await req.payload.findByID({ collection: 'pre-assessments', id: paramOf(req, 'id'), depth: 0, overrideAccess: true })) as unknown as Doc
    } catch {
      return json({ message: 'Not found' }, 404)
    }
    if (doc.programEndedAt) return json({ doc, alreadyEnded: true })
    const updated = await req.payload.update({ collection: 'pre-assessments', id: doc.id, data: { programEndedAt: now() } as never, overrideAccess: true })
    return json({ doc: updated })
  },
}

const KIND_OPTIONS = (Object.keys(KIND_LABEL) as TemplateKind[]).map((value) => ({ label: KIND_LABEL[value], value }))

export const PreAssessments: CollectionConfig = {
  slug: 'pre-assessments',
  labels: { singular: 'Pre-assessment', plural: 'Pre-assessment' },
  admin: {
    hideAPIURL: true,
    group: 'Klien',
    useAsTitle: 'code',
    defaultColumns: ['code', 'client', 'kind', 'status', 'screeningFlag', 'riskFlag', 'reviewed', 'updatedAt'],
    description:
      'Satu pre-assessment untuk tiap invoice Life Coaching, Business Coaching atau Sesi Hipnoterapi yang lunas. Klien membuka link yang lo salin dari invoice. Setelah sesi terakhir, tekan Akhiri program untuk membuka link testimoni.',
  },
  access: { read: admins, create: admins, update: admins, delete: admins },
  endpoints: [fromInvoice, publicGet, saveStep, summaryPdf, exportTxt, endProgram],
  hooks: { beforeChange: [guardCreate, prepareSessions], afterChange: [notifyOnChange] },
  fields: [
    {
      name: 'actions',
      type: 'ui',
      admin: { components: { Field: '/components/studio/AssessmentActions#AssessmentActions' } },
    },
    {
      type: 'row',
      fields: [
        { name: 'code', type: 'text', label: 'Kode', unique: true, index: true, admin: { readOnly: true, width: '25%', description: 'Bagian dari link yang dibuka klien.' } },
        {
          name: 'status',
          type: 'select',
          label: 'Status',
          defaultValue: 'ready',
          admin: { width: '25%' },
          options: [
            { label: 'Siap dikirim', value: 'ready' },
            { label: 'Sedang diisi', value: 'in_progress' },
            { label: 'Selesai', value: 'completed' },
          ],
        },
        { name: 'kind', type: 'select', label: 'Template', options: KIND_OPTIONS, admin: { readOnly: true, width: '25%', description: 'Mengikuti layanan di invoice. Tidak bisa diganti klien.' } },
        { name: 'invoice', type: 'relationship', label: 'Invoice', relationTo: 'documents', required: true, admin: { width: '25%', readOnly: true } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'screeningFlag', type: 'checkbox', label: 'Bicara dulu sebelum sesi', admin: { width: '34%', description: 'Ada jawaban Ya di pertanyaan keamanan hipnoterapi. Hubungi klien sebelum sesi.' } },
        { name: 'riskFlag', type: 'checkbox', label: 'Tanda risiko', admin: { width: '33%', description: 'Jawaban memuat tanda risiko. Hubungi klien hari ini juga.' } },
        { name: 'reviewed', type: 'checkbox', label: 'Sudah dibaca', admin: { width: '33%', description: 'Centang setelah lo baca, supaya hilang dari daftar di halaman Selamat datang.' } },
      ],
    },
    { name: 'riskNote', type: 'textarea', label: 'Catatan tindak lanjut', admin: { description: 'Catatan internal. Tidak pernah terlihat oleh klien.' } },
    { name: 'invoiceNumber', type: 'text', admin: { hidden: true, readOnly: true } },
    {
      name: 'client',
      type: 'group',
      label: 'Klien (dari invoice)',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Nama', admin: { readOnly: true, width: '34%' } },
            { name: 'whatsapp', type: 'text', label: 'WhatsApp', admin: { readOnly: true, width: '33%' } },
            { name: 'email', type: 'text', label: 'Email', admin: { readOnly: true, width: '33%' } },
          ],
        },
      ],
    },
    {
      name: 'pkg',
      type: 'group',
      label: 'Paket (tetap sejak link dibuat)',
      admin: { description: 'Disalin dari invoice. Perubahan invoice setelahnya tidak mengubah ini.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'category', type: 'select', label: 'Kategori', admin: { readOnly: true, width: '20%' }, options: [{ label: 'Berbayar', value: 'paid' }, { label: 'Sesi gratis', value: 'free' }] },
            { name: 'sessionCount', type: 'number', label: 'Jumlah sesi', admin: { readOnly: true, width: '20%' } },
            { name: 'sessionDurationMin', type: 'number', label: 'Durasi (menit)', admin: { readOnly: true, width: '20%' } },
            { name: 'bonusDurationMin', type: 'number', label: 'Bonus (menit)', admin: { readOnly: true, width: '20%' } },
            { name: 'programDurationDays', type: 'number', label: 'Masa (hari)', admin: { readOnly: true, width: '20%' } },
          ],
        },
      ],
    },
    {
      name: 'answersView',
      type: 'ui',
      admin: { components: { Field: '/components/studio/AssessmentAnswers#AssessmentAnswers' } },
    },
    // Raw data behind the readable view above.
    { name: 'template', type: 'json', admin: { hidden: true } },
    { name: 'answers', type: 'json', admin: { hidden: true } },
    { name: 'screening', type: 'json', admin: { hidden: true } },
    {
      name: 'profile',
      type: 'group',
      label: 'Profil dari klien',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'fullName', type: 'text', label: 'Nama lengkap', admin: { width: '34%' } },
            { name: 'nickname', type: 'text', label: 'Nama panggilan', admin: { width: '33%' } },
            { name: 'whatsapp', type: 'text', label: 'WhatsApp', admin: { width: '33%' } },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'timezone', type: 'select', label: 'Zona waktu', options: TIMEZONES.map((t) => ({ label: t, value: t })), admin: { width: '34%' } },
            {
              name: 'supportStyle',
              type: 'select',
              label: 'Cara dibantu yang paling nyaman',
              admin: { width: '66%' },
              options: [
                { label: 'Didorong, dengan target yang jelas', value: 'push' },
                { label: 'Ditantang melihat sudut pandang lain', value: 'challenge' },
                { label: 'Didengarkan dulu, baru diarahkan', value: 'listen' },
                { label: 'Campuran, tergantung situasi', value: 'mixed' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'expectations',
      type: 'group',
      label: 'Harapan',
      fields: [
        { name: 'wantFeel', type: 'textarea', label: 'Setelah program, apa yang ingin dirasakan atau dimiliki?' },
        { name: 'fromCoach', type: 'textarea', label: 'Dari Sunil, apa yang paling diharapkan?' },
        { name: 'avoid', type: 'textarea', label: 'Apa yang tidak ingin dialami selama sesi?' },
      ],
    },
    { name: 'firstSessionAt', type: 'date', label: 'Sesi pertama', admin: { date: { pickerAppearance: 'dayAndTime' } } },
    {
      name: 'sessions',
      type: 'array',
      label: 'Catatan sesi',
      labels: { singular: 'Sesi', plural: 'Sesi' },
      admin: { description: 'Satu baris per sesi. Sesi 1 ditambah otomatis. Tambah sesi berikutnya sambil jalan, sampai jumlah sesi di paket.' },
      fields: [
        { name: 'number', type: 'number', label: 'Sesi ke', admin: { readOnly: true } },
        { name: 'date', type: 'date', label: 'Tanggal', admin: { date: { pickerAppearance: 'dayAndTime' } } },
        { name: 'note', type: 'textarea', label: 'Catatan' },
      ],
    },
    {
      name: 'programEndedAt',
      type: 'date',
      label: 'Program selesai',
      admin: { date: { pickerAppearance: 'dayAndTime' }, description: 'Diisi tombol Akhiri program setelah sesi terakhir. Ini membuka link testimoni. Kosongkan untuk menutupnya lagi.' },
    },
    {
      type: 'collapsible',
      label: 'Bukti persetujuan dan perjanjian',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'consent',
          type: 'group',
          label: 'Persetujuan privasi',
          fields: [
            { name: 'privacyAcceptedAt', type: 'date', label: 'Privasi disetujui', admin: { readOnly: true } },
            { name: 'disclaimerAcceptedAt', type: 'date', label: 'Batasan layanan disetujui', admin: { readOnly: true } },
            { name: 'privacyVersion', type: 'text', label: 'Versi', admin: { readOnly: true } },
          ],
        },
        {
          name: 'agreement',
          type: 'group',
          label: 'Perjanjian',
          fields: [
            { name: 'acceptedAt', type: 'date', label: 'Ditandatangani', admin: { readOnly: true } },
            { name: 'version', type: 'text', label: 'Versi', admin: { readOnly: true } },
            { name: 'signatureName', type: 'text', label: 'Nama yang diketik', admin: { readOnly: true } },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Testimoni (setelah program)',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'testimonial',
          type: 'group',
          label: false,
          admin: { description: 'Dikirim klien setelah program. Tidak ada yang tampil di website sebelum lo centang Boleh dipublikasikan.' },
          fields: [
            { name: 'text', type: 'textarea', label: 'Testimoni', maxLength: 500, admin: { readOnly: true } },
            { name: 'displayName', type: 'text', label: 'Nama yang ditampilkan', admin: { readOnly: true } },
            { name: 'profession', type: 'text', label: 'Profesi', admin: { readOnly: true } },
            { name: 'reflections', type: 'json', admin: { hidden: true } },
            { name: 'submittedAt', type: 'date', label: 'Dikirim', admin: { readOnly: true } },
            { name: 'consentAt', type: 'date', label: 'Persetujuan', admin: { readOnly: true } },
            { name: 'consentVersion', type: 'text', label: 'Versi persetujuan', admin: { readOnly: true } },
            { name: 'approvedForPublish', type: 'checkbox', label: 'Boleh dipublikasikan' },
            { name: 'withdrawn', type: 'checkbox', label: 'Persetujuan ditarik klien', admin: { description: 'Turunkan dari website.' } },
          ],
        },
      ],
    },
    { name: 'coachBrief', type: 'textarea', label: 'Brief untuk sesi pertama', admin: { description: 'Catatan lo setelah membaca jawaban. Tidak pernah terlihat oleh klien. Tanpa diagnosis.' } },
  ],
}
