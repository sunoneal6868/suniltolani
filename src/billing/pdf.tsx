import { Document, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer'
import React from 'react'

import { serviceName } from './services'

export type DocumentForPdf = {
  type: 'quotation' | 'invoice'
  serviceType?: string | null
  serviceOther?: string | null
  number?: string | null
  status?: string | null
  language?: 'en' | 'id' | null
  date?: string | null
  validUntil?: string | null
  dueDate?: string | null
  client?: { name?: string | null; company?: string | null; email?: string | null; phone?: string | null; address?: string | null } | null
  useQuantity?: boolean | null
  items?: Array<{ description?: string | null; quantity?: number | null; unitPrice?: number | null; amount?: number | null }> | null
  subtotal?: number | null
  discount?: number | null
  taxAmount?: number | null
  total?: number | null
  tax?: { enabled?: boolean | null; ratePercent?: number | null } | null
  bank?: Bank | null
  notes?: string | null
  terms?: string | null
}

export type Bank = { bankName?: string | null; bankBranch?: string | null; accountName?: string | null; accountNumber?: string | null }

export type Profile = Bank & {
  personalName?: string | null
  personalAddress?: string | null
  personalEmail?: string | null
  personalPhone?: string | null
  npwp?: string | null
  defaultTermsEn?: string | null
  defaultTermsId?: string | null
}

/** The bank on the invoice itself wins when it has an account number; otherwise the one in the billing profile. */
export const bankFor = (doc: DocumentForPdf, profile: Profile): Bank =>
  doc.bank?.accountNumber?.trim() ? doc.bank : profile

const T = {
  en: {
    quotation: 'QUOTATION', invoice: 'INVOICE', number: 'Number', issued: 'Issued', dueDate: 'Due date', validUntil: 'Valid until',
    issuedBy: 'From', billTo: 'Bill to', description: 'Description', amount: 'Amount (IDR)', qty: 'Qty', unitPrice: 'Unit price',
    subtotal: 'Subtotal', discount: 'Discount', tax: 'Tax', totalDue: 'Total due', total: 'Total', payment: 'Payment by bank transfer',
    bankName: 'Bank', account: 'Account name', accountNo: 'Account no.', branch: 'Branch', currency: 'Currency: IDR',
    terms: 'Terms & conditions', notes: 'Notes', npwp: 'NPWP', thanks: 'THANK YOU', paid: 'PAID',
  },
  id: {
    quotation: 'PENAWARAN HARGA', invoice: 'INVOICE', number: 'Nomor', issued: 'Tanggal', dueDate: 'Jatuh tempo', validUntil: 'Berlaku sampai',
    issuedBy: 'Dari', billTo: 'Kepada', description: 'Deskripsi', amount: 'Jumlah (IDR)', qty: 'Qty', unitPrice: 'Harga satuan',
    subtotal: 'Subtotal', discount: 'Diskon', tax: 'Pajak', totalDue: 'Total tagihan', total: 'Total', payment: 'Pembayaran lewat transfer bank',
    bankName: 'Bank', account: 'Atas nama', accountNo: 'Nomor rekening', branch: 'Cabang', currency: 'Mata uang: IDR',
    terms: 'Syarat dan ketentuan', notes: 'Catatan', npwp: 'NPWP', thanks: 'TERIMA KASIH', paid: 'LUNAS',
  },
} as const

const INK = '#100F0E'
const WINE = '#81252D'
const SAND = '#BDA784'
const MUTED = '#6B645A'
const RULE = '#DDD5C5'
const PAPER = '#FBF8F1'

const idr = (n: number) => `IDR ${Math.round(n).toLocaleString('id-ID')}`
const dateText = (iso: string | null | undefined, lang: 'en' | 'id') =>
  iso ? new Date(iso).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' }) : ''

const s = StyleSheet.create({
  page: { paddingTop: 0, paddingBottom: 70, paddingHorizontal: 48, fontSize: 9, fontFamily: 'Helvetica', color: INK, backgroundColor: PAPER },
  topBar: { height: 8, backgroundColor: INK, marginHorizontal: -48 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 28 },
  wordmark: { fontFamily: 'Helvetica-Bold', fontSize: 14, letterSpacing: 4, color: INK },
  tagline: { fontSize: 7, letterSpacing: 1.4, color: WINE, marginTop: 4 },
  title: { fontFamily: 'Times-Roman', fontSize: 32, color: INK, marginTop: 22 },
  service: { fontFamily: 'Helvetica-Bold', fontSize: 8, letterSpacing: 1, color: MUTED, textTransform: 'uppercase', marginTop: 6 },
  metaBlock: { alignItems: 'flex-end' },
  metaLabel: { fontSize: 6.5, letterSpacing: 1, color: WINE, textTransform: 'uppercase', marginTop: 8 },
  metaNumber: { fontFamily: 'Helvetica-Bold', fontSize: 11, color: INK, marginTop: 2 },
  metaValue: { fontSize: 9, marginTop: 2 },
  rule: { height: 1, backgroundColor: SAND, marginTop: 20, marginBottom: 16 },
  two: { flexDirection: 'row', justifyContent: 'space-between' },
  col: { width: '47%' },
  label: { fontSize: 7, letterSpacing: 1, color: WINE, textTransform: 'uppercase', marginBottom: 6 },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 11, marginBottom: 3 },
  line: { lineHeight: 1.45, color: INK },
  thead: { flexDirection: 'row', backgroundColor: INK, paddingVertical: 8, paddingHorizontal: 10, marginTop: 24 },
  th: { fontFamily: 'Helvetica-Bold', fontSize: 7.5, letterSpacing: 0.8, color: '#FFFFFF', textTransform: 'uppercase' },
  row: { flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 10, borderBottomWidth: 0.5, borderBottomColor: RULE },
  cDesc: { flex: 6, lineHeight: 1.4 },
  cAmt: { flex: 2, textAlign: 'right' },
  cQty: { flex: 1, textAlign: 'right' },
  cUnit: { flex: 2, textAlign: 'right' },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  payBlock: { width: '46%' },
  sums: { width: '44%' },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4, paddingHorizontal: 6 },
  totalBox: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: WINE, paddingVertical: 11, paddingHorizontal: 12, marginTop: 6 },
  totalText: { fontFamily: 'Helvetica-Bold', fontSize: 9, letterSpacing: 1, color: '#FFFFFF', textTransform: 'uppercase' },
  totalAmt: { fontFamily: 'Helvetica-Bold', fontSize: 11, color: '#FFFFFF' },
  notes: { marginTop: 22 },
  footer: { position: 'absolute', bottom: 0, left: 48, right: 48, paddingBottom: 26 },
  footRule: { height: 1, backgroundColor: SAND, marginBottom: 10 },
  footRow: { flexDirection: 'row', justifyContent: 'space-between' },
  watermark: { position: 'absolute', top: 330, left: 0, right: 0, alignItems: 'center', transform: 'rotate(-30deg)' },
  watermarkText: { fontFamily: 'Helvetica-Bold', fontSize: 120, letterSpacing: 10, color: WINE, opacity: 0.12 },
})

