'use client'

import { useDocumentInfo, useFormFields } from '@payloadcms/ui'
import React, { useState } from 'react'

const box: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 12,
  padding: '16px 0 20px',
  marginBottom: 8,
  borderBottom: '1px solid var(--theme-elevation-150)',
}
const btn: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '12px 18px',
  borderRadius: 8,
  fontSize: 14,
  fontWeight: 600,
  textDecoration: 'none',
  border: 'none',
  cursor: 'pointer',
  color: '#fff',
}
const WINE = '#81252D'
const INK = '#2b2824'

/** Top of a pre-assessment in the Studio: the client link, the export, ending the program, and the testimonial link. */
export const AssessmentActions: React.FC = () => {
  const { id } = useDocumentInfo()
  const code = (useFormFields(([f]) => f.code?.value as string | undefined) ?? '').trim()
  const endedAt = useFormFields(([f]) => f.programEndedAt?.value as string | undefined)
  const clientName = (useFormFields(([f]) => f['client.name']?.value as string | undefined) ?? '').trim()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  if (!id) return <div style={box}><span style={{ opacity: 0.7 }}>Pre-assessment dibuat dari invoice yang sudah lunas.</span></div>

  const link = code ? `${window.location.origin}/pre-assessment/${code}` : ''
  const testimonialUrl = `${link}?testimoni=1`
  const first = clientName.split(/\s+/)[0] || 'Bapak/Ibu'

  const copy = async (what: string, text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(what)
    setTimeout(() => setCopied(null), 2000)
  }

  const endProgram = async () => {
    if (!window.confirm('Akhiri program? Link testimoni akan aktif untuk klien.')) return
    setBusy(true)
    setMessage(null)
    try {
      const res = await fetch(`/api/pre-assessments/${id}/end-program`, { method: 'POST', credentials: 'include' })
      const body = (await res.json().catch(() => ({}))) as { message?: string }
      if (!res.ok) {
        setMessage(body.message || 'Program belum bisa diakhiri.')
        setBusy(false)
        return
      }
      // Reload so the form shows the saved date and nothing stale gets saved over it.
      window.location.reload()
    } catch {
      setMessage('Koneksi terputus. Coba lagi.')
      setBusy(false)
    }
  }

  return (
    <div style={box}>
      {link ? (
        <>
          <code style={{ fontSize: 13, wordBreak: 'break-all', width: '100%' }}>{link}</code>
          <button
            type="button"
            onClick={() => void copy('link', `Halo ${first}, ini tautan pre-assessment sebelum sesi pertama, sekitar 20 sampai 30 menit: ${link}. Jawaban tersimpan otomatis, jadi Anda bisa berhenti dan melanjutkan kapan saja.`)}
            style={{ ...btn, background: WINE }}
          >
            {copied === 'link' ? 'Pesan disalin' : 'Salin pesan WhatsApp'}
          </button>
        </>
      ) : null}
      <a href={`/api/pre-assessments/${id}/export-txt`} target="_blank" rel="noopener" style={{ ...btn, background: INK }}>
        Unduh jawaban (TXT)
      </a>
      {!endedAt ? (
        <button type="button" onClick={() => void endProgram()} disabled={busy} style={{ ...btn, background: INK, opacity: busy ? 0.6 : 1 }}>
          {busy ? 'Memproses…' : 'Akhiri program (semua sesi selesai)'}
        </button>
      ) : (
        <>
          <span style={{ fontSize: 14, width: '100%' }}>Program selesai. Link testimoni aktif: {testimonialUrl}</span>
          <button
            type="button"
            onClick={() => void copy('testi', `Halo ${first}, terima kasih sudah menyelesaikan program bersama saya. Kalau berkenan, boleh bagikan pengalaman Anda di tautan ini: ${testimonialUrl}. Anda boleh melewatkan pertanyaan mana pun, dan memilih sendiri tampilan nama Anda.`)}
            style={{ ...btn, background: WINE }}
          >
            {copied === 'testi' ? 'Pesan disalin' : 'Salin pesan testimoni'}
          </button>
        </>
      )}
      {message ? <span style={{ color: '#E5484D', fontSize: 14, width: '100%' }}>{message}</span> : null}
    </div>
  )
}

export default AssessmentActions
