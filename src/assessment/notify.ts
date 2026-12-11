import type { PayloadRequest } from 'payload'

import { KIND_LABEL, type TemplateKind } from '../billing/services'

type Rec = Record<string, unknown>

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/** Email goes out only from the live site, so previews and tests that share the database stay silent. */
export const emailAllowed = () => process.env.VERCEL_ENV === 'production' && Boolean(process.env.RESEND_API_KEY)

/**
 * Tells Sunil by email that a pre-assessment was finished or flagged. The email holds no answers:
 * only who, which template, and a link to open it in the Studio. The Studio list shows the same thing.
 */
export const notifyOwner = async (req: PayloadRequest, doc: Rec, reason: 'completed' | 'flagged') => {
  if (!emailAllowed()) return
  try {
    const profile = (await req.payload.findGlobal({ slug: 'billing-profile', depth: 0, overrideAccess: true, req })) as Rec
    const to = String(profile.personalEmail || process.env.ADMIN_EMAIL || '').trim()
    if (!to) return
    const name = String((doc.client as Rec | undefined)?.name ?? 'Klien')
    const kind = KIND_LABEL[doc.kind as TemplateKind] ?? 'Pre-assessment'
    const origin = process.env.NEXT_PUBLIC_SERVER_URL || 'https://suniltolani.com'
    const link = `${origin}/studio/collections/pre-assessments/${doc.id}`
    const subject = reason === 'completed' ? `Pre-assessment selesai: ${name} (${kind})` : `Perlu dicek hari ini: pre-assessment ${name}`
    const lead =
      reason === 'completed'
        ? `${name} sudah menyelesaikan pre-assessment ${kind}.`
        : `Jawaban ${name} di pre-assessment ${kind} perlu dicek hari ini, sebelum sesi.`
    await req.payload.sendEmail({
      to,
      subject,
      text: `${lead}\n\nBuka di Studio: ${link}\n`,
      html: `<p>${esc(lead)}</p><p><a href="${link}">Buka di Studio</a></p>`,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Pre-assessment email was not sent' })
  }
}