const DocumentPdf = ({ doc, profile, lang }: { doc: DocumentForPdf; profile: Profile; lang: 'en' | 'id' }) => {
  const t = T[lang]
  const isInvoice = doc.type === 'invoice'
  const isPaid = isInvoice && doc.status === 'paid'
  const rate = doc.tax?.enabled ? Number(doc.tax.ratePercent ?? 0) : 0
  const items = doc.items ?? []
  const withQty = Boolean(doc.useQuantity)
  const discount = Number(doc.discount ?? 0)
  const sender = profile.personalName || 'Sunil Tolani'
  const service = serviceName(doc.serviceType, doc.serviceOther, lang)
  const clientLines = [doc.client?.company, doc.client?.address, doc.client?.email, doc.client?.phone].filter(Boolean) as string[]
  const senderLines = [profile.personalAddress, profile.personalEmail, profile.personalPhone, profile.npwp ? `${t.npwp}: ${profile.npwp}` : ''].filter(Boolean) as string[]
  const bank = bankFor(doc, profile)
  const bankLines = [
    bank.bankName && `${t.bankName}: ${bank.bankName}`,
    bank.bankBranch && `${t.branch}: ${bank.bankBranch}`,
    bank.accountName && `${t.account}: ${bank.accountName}`,
    bank.accountNumber && `${t.accountNo}: ${bank.accountNumber}`,
  ].filter(Boolean) as string[]
  return (
    <Document title={`${doc.number ?? ''} ${isInvoice ? t.invoice : t.quotation}`} author={sender} creator="suniltolani.com">
      <Page size="A4" style={s.page}>
        {isPaid ? (
          <View style={s.watermark} fixed>
            <Text style={s.watermarkText}>{t.paid}</Text>
          </View>
        ) : null}
        <View style={s.topBar} fixed />
        <View style={s.header}>
          <View>
            <Text style={s.wordmark}>SUNIL TOLANI</Text>
            <Text style={s.tagline}>THE CLARITY ARCHITECT</Text>
            <Text style={s.title}>{isInvoice ? t.invoice : t.quotation}</Text>
            {service ? <Text style={s.service}>{service}</Text> : null}
          </View>
          <View style={s.metaBlock}>
            <Text style={s.metaLabel}>{t.number}</Text>
            <Text style={s.metaNumber}>{doc.number ?? ''}</Text>
            <Text style={s.metaLabel}>{t.issued}</Text>
            <Text style={s.metaValue}>{dateText(doc.date, lang)}</Text>
            {isInvoice && doc.dueDate ? (
              <>
                <Text style={s.metaLabel}>{t.dueDate}</Text>
                <Text style={s.metaValue}>{dateText(doc.dueDate, lang)}</Text>
              </>
            ) : null}
            {!isInvoice && doc.validUntil ? (
              <>
                <Text style={s.metaLabel}>{t.validUntil}</Text>
                <Text style={s.metaValue}>{dateText(doc.validUntil, lang)}</Text>
              </>
            ) : null}
          </View>
        </View>

        <View style={s.rule} />

        <View style={s.two}>
          <View style={s.col}>
            <Text style={s.label}>{t.issuedBy}</Text>
            <Text style={s.name}>{sender}</Text>
            {senderLines.map((l, i) => (
              <Text key={`s${i}`} style={s.line}>{l}</Text>
            ))}
          </View>
          <View style={s.col}>
            <Text style={s.label}>{t.billTo}</Text>
            <Text style={s.name}>{doc.client?.name ?? ''}</Text>
            {clientLines.map((l, i) => (
              <Text key={`c${i}`} style={s.line}>{l}</Text>
            ))}
          </View>
        </View>

        <View style={s.thead}>
          <Text style={[s.th, s.cDesc]}>{t.description}</Text>
          {withQty ? <Text style={[s.th, s.cQty]}>{t.qty}</Text> : null}
          {withQty ? <Text style={[s.th, s.cUnit]}>{t.unitPrice}</Text> : null}
          <Text style={[s.th, s.cAmt]}>{t.amount}</Text>
        </View>
        {items.map((it, i) => (
          <View key={i} style={s.row} wrap={false}>
            <Text style={s.cDesc}>{it.description ?? ''}</Text>
            {withQty ? <Text style={s.cQty}>{String(it.quantity ?? 0)}</Text> : null}
            {withQty ? <Text style={s.cUnit}>{Math.round(Number(it.unitPrice ?? 0)).toLocaleString('id-ID')}</Text> : null}
            <Text style={s.cAmt}>{Math.round(Number(it.amount ?? 0)).toLocaleString('id-ID')}</Text>
          </View>
        ))}

        <View style={s.bottom} wrap={false}>
          <View style={s.payBlock}>
            {isInvoice && bankLines.length ? (
              <>
                <Text style={s.label}>{t.payment}</Text>
                {bankLines.map((l, i) => (
                  <Text key={`b${i}`} style={s.line}>{l}</Text>
                ))}
                <Text style={s.line}>{t.currency}</Text>
              </>
            ) : null}
          </View>
          <View style={s.sums}>
            <View style={s.sumRow}><Text>{t.subtotal}</Text><Text>{idr(doc.subtotal ?? 0)}</Text></View>
            {discount > 0 ? <View style={s.sumRow}><Text>{t.discount}</Text><Text>- {idr(discount)}</Text></View> : null}
            {doc.tax?.enabled ? <View style={s.sumRow}><Text>{t.tax} ({rate}%)</Text><Text>{idr(doc.taxAmount ?? 0)}</Text></View> : null}
            <View style={s.totalBox}>
              <Text style={s.totalText}>{isInvoice ? t.totalDue : t.total}</Text>
              <Text style={s.totalAmt}>{idr(doc.total ?? 0)}</Text>
            </View>
          </View>
        </View>

        {doc.notes ? (
          <View style={s.notes} wrap={false}>
            <Text style={s.label}>{t.notes}</Text>
            <Text style={s.line}>{doc.notes}</Text>
          </View>
        ) : null}
        {doc.terms ? (
          <View style={s.notes} wrap={false}>
            <Text style={s.label}>{t.terms}</Text>
            <Text style={s.line}>{doc.terms}</Text>
          </View>
        ) : null}

        <View style={s.footer} fixed>
          <View style={s.footRule} />
          <View style={s.footRow}>
            <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9, color: INK }}>suniltolani.com</Text>
            <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 8.5, color: WINE, letterSpacing: 1 }}>{t.thanks}</Text>
          </View>
        </View>
      </Page>
    </Document>
  )
}

export const buildDocumentPdf = (doc: DocumentForPdf, profile: Profile) => {
  const lang = doc.language === 'en' ? 'en' : 'id'
  const terms = doc.terms || (lang === 'id' ? profile.defaultTermsId : profile.defaultTermsEn) || null
  return renderToBuffer(<DocumentPdf doc={{ ...doc, terms }} profile={profile} lang={lang} />)
}
