import { randomBytes } from 'crypto'
import type { PayloadRequest } from 'payload'

import { templateFor } from '../billing/services'
import { currentSnapshot } from './templates'

// No 0, 1, i, l, o: easy to misread when typed from a phone screen.
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'
const CODE_LENGTH = 8

export const newCode = () => Array.from(randomBytes(CODE_LENGTH), (b) => ALPHABET[b % ALPHABET.length]).join('')

type Rec = Record<string, unknown>

/** Why an invoice cannot get a pre-assessment yet, or null when it can. */
export const notEligible = (invoice: Rec): string | null => {
  if (invoice.type !== 'invoice') return 'Pre-assessment dibuat dari invoice, bukan dari penawaran.'
  if (invoice.status !== 'paid') return 'Tandai invoice ini Lunas dulu.'
  if (!templateFor(invoice.serviceType)) return 'Pre-assessment hanya untuk Life Coaching, Business Coaching dan Sesi Hipnoterapi.'
  return null
}

/**
 * Makes the pre-assessment link for a paid invoice. Safe to call again: it returns the existing
 * pre-assessment instead of making a second one. Returns null when the invoice is not eligible.
 */
export const ensureAssessment = async (req: PayloadRequest, invoice: Rec) => {
  if (notEligible(invoice)) return null
  const kind = templateFor(invoice.serviceType)!

  const existing = await req.payload.find({ collection: 'pre-assessments', where: { invoice: { equals: invoice.id as number } }, limit: 1, depth: 0, overrideAccess: true, req })
  if (existing.docs[0]) return { doc: existing.docs[0], created: false }

  const client = (invoice.client ?? {}) as Rec
  const pkg = (invoice.pkg ?? {}) as Rec
  let code = newCode()
  for (let i = 0; i < 5; i++) {
    const taken = await req.payload.find({ collection: 'pre-assessments', where: { code: { equals: code } }, limit: 1, depth: 0, overrideAccess: true, req })
    if (taken.totalDocs === 0) break
    code = newCode()
  }
  const doc = await req.payload.create({
    collection: 'pre-assessments',
    overrideAccess: true,
    req,
    data: {
      code,
      status: 'ready',
      kind,
      invoice: invoice.id as number,
      invoiceNumber: String(invoice.number ?? ''),
      client: { name: String(client.name ?? ''), whatsapp: String(client.phone ?? ''), email: String(client.email ?? '') },
      pkg: {
        category: pkg.category === 'free' ? 'free' : 'paid',
        sessionCount: pkg.sessionCount ?? 1,
        sessionDurationMin: pkg.sessionDurationMin ?? 60,
        bonusDurationMin: pkg.bonusDurationMin ?? 0,
        programDurationDays: pkg.programDurationDays ?? 90,
      },
      template: await currentSnapshot(req, kind),
    } as never,
  })
  return { doc, created: true }
}
