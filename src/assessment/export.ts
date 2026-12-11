import { KIND_LABEL, type TemplateKind } from '../billing/services'
import { AGREEMENT_VERSION, EXPECTATION_KEYS, EXPECTATION_LABEL, PRIVACY_VERSION, SUPPORT_LABEL, TESTIMONIAL_QUESTIONS, TESTIMONIAL_VERSION } from './questions'
import type { Snapshot } from './templates'

type Rec = Record<string, unknown>

const obj = (v: unknown): Rec => (v && typeof v === 'object' ? (v as Rec) : {})
const txt = (v: unknown) => (v === null || v === undefined || v === '' ? '-' : String(v))
const WHEN = (v: unknown) => {
  if (!v) return '-'
  const d = new Date(String(v))
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' }) + ' WIB'
}

/** Wrap long text to a fixed width, keeping the existing line breaks. */
const wrap = (text: string, width = 76) => {
  const out: string[] = []
  for (const para of text.split(/\r?\n/)) {
    let line = ''
    for (const word of para.split(/\s+/)) {
      if (line && (line + ' ' + word).length > width) {
        out.push(line)
        line = word
      } else line = line ? `${line} ${word}` : word
    }
    out.push(line)
  }
  return out
}

/** Plain text Sunil reads before the first session: each answer printed under its question. */
export const buildAssessmentText = (doc: Rec, invoiceTotal?: number): string => {
  const client = obj(doc.client)
  const pkg = obj(doc.pkg)
  const profile = obj(doc.profile)
  const answers = obj(doc.answers)
  const screening = obj(doc.screening)
  const expectations = obj(doc.expectations)
  const consent = obj(doc.consent)
  const agreement = obj(doc.agreement)
  const testimonial = obj(doc.testimonial)
  const t = obj(doc.template) as unknown as Snapshot
  const lines: string[] = []
  const rule = '='.repeat(64)
  const sub = '-'.repeat(64)
  const row = (label: string, value: unknown) => lines.push(`${label.padEnd(24)}: ${txt(value)}`)
  const block = (label: string, value: unknown) => {
    lines.push(label)
    for (const l of wrap(txt(value))) lines.push(`  ${l}`)
    lines.push('')
  }

  lines.push(rule, 'PRE-ASSESSMENT - SUNIL TOLANI', rule)
  row('Kode', doc.code)
  row('Template', KIND_LABEL[doc.kind as TemplateKind] ?? doc.kind)
  row('Status', doc.status)
  row('Invoice', doc.invoiceNumber)
  row('Dibuat', WHEN(doc.createdAt))
  row('Terakhir diubah', WHEN(doc.updatedAt))
  lines.push('')

  lines.push('KLIEN', sub)
  row('Nama di invoice', client.name)
  row('Email', client.email)
  row('WhatsApp (invoice)', client.whatsapp)
  row('Nama lengkap', profile.fullName)
  row('Nama panggilan', profile.nickname)
  row('WhatsApp', profile.whatsapp)
  row('Zona waktu', profile.timezone)
  row('Cara dibantu', SUPPORT_LABEL[String(profile.supportStyle)] ?? profile.supportStyle)
  lines.push('')

  lines.push('PAKET', sub)
  row('Jumlah sesi', pkg.sessionCount)
  row('Durasi sesi (menit)', pkg.sessionDurationMin)
  row('Bonus per sesi (menit)', pkg.bonusDurationMin)
  row('Masa program (hari)', pkg.programDurationDays)
  if (invoiceTotal !== undefined) row('Total invoice', `IDR ${Math.round(invoiceTotal).toLocaleString('id-ID')}`)
  lines.push('')

  if (t.screening?.length) {
    lines.push('PERTANYAAN KEAMANAN', sub)
    for (const q of t.screening) block(q.text, screening[q.key] === 'ya' ? 'YA' : screening[q.key] === 'tidak' ? 'Tidak' : '-')
  }

  lines.push('JAWABAN', sub)
  if (t.wheel?.length) {
    lines.push(`${t.wheelTitle} (skor 1-10):`)
    for (const a of t.wheel) lines.push(`  ${a.label.padEnd(36)} ${txt(answers[a.key])}`)
    lines.push('')
  }
  if (t.priority) block(t.priority.text, answers[t.priority.key])
  for (const q of t.questions ?? []) block(q.text, answers[q.key])
  if (t.shared) block(t.shared.text, answers[t.shared.key])

  lines.push('HARAPAN', sub)
  for (const k of EXPECTATION_KEYS) block(EXPECTATION_LABEL[k], expectations[k])

  lines.push('PERSETUJUAN', sub)
  row('Privasi disetujui', WHEN(consent.privacyAcceptedAt))
  row('Batasan layanan', WHEN(consent.disclaimerAcceptedAt))
  row('Versi privasi', consent.privacyVersion ?? PRIVACY_VERSION)
  row('Perjanjian disetujui', WHEN(agreement.acceptedAt))
  row('Versi perjanjian', agreement.version ?? AGREEMENT_VERSION)
  row('Tanda tangan (nama)', agreement.signatureName)
  lines.push('')

  lines.push('SESI', sub)
  const sessions = Array.isArray(doc.sessions) ? (doc.sessions as Rec[]) : []
  row('Sesi pertama', WHEN(doc.firstSessionAt))
  for (const s of sessions) {
    lines.push(`Sesi ${txt(s.number)}  |  ${s.date ? WHEN(s.date) : '-'}`)
    if (s.note) for (const l of wrap(String(s.note), 72)) lines.push(`    ${l}`)
  }
  row('Program selesai', WHEN(doc.programEndedAt))
  lines.push('')

  lines.push('CATATAN INTERNAL', sub)
  row('Bicara dulu', doc.screeningFlag ? 'YA, hubungi klien sebelum sesi' : 'Tidak')
  row('Tanda risiko', doc.riskFlag ? 'YA, hubungi klien hari ini' : 'Tidak')
  if (doc.riskNote) block('Catatan tindak lanjut', doc.riskNote)
  if (doc.coachBrief) block('Brief sesi pertama', doc.coachBrief)
  lines.push('')

  lines.push('TESTIMONI', sub)
  if (!testimonial.submittedAt) {
    lines.push('(belum dikirim)')
  } else {
    row('Dikirim', WHEN(testimonial.submittedAt))
    row('Nama yang ditampilkan', testimonial.displayName)
    row('Persetujuan', `${WHEN(testimonial.consentAt)} (versi ${testimonial.consentVersion ?? TESTIMONIAL_VERSION})`)
    row('Boleh dipublikasikan', testimonial.approvedForPublish ? 'Ya' : 'Belum')
    row('Ditarik', testimonial.withdrawn ? 'YA' : 'Tidak')
    block('Testimoni', testimonial.text)
    const refl = obj(testimonial.reflections)
    for (const q of TESTIMONIAL_QUESTIONS) if (refl[q.key]) block(q.text, refl[q.key])
  }
  lines.push('', rule, `Dibuat ${WHEN(new Date().toISOString())}`)
  return lines.join('\n') + '\n'
}
