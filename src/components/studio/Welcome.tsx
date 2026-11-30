import Link from 'next/link'
import type { Payload, TypedUser } from 'payload'
import React from 'react'

import { MODULES } from '../../studio/modules'
import { SeedButton } from './SeedButton'

type Props = { payload: Payload; user?: TypedUser | null }

const shortcuts = [
  ['Upload gambar', '/studio/collections/media/create'],
  ['Tambah testimoni', '/studio/collections/testimonials/create'],
  ['Tambah foto In Action', '/studio/collections/gallery/create'],
] as const

export async function Welcome({ payload, user }: Props) {
  const counts = new Map<string, number>()
  await Promise.all(
    MODULES.flatMap((m) => m.cards)
      .filter((card) => card.path.startsWith('collections/'))
      .map(async (card) => {
        const slug = card.path.split('/')[1]
        const { totalDocs } = await payload.count({ collection: slug as never, overrideAccess: true })
        counts.set(card.path, totalDocs)
      }),
  )
  const name = (user as { name?: string } | null | undefined)?.name
  const empty = counts.get('collections/testimonials') === 0

  return (
    <div className="welcome gutter--left gutter--right">
      <header className="welcome__head">
        <h1>Selamat datang{name && name !== 'Admin' ? `, ${name}` : ', Sunil'}</h1>
        <p>Pilih bagian yang mau diubah. Perubahan baru tampil setelah di-Publish.</p>
        <nav className="welcome__shortcuts" aria-label="Pintasan">
          {shortcuts.map(([label, href]) => (
            <Link key={href} href={href} className="welcome__button">
              {label}
            </Link>
          ))}
          <a href="https://suniltolani.com" target="_blank" rel="noopener" className="welcome__button welcome__button--quiet">
            Lihat website
          </a>
        </nav>
      </header>

      {empty && (
        <section className="welcome__import">
          <h2>Isi Studio masih kosong</h2>
          <SeedButton />
        </section>
      )}

      {MODULES.map((m) => (
        <section key={m.group} className="welcome__group">
          <h2>
            {m.group} <small>{m.hint}</small>
          </h2>
          <ul>
            {m.cards.map((card) => (
              <li key={card.path}>
                <Link href={`/studio/${card.path}`}>
                  <strong>{card.title}</strong>
                  <span>{card.text}</span>
                  {counts.has(card.path) && <em>{counts.get(card.path)} data</em>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
