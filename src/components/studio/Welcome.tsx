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
  // The client pages (invoices, pre-assessments) are for admins only.
  const isAdmin = Boolean((user as { roles?: string[] } | null | undefined)?.roles?.includes('admin'))
  const modules = MODULES.filter((m) => isAdmin || m.group !== 'Klien')
  const counts = new Map<string, number>()
  await Promise.all(
    modules.flatMap((m) => m.cards)
      .filter((card) => card.path.startsWith('collections/'))
      .map(async (card) => {
        const slug = card.path.split('/')[1]
        const { totalDocs } = await payload.count({ collection: slug as never, overrideAccess: true })
        counts.set(card.path, totalDocs)
      }),
  )
  // Pre-assessments to read: finished or flagged, and not yet marked as read. Admins only, like the list itself.
  const toRead = isAdmin
    ? await payload
        .find({
          collection: 'pre-assessments',
          where: {
            and: [
              { reviewed: { not_equals: true } },
              { or: [{ status: { equals: 'completed' } }, { riskFlag: { equals: true } }, { screeningFlag: { equals: true } }] },
            ],
          },
          sort: '-updatedAt',
          limit: 6,
          depth: 0,
          overrideAccess: true,
        })
        .then((r) => r.docs as unknown as { id: number; client?: { name?: string }; status?: string; riskFlag?: boolean; screeningFlag?: boolean }[])
        .catch(() => [])
    : []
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

      {toRead.length > 0 && (
        <section className="welcome__group welcome__notice" aria-label="Pre-assessment untuk dibaca">
          <h2>
            Pre-assessment untuk dibaca <small>Centang Sudah dibaca setelah lo baca</small>
          </h2>
          <ul className="welcome__cards">
            {toRead.map((d) => (
              <li key={d.id}>
                <Link href={`/studio/collections/pre-assessments/${d.id}`}>
                  <span className="welcome__icon">
                    <Icon paths={ICONS['collections/pre-assessments']} />
                  </span>
                  <strong>{d.client?.name || 'Klien'}</strong>
                  <span className="welcome__text">
                    {d.riskFlag ? 'Tanda risiko: hubungi hari ini' : d.screeningFlag ? 'Bicara dulu sebelum sesi' : 'Selesai diisi'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {modules.map((m) => (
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
