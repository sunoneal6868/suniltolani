import Link from 'next/link'
import type { Payload, TypedUser } from 'payload'
import React from 'react'

import { EXTRA_ICONS, ICONS } from '../../studio/icons'
import { MODULES } from '../../studio/modules'
import { SITE_MAP } from '../../studio/siteMap'
import { Icon } from './Icon'
import { SeedButton } from './SeedButton'
import { SiteMap } from './SiteMap'

type Props = { payload: Payload; user?: TypedUser | null }

const shortcuts = [
  { title: 'Upload gambar', href: '/studio/collections/media/create', icon: EXTRA_ICONS.upload },
  { title: 'Tambah testimoni', href: '/studio/collections/testimonials/create', icon: ICONS['collections/testimonials'] },
  { title: 'Tambah esai', href: '/studio/collections/essays/create', icon: ICONS['collections/essays'] },
]
const invoice = { title: 'Buat invoice', href: '/studio/collections/documents/create', icon: ICONS['collections/documents'] }

/** "Selamat pagi" by the clock in Jakarta. */
export const greeting = (now = new Date()): string => {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Jakarta' }).format(now))
  return hour < 4 ? 'Selamat malam' : hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 19 ? 'Selamat sore' : 'Selamat malam'
}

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
  // what the map already opens is not listed twice
  const mapped = new Set(SITE_MAP.flatMap((p) => p.parts.map((part) => part.path)))
  const left = (keep: (group: string) => boolean) => modules.filter((m) => keep(m.group)).flatMap((m) => m.cards).filter((card) => !mapped.has(card.path))
  const rest = [
    { group: 'Klien', hint: 'Invoice, klien dan pre-assessment', cards: left((g) => g === 'Klien') },
    { group: 'Lainnya', hint: 'Gambar, menu dan pengaturan', cards: left((g) => g !== 'Klien') },
  ].filter((m) => m.cards.length > 0)
  const name = (user as { name?: string } | null | undefined)?.name
  const empty = counts.get('collections/testimonials') === 0

  return (
    <div className="welcome gutter--left gutter--right">
      <header className="welcome__hero">
        <div>
          <h1>
            {greeting()}, <em>{name && name !== 'Admin' ? name : 'Sunil'}</em>
          </h1>
          <p>Pilih bagian website yang mau lo ubah. Perubahan baru tampil setelah lo klik Publikasikan.</p>
        </div>
        <nav aria-label="Aksi cepat" className="welcome__quick">
          {(isAdmin ? [...shortcuts, invoice] : shortcuts).map((s) => (
            <Link key={s.href} href={s.href}>
              <Icon paths={s.icon} />
              {s.title}
            </Link>
          ))}
          <a href="https://suniltolani.com" target="_blank" rel="noopener">
            <Icon paths={EXTRA_ICONS.external} />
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

      {!empty && <SiteMap counts={Object.fromEntries(counts)} />}

      {rest.map((m) => (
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
