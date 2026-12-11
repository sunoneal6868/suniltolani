'use client'

import { useDocumentInfo, useForm, useFormFields, useFormProcessing } from '@payloadcms/ui'
import React, { useEffect, useState } from 'react'

import { templateFor } from '../../billing/services'

const bar: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 14,
  marginTop: 36,
  paddingTop: 22,
  borderTop: '1px solid var(--theme-elevation-150)',
}
const big: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '14px 22px',
  borderRadius: 8,
  fontSize: 15,
  fontWeight: 600,
  textDecoration: 'none',
  border: 'none',
  cursor: 'pointer',
  color: '#fff',
}
const WINE = '#81252D'
const INK = '#2b2824'
const err: React.CSSProperties = { color: '#E5484D', fontSize: 14 }

const copy = async (text: string, done: (v: boolean) => void) => {
  await navigator.clipboard.writeText(text)
  done(true)
  setTimeout(() => done(false), 2000)
}

/** On a paid Life, Business or Hypnotherapy invoice: makes the pre-assessment link and a WhatsApp message to copy. */
const AssessmentLink: React.FC<{ invoiceId: number | string; clientName: string; savedAt: number }> = ({ invoiceId, clientName, savedAt }) => {
  const [code, setCode] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    let alive = true
    fetch(`/api/pre-assessments?where[invoice][equals]=${invoiceId}&limit=1&depth=0`, { credentials: 'include' })
      .then((r) => r.json())
      .then((b: { docs?: { code?: string }[] }) => {
        if (alive && b.docs?.[0]?.code) setCode(b.docs[0].code)
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [invoiceId, savedAt])
  const url = code ? `${window.location.origin}/pre-assessment/${code}` : ''
  const create = async () => {
    setMessage(null)
    const res = await fetch(`/api/pre-assessments/from-invoice/${invoiceId}`, { method: 'POST', credentials: 'include' })
    const body = (await res.json().catch(() => ({}))) as { doc?: { code?: string }; message?: string }
    if (!res.ok || !body.doc?.code) return setMessage(body.message || 'Link pre-assessment belum bisa dibuat.')
    setCode(body.doc.code)
  }
  const text = () =>
    `Halo ${clientName.split(/\s+/)[0] || 'Bapak/Ibu'}, pembayaran Anda sudah saya terima. Terima kasih. Sebelum sesi pertama, mohon isi pre-assessment singkat di tautan ini, sekitar 20 sampai 30 menit: ${url}. Jawaban tersimpan otomatis, jadi Anda bisa berhenti dan melanjutkan kapan saja.`
  return (
    <div style={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <strong style={{ width: '100%', fontSize: 14 }}>Pre-assessment</strong>
      {!code ? (
        <button type="button" onClick={() => void create()} style={{ ...big, background: WINE }}>
          Buat link pre-assessment
        </button>
      ) : (
        <>
          <code style={{ fontSize: 14, wordBreak: 'break-all' }}>{url}</code>
          <button type="button" onClick={() => void copy(text(), setCopied)} style={{ ...big, background: WINE }}>
            {copied ? 'Pesan disalin' : 'Salin pesan WhatsApp'}
          </button>
        </>
      )}
      {message ? <span style={err}>{message}</span> : null}
    </div>
  )
}

/** Copies a WhatsApp message with a link to this PDF. The link works without signing in. */
const ShareLink: React.FC<{ invoiceId: number | string; clientName: string; type: string }> = ({ invoiceId, clientName, type }) => {
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const copyMessage = async () => {
    setMessage(null)
    const res = await fetch(`/api/documents/${invoiceId}/share-link`, { credentials: 'include' })
    const body = (await res.json().catch(() => ({}))) as { url?: string; error?: string }
    if (!res.ok || !body.url) return setMessage(body.error || 'Link belum bisa dibuat.')
    const what = type === 'invoice' ? 'invoice' : 'penawaran'
    await copy(`Halo ${clientName.split(/\s+/)[0] || 'Bapak/Ibu'}, berikut ${what} dari saya. PDF-nya bisa diunduh di sini: ${body.url}`, setCopied)
  }
  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
      <button type="button" onClick={() => void copyMessage()} style={{ ...big, background: INK }}>
        {copied ? 'Pesan disalin' : 'Salin link PDF untuk WhatsApp'}
      </button>
      {message ? <span style={err}>{message}</span> : null}
    </span>
  )
}

/** Bottom of an invoice: Save, Download PDF, the WhatsApp link, and the pre-assessment link once it is paid. */
export const DocumentActions: React.FC = () => {
  const { id, lastUpdateTime } = useDocumentInfo()
  const { submit } = useForm()
  const processing = useFormProcessing()
  const type = useFormFields(([f]) => f.type?.value as string | undefined)
  const status = useFormFields(([f]) => f.status?.value as string | undefined)
  const service = useFormFields(([f]) => f.serviceType?.value as string | undefined)
  const clientName = (useFormFields(([f]) => f['client.name']?.value as string | undefined) ?? '').trim()
  const withTemplate = Boolean(templateFor(service))
  return (
    <div style={bar}>
      <button type="button" onClick={() => void submit()} disabled={processing} style={{ ...big, background: WINE, opacity: processing ? 0.6 : 1 }}>
        Simpan
      </button>
      {id ? (
        <a href={`/api/documents/${id}/pdf`} download style={{ ...big, background: INK }}>
          Unduh PDF
        </a>
      ) : (
        <span style={{ opacity: 0.7 }}>Simpan dulu. Tombol PDF muncul di sini setelahnya.</span>
      )}
      {id ? <ShareLink invoiceId={id} clientName={clientName} type={type ?? ''} /> : null}
      {id && type === 'invoice' && status === 'paid' && withTemplate ? (
        <AssessmentLink invoiceId={id} clientName={clientName} savedAt={lastUpdateTime} />
      ) : null}
      {id && type === 'invoice' && withTemplate && status !== 'paid' ? (
        <span style={{ opacity: 0.7, width: '100%' }}>Link pre-assessment muncul di sini setelah invoice ditandai Lunas dan disimpan.</span>
      ) : null}
    </div>
  )
}

export default DocumentActions
