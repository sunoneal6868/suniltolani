import { Document, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer'
import React from 'react'

import { KIND_LABEL, type TemplateKind } from '../billing/services'
import { EXPECTATION_KEYS, EXPECTATION_LABEL, SUPPORT_LABEL } from './questions'
import type { Snapshot } from './templates'

type Rec = Record<string, unknown>
const obj = (v: unknown): Rec => (v && typeof v === 'object' ? (v as Rec) : {})
const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : '')
const dash = (v: unknown) => (typeof v === 'number' ? String(v) : text(v) || '-')

const INK = '#100F0E'
const WINE = '#81252D'
const SAND = '#BDA784'
const MUTED = '#6B645A'
const RULE = '#E3DBCB'
const TINT = '#F3EFE5'

const DATE_ID = (v: unknown) => {
  const d = new Date(String(v ?? ''))
  if (!v || Number.isNaN(d.getTime())) return '-'
  return d.toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta', day: 'numeric', month: 'long', year: 'numeric' })
}

const s = StyleSheet.create({
  page: { paddingTop: 44, paddingBottom: 56, paddingHorizontal: 48, fontFamily: 'Helvetica', fontSize: 10, color: INK, lineHeight: 1.45 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', borderBottomWidth: 1.5, borderBottomColor: INK, paddingBottom: 14 },
  brand: { fontFamily: 'Helvetica-Bold', fontSize: 13, letterSpacing: 3, color: INK },
  brandSub: { fontSize: 7, letterSpacing: 1.2, color: WINE, marginTop: 4 },
  docTitle: { fontFamily: 'Times-Roman', fontSize: 20, color: INK, lineHeight: 1.2 },
  docSub: { fontSize: 8, letterSpacing: 1, color: WINE, marginTop: 5, textTransform: 'uppercase' },
  greet: { fontFamily: 'Times-Roman', fontSize: 14, color: INK, marginTop: 22 },
  greetBody: { color: MUTED, marginTop: 4, fontSize: 9.5 },
  metaRow: { flexDirection: 'row', marginTop: 16, borderTopWidth: 0.5, borderTopColor: RULE, borderBottomWidth: 0.5, borderBottomColor: RULE, paddingVertical: 10 },
  metaCell: { flex: 1 },
  metaLabel: { fontSize: 7, letterSpacing: 1, color: WINE, textTransform: 'uppercase' },
  metaValue: { fontFamily: 'Helvetica-Bold', fontSize: 10, color: INK, marginTop: 3 },
  section: { marginTop: 18 },
  sectionTitle: { fontFamily: 'Times-Roman', fontSize: 13, color: INK, borderBottomWidth: 0.5, borderBottomColor: RULE, paddingBottom: 4, marginBottom: 8 },
  kv: { flexDirection: 'row', paddingVertical: 4, borderBottomWidth: 0.5, borderBottomColor: RULE },
  kvLabel: { width: 150, color: MUTED, fontSize: 9 },
  kvValue: { flex: 1, fontSize: 10 },
  row: { flexDirection: 'row', paddingVertical: 4, borderBottomWidth: 0.5, borderBottomColor: RULE, alignItems: 'center' },
  rowLabel: { flex: 1, fontSize: 9.5, paddingRight: 8 },
  scoreBox: { width: 56, textAlign: 'right', fontFamily: 'Helvetica-Bold', color: INK, fontSize: 10 },
  barTrack: { width: 110, height: 5, backgroundColor: TINT, borderRadius: 3, marginLeft: 10, overflow: 'hidden' },
  barFill: { height: 5, backgroundColor: WINE, borderRadius: 3 },
  qa: { paddingVertical: 7, borderBottomWidth: 0.5, borderBottomColor: RULE },
  qaQuestion: { fontFamily: 'Helvetica-Bold', fontSize: 9.5, color: INK },
  qaAnswer: { marginTop: 3, fontSize: 10, color: INK },
  quote: { marginTop: 16, padding: 12, backgroundColor: TINT, borderLeftWidth: 3, borderLeftColor: SAND, fontFamily: 'Times-Italic', fontSize: 11, color: INK },
  agree: { marginTop: 6, color: MUTED, fontSize: 9 },
  footer: { position: 'absolute', bottom: 24, left: 48, right: 48, flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 0.5, borderTopColor: RULE, paddingTop: 8, fontSize: 7.5, color: MUTED },
})

const Field = ({ label, value }: { label: string; value: string }) => (
  <View style={s.kv}>
    <Text style={s.kvLabel}>{label}</Text>
    <Text style={s.kvValue}>{value}</Text>
  </View>
)

const SummaryDoc = ({ doc }: { doc: Rec }) => {
  const client = obj(doc.client)
  const pkg = obj(doc.pkg)
  const profile = obj(doc.profile)
  const answers = obj(doc.answers)
  const expectations = obj(doc.expectations)
  const agreement = obj(doc.agreement)
  const t = obj(doc.template) as unknown as Snapshot
  const kindName = KIND_LABEL[doc.kind as TemplateKind] ?? 'Pre-assessment'
  const name = text(profile.fullName) || text(client.name) || 'Klien'
  const questions = [...(t.questions ?? []), ...(t.shared ? [t.shared] : [])]

  return (
    <Document title={`Ringkasan pre-assessment ${name}`} author="Sunil Tolani">
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <View>
            <Text style={s.brand}>SUNIL TOLANI</Text>
            <Text style={s.brandSub}>THE CLARITY ARCHITECT</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={s.docTitle}>Ringkasan pre-assessment</Text>
            <Text style={s.docSub}>{kindName}</Text>
          </View>
        </View>

        <Text style={s.greet}>Terima kasih, {name}.</Text>
        <Text style={s.greetBody}>Anda sudah menyelesaikan pre-assessment. Berikut ringkasan jawaban dan paket Anda untuk disimpan.</Text>

        <View style={s.metaRow}>
          <View style={s.metaCell}>
            <Text style={s.metaLabel}>Invoice</Text>
            <Text style={s.metaValue}>{dash(doc.invoiceNumber)}</Text>
          </View>
          <View style={s.metaCell}>
            <Text style={s.metaLabel}>Layanan</Text>
            <Text style={s.metaValue}>{kindName}</Text>
          </View>
          <View style={s.metaCell}>
            <Text style={s.metaLabel}>Disetujui pada</Text>
            <Text style={s.metaValue}>{DATE_ID(agreement.acceptedAt)}</Text>
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Paket</Text>
          <Field label="Kategori" value={pkg.category === 'free' ? 'Sesi gratis' : 'Paket berbayar'} />
          <Field label="Jumlah sesi" value={`${dash(pkg.sessionCount)} sesi`} />
          <Field label="Durasi sesi" value={`${dash(pkg.sessionDurationMin)} menit`} />
          {Number(pkg.bonusDurationMin) > 0 ? <Field label="Bonus waktu per sesi" value={`hingga ${dash(pkg.bonusDurationMin)} menit`} /> : null}
          <Field label="Masa program" value={`${dash(pkg.programDurationDays)} hari sejak aktif`} />
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Profil</Text>
          <Field label="Nama lengkap" value={dash(profile.fullName)} />
          <Field label="Nama panggilan" value={dash(profile.nickname)} />
          <Field label="WhatsApp" value={dash(profile.whatsapp)} />
          <Field label="Zona waktu" value={dash(profile.timezone)} />
          <Field label="Cara dibantu" value={SUPPORT_LABEL[String(profile.supportStyle)] ?? dash(profile.supportStyle)} />
        </View>

        {t.wheel?.length ? (
          <View style={s.section}>
            <Text style={s.sectionTitle}>{t.wheelTitle}</Text>
            {t.wheel.map((a) => {
              const raw = Number(answers[a.key])
              const n = Number.isFinite(raw) && text(answers[a.key]) ? Math.max(0, Math.min(10, raw)) : null
              return (
                <View key={a.key} style={s.row} wrap={false}>
                  <Text style={s.rowLabel}>{a.label}</Text>
                  <View style={s.barTrack}>
                    <View style={[s.barFill, { width: `${(n ?? 0) * 10}%` }]} />
                  </View>
                  <Text style={s.scoreBox}>{n === null ? '-' : `${n}/10`}</Text>
                </View>
              )
            })}
            {t.priority ? (
              <View style={s.qa} wrap={false}>
                <Text style={s.qaQuestion}>{t.priority.text}</Text>
                <Text style={s.qaAnswer}>{text(answers[t.priority.key]) || 'Belum dijawab'}</Text>
              </View>
            ) : null}
          </View>
        ) : null}

        <View style={s.section}>
          <Text style={s.sectionTitle}>Jawaban Anda</Text>
          {questions.map((q) => (
            <View key={q.key} style={s.qa} wrap={false}>
              <Text style={s.qaQuestion}>{q.text}</Text>
              <Text style={s.qaAnswer}>{text(answers[q.key]) || 'Belum dijawab'}</Text>
            </View>
          ))}
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Harapan</Text>
          {EXPECTATION_KEYS.map((k) => (
            <View key={k} style={s.qa} wrap={false}>
              <Text style={s.qaQuestion}>{EXPECTATION_LABEL[k]}</Text>
              <Text style={s.qaAnswer}>{dash(expectations[k])}</Text>
            </View>
          ))}
        </View>

        <Text style={s.quote}>Setiap perjalanan besar dimulai dari satu langkah kecil. Terima kasih sudah memulai langkah Anda.</Text>
        <Text style={s.agree}>
          Perjanjian ditandatangani sebagai {dash(agreement.signatureName)} pada {DATE_ID(agreement.acceptedAt)} (versi {dash(agreement.version)}).
        </Text>

        <View style={s.footer} fixed>
          <Text>Sunil Tolani · suniltolani.com</Text>
          <Text render={({ pageNumber, totalPages }) => `Halaman ${pageNumber} dari ${totalPages}`} />
        </View>
      </Page>
    </Document>
  )
}

/** The client's own summary. Flags, notes, safety answers and testimonial are never included. */
export const buildAssessmentSummaryPdf = (doc: Rec) => renderToBuffer(<SummaryDoc doc={doc} />)
