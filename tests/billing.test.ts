import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { GET as assessmentPage } from '../src/app/(site)/pre-assessment/[code]/route'
import { agreementClauses } from '../src/assessment/agreement'
import { buildAssessmentText } from '../src/assessment/export'
import { DEFAULTS, containsRiskSignal } from '../src/assessment/questions'
import { buildAssessmentSummaryPdf } from '../src/assessment/summaryPdf'
import { buildSnapshot } from '../src/assessment/templates'
import { buildDocumentPdf, bankFor } from '../src/billing/pdf'
import { SERVICES, templateFor } from '../src/billing/services'
import { parseShareToken, shareToken } from '../src/billing/share'
import { phoneKey } from '../src/collections/BillingClients'
import { totals } from '../src/collections/Documents'
import { publicView, stepUpdates } from '../src/collections/PreAssessments'
import config from '../src/payload.config'

describe('services', () => {
  it('gives a pre-assessment only to Life, Business and Hypnotherapy', () => {
    expect(SERVICES.filter((s) => s.template).map((s) => [s.value, s.template])).toEqual([
      ['life_coaching', 'life'],
      ['business_coaching', 'business'],
      ['hypnotherapy', 'hypnotherapy'],
    ])
    expect(templateFor('advisory')).toBeNull()
    expect(SERVICES.find((s) => s.value === 'advisory')?.en).toBe('Advisory (Fractional CEO)')
  })
})

describe('invoice totals', () => {
  it('adds lines, takes the discount off before tax, and never goes below zero', () => {
    expect(totals({ items: [{ amount: 1000 }, { amount: 500 }], discount: 300, tax: { enabled: true, ratePercent: 11 } })).toMatchObject({ subtotal: 1500, discount: 300, taxAmount: 132, total: 1332 })
    expect(totals({ useQuantity: true, items: [{ quantity: 3, unitPrice: 200 }], discount: 9999 })).toMatchObject({ subtotal: 600, discount: 600, total: 0 })
  })

  it('matches clients by WhatsApp whether typed with 0 or 62', () => {
    expect(phoneKey('0812-3456-789')).toBe(phoneKey('+62 812 3456 789'))
  })

  it('makes share links that cannot be changed to open another invoice', () => {
    process.env.PAYLOAD_SECRET ||= 'test-only-secret'
    const token = shareToken(7)
    expect(parseShareToken(token)).toBe('7')
    expect(parseShareToken(token.replace(/^7-/, '8-'))).toBeNull()
  })

  it('prints the bank from the invoice when it has one, otherwise the profile bank', () => {
    const profile = { bankName: 'BCA', accountNumber: '111' }
    expect(bankFor({ type: 'invoice' }, profile).accountNumber).toBe('111')
    expect(bankFor({ type: 'invoice', bank: { bankName: 'Mandiri', accountNumber: '222' } }, profile).accountNumber).toBe('222')
  })

  it('builds the invoice PDF', async () => {
    const pdf = await buildDocumentPdf(
      { type: 'invoice', number: 'INV-2026-0001', status: 'paid', serviceType: 'hypnotherapy', client: { name: 'Test' }, items: [{ description: 'Sesi', amount: 1000 }], subtotal: 1000, total: 1000 },
      { personalName: 'Sunil Tolani', bankName: 'BCA', accountNumber: '000' },
    )
    expect(pdf.subarray(0, 4).toString()).toBe('%PDF')
  })
})

