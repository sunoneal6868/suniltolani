'use client'

import React, { useState } from 'react'

export function SeedButton() {
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  const run = () => {
    setBusy(true)
    setNote('Menyalin isi website… bisa sampai satu menit.')
    fetch('/api/seed', { method: 'POST', credentials: 'same-origin' })
      .then(async (res) => {
        const body = await res.json()
        setNote(res.ok ? `Selesai: ${body.created} ditambahkan, ${body.skipped} sudah ada.` : body.message || 'Gagal. Coba lagi.')
      })
      .catch(() => setNote('Gagal. Coba lagi.'))
      .finally(() => setBusy(false))
  }

  return (
    <div style={{ marginBottom: '2rem' }}>
      <button type="button" className="btn btn--style-secondary btn--size-medium" onClick={run} disabled={busy}>
        Impor isi website sekarang
      </button>
      <p>Hanya menambahkan yang belum ada. Editan lo tidak ditimpa.</p>
      {note && <p role="status">{note}</p>}
    </div>
  )
}
