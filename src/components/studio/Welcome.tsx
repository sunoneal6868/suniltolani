import Link from 'next/link'
import type { Payload, TypedUser } from 'payload'
import React from 'react'

import { EXTRA_ICONS, ICONS } from '../../studio/icons'
import { MODULES } from '../../studio/modules'
import { Icon } from './Icon'
import { SeedButton } from './SeedButton'

type Props = { payload: Payload; user?: TypedUser | null }

const shortcuts = [
  { title: 'Ganti judul utama', text: 'Baris besar di atas website', href: '/studio/globals/home', icon: ICONS['globals/home'] },
  { title: 'Upload gambar', text: 'Foto atau logo baru', href: '/studio/collections/media/create', icon: EXTRA_ICONS.upload },
  { title: 'Tambah testimoni', text: 'Kutipan klien baru', href: '/studio/collections/testimonials/create', icon: ICONS['collections/testimonials'] },
  { title: 'Tambah foto In Action', text: 'Speaking atau workshop', href: '/studio/collections/gallery/create', icon: ICONS['collections/gallery'] },
]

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
      <header className="welcome__hero">
        <div>
          <p className="welcome__eyebrow">suniltolani.com</p>
          <h1>Selamat datang, {name && name !== 'Admin' ? name : 'Sunil'}</h1>
          <ol className="welcome__steps">
            <li>Pilih bagian</li>
            <li>Ubah teks atau gambar</li>
            <li>Klik Publikasikan</li>
          </ol>
        </div>
        <a href="https://suniltolani.com" target="_blank" rel="noopener" className="welcome__site">
          Lihat website <Icon paths={EXTRA_ICONS.external} />
        </a>
      </header>

      <nav aria-label="Aksi cepat">
        <ul className="welcome__quick">
          {shortcuts.map((s) => (
            <li key={s.href}>
              <Link href={s.href}>
                <span className="welcome__icon">
                  <Icon paths={s.icon} />
                </span>
                <strong>{s.title}</strong>
                <span className="welcome__text">{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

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
          <ul className="welcome__cards">
            {m.cards.map((card) => (
              <li key={card.path}>
                <Link href={`/studio/${card.path}`}>
                  <span className="welcome__icon">
                    <Icon paths={ICONS[card.path]} />
                  </span>
                  <strong>{card.title}</strong>
                  <span className="welcome__text">{card.text}</span>
                  {counts.has(card.path) && (
                    <em className="welcome__count" title={`${counts.get(card.path)} data`}>
                      {counts.get(card.path)}
                    </em>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