describe('templates', () => {
  it('uses the defaults when the Studio page is empty', () => {
    const life = buildSnapshot('life', undefined)
    expect(life.wheel).toHaveLength(8)
    expect(life.questions.map((q) => q.key)).toEqual(DEFAULTS.life.questions.map((_, i) => `q${i + 1}`))
    expect(life.screening).toEqual([])
  })

  it('asks the safety questions only for hypnotherapy', () => {
    expect(buildSnapshot('hypnotherapy', undefined).screening.length).toBeGreaterThan(0)
    expect(buildSnapshot('business', { screening: [{ text: 'x' }] }).screening).toEqual([])
  })

  it('takes the wording and choices saved in the Studio', () => {
    const snap = buildSnapshot('business', { wheel: [{ label: 'A' }, { label: 'B' }, { label: 'C' }], questions: [{ text: 'Satu?', options: 'Ya\nTidak\n' }] }, 'Penutup?', 'v9')
    expect(snap.wheel.map((w) => w.label)).toEqual(['A', 'B', 'C'])
    expect(snap.questions).toEqual([{ key: 'q1', text: 'Satu?', options: ['Ya', 'Tidak'] }])
    expect(snap.shared?.text).toBe('Penutup?')
    expect(snap.version).toBe('v9')
  })
})

describe('agreement', () => {
  const vars = { providerName: 'Sunil Tolani', contactEmail: '', clientName: 'Klien', serviceLabel: 'X', sessionCount: 3, sessionDurationMin: 60, bonusDurationMin: 0, programDurationDays: 30, fee: 'IDR 1.000' }

  it('adds the hypnotherapy safety clause only for hypnotherapy, numbered in order', () => {
    const hypno = agreementClauses({ ...vars, kind: 'hypnotherapy' })
    const life = agreementClauses({ ...vars, kind: 'life' })
    expect(hypno.map((c) => c.title)).toContain('Pasal 5: Keamanan sesi hipnoterapi')
    expect(life.some((c) => c.title.includes('hipnoterapi'))).toBe(false)
    expect(life.map((c) => c.title.split(':')[0])).toEqual(life.map((_, i) => `Pasal ${i + 1}`))
  })

  it('names Sunil as the provider, not a company, and leaves bonus lines out when there is no bonus', () => {
    const text = JSON.stringify(agreementClauses({ ...vars, kind: 'life' }))
    expect(text).toContain('Sunil Tolani')
    expect(text).not.toContain('PT ')
    expect(text).not.toContain('bonus')
  })
})

describe('client steps', () => {
  const doc = { id: 1, kind: 'hypnotherapy', template: buildSnapshot('hypnotherapy', undefined) }

  it('flags "talk first" on any yes, and never refuses the client', () => {
    const all = Object.fromEntries(doc.template.screening.map((q) => [q.key, 'tidak']))
    const fine = stepUpdates('screening', { screening: all }, doc)
    expect(typeof fine === 'object' && fine.screeningFlag).toBe(false)
    const one = stepUpdates('screening', { screening: { ...all, s2: 'ya' } }, doc)
    expect(typeof one === 'object' && one.screeningFlag).toBe(true)
    expect(typeof one === 'object' && one.risk).toBe(false)
  })

  it('also raises the risk flag when the yes is about self-harm', () => {
    const key = doc.template.screening.find((q) => containsRiskSignal([q.text]))!.key
    const res = stepUpdates('screening', { screening: { [key]: 'ya' } }, doc)
    expect(typeof res === 'object' && res.risk).toBe(true)
  })

  it('keeps only answers to questions on the template', () => {
    const res = stepUpdates('questionnaire', { answers: { q1: 'tidur', hacked: 'x' } }, doc)
    expect(typeof res === 'object' && res.update.answers).toEqual({ q1: 'tidur' })
  })

  it('keeps flags, notes and the brief off the client page', () => {
    const view = publicView({ ...doc, riskFlag: true, riskNote: 'n', coachBrief: 'b', screeningFlag: true, client: { name: 'A' }, pkg: {} } as never, {}, 1000)
    expect(Object.keys(view)).not.toEqual(expect.arrayContaining(['riskFlag']))
    expect(JSON.stringify(view)).not.toContain('coachBrief')
    expect(JSON.stringify(view)).not.toContain('riskNote')
  })
})

