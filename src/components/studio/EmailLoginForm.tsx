'use client'

import React, { useEffect, useState } from 'react'

type Step = 'ask' | 'sending' | 'sent' | 'signing' | 'failed' | 'offline'

const post = (path: string, data: object) =>
  fetch(path, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })

export function EmailLoginForm() {
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<Step>('ask')

  // arriving from the email: sign in at once
  useEffect(() => {
    const token = new URLSearchParams(window.location.hash.slice(1)).get('token')
    if (!token) return
    window.history.replaceState(null, '', window.location.pathname)
    setStep('signing')
    post('/api/auth/verify-link', { token })
      .then((res) => (res.ok ? window.location.replace('/studio') : setStep('failed')))
      .catch(() => setStep('offline'))
  }, [])

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setStep('sending')
    post('/api/auth/request-link', { email })
      .then((res) => setStep(res.ok ? 'sent' : 'offline'))
      .catch(() => setStep('offline'))
  }

  if (step === 'signing') return <p role="status">Sedang masuk…</p>
  if (step === 'sent')
    return <p role="status">Kalau alamat itu terdaftar, link masuk sudah dikirim. Cek inbox (dan folder spam). Link berlaku 15 menit.</p>

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: '1rem' }}>
      {step === 'failed' && <p role="alert">Link sudah dipakai atau kedaluwarsa. Minta link baru.</p>}
      {step === 'offline' && <p role="alert">Tidak bisa menghubungi Studio. Coba lagi.</p>}
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: '0.75rem', background: 'var(--theme-input-bg)', color: 'var(--theme-text)', border: '1px solid var(--theme-elevation-150)' }}
      />
      <button type="submit" className="btn btn--style-primary btn--size-large" disabled={step === 'sending'}>
        {step === 'sending' ? 'Mengirim…' : 'Kirim link masuk'}
      </button>
    </form>
  )
}