describe('client page', () => {
  it('refuses a code that is not a code', async () => {
    const res = await assessmentPage(new Request('http://x'), { params: Promise.resolve({ code: '../studio' }) })
    expect(res.status).toBe(404)
  })

  it('is never indexed and loads only its own script', async () => {
    const res = await assessmentPage(new Request('http://x'), { params: Promise.resolve({ code: 'abcdefgh' }) })
    expect(res.headers.get('X-Robots-Tag')).toContain('noindex')
    const html = await res.text()
    expect(html).toContain('src="/pre-assessment.js')
    expect(html).not.toMatch(/<script>(?!\s*$)/)
  })
})

describe.skipIf(!process.env.DATABASE_URL)('invoice to pre-assessment', () => {
  let payload: Payload
  const ids: { documents: number[]; clients: number[]; assessments: number[] } = { documents: [], clients: [], assessments: [] }

  beforeAll(async () => {
    payload = await getPayload({ config })
  }, 120_000)

  afterAll(async () => {
    for (const id of ids.assessments) await payload.delete({ collection: 'pre-assessments', id, overrideAccess: true }).catch(() => null)
    for (const id of ids.documents) await payload.delete({ collection: 'documents', id, overrideAccess: true }).catch(() => null)
    for (const id of ids.clients) await payload.delete({ collection: 'billing-clients', id, overrideAccess: true }).catch(() => null)
  })

  const invoice = (data: Record<string, unknown>) =>
    payload.create({
      collection: 'documents',
      overrideAccess: true,
      data: { type: 'invoice', status: 'draft', serviceType: 'hypnotherapy', client: { name: 'Test Klien', phone: '0811-0000-1234' }, items: [{ description: 'Sesi', amount: 1500000 }], ...data } as never,
    }) as unknown as Promise<Record<string, unknown> & { id: number }>

  it('numbers the invoice, saves the client and makes no link before it is paid', async () => {
    const doc = await invoice({})
    ids.documents.push(doc.id)
    ids.clients.push(Number(doc.clientRef))
    expect(String(doc.number)).toMatch(/^INV-\d{4}-\d{4}$/)
    expect(doc.total).toBe(1500000)
    const found = await payload.find({ collection: 'pre-assessments', where: { invoice: { equals: doc.id } }, overrideAccess: true })
    expect(found.totalDocs).toBe(0)
  })

  it('makes one hypnotherapy pre-assessment when the invoice is marked paid, with the questions copied in', async () => {
    const doc = await invoice({ status: 'paid', pkg: { sessionCount: 2, sessionDurationMin: 90, bonusDurationMin: 0 } })
    ids.documents.push(doc.id)
    await payload.update({ collection: 'documents', id: doc.id, data: { notes: 'saved again' } as never, overrideAccess: true })
    const found = await payload.find({ collection: 'pre-assessments', where: { invoice: { equals: doc.id } }, overrideAccess: true })
    ids.assessments.push(...found.docs.map((d) => d.id as number))
    expect(found.totalDocs).toBe(1)
    const pa = found.docs[0] as unknown as Record<string, unknown>
    expect(pa.kind).toBe('hypnotherapy')
    expect(String(pa.code)).toMatch(/^[a-z2-9]{8}$/)
    expect((pa.template as { screening: unknown[] }).screening.length).toBeGreaterThan(0)
    expect(pa.pkg).toMatchObject({ sessionCount: 2, sessionDurationMin: 90 })
    expect(buildAssessmentText(pa)).toContain('PERTANYAAN KEAMANAN')
    const pdf = await buildAssessmentSummaryPdf(pa)
    expect(pdf.subarray(0, 4).toString()).toBe('%PDF')
  })

  it('refuses to delete an invoice that has a pre-assessment', async () => {
    const withLink = ids.documents[ids.documents.length - 1]
    await expect(payload.delete({ collection: 'documents', id: withLink, overrideAccess: true })).rejects.toThrow()
  })

  it('makes no pre-assessment for a service without a template', async () => {
    const doc = await invoice({ status: 'paid', serviceType: 'advisory' })
    ids.documents.push(doc.id)
    const found = await payload.find({ collection: 'pre-assessments', where: { invoice: { equals: doc.id } }, overrideAccess: true })
    expect(found.totalDocs).toBe(0)
  })
})
