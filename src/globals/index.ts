import type { Field } from 'payload'

import { contentGlobal, group, link, links, list, long, photo, text, titled, withEmphasis } from '../content/fields'

const heading = (name = 'heading') => withEmphasis(text(name, 'Judul', 60))
const intro = (max = 160) => long('intro', 'Kalimat pembuka', max)
const softEdge = 'Foto pengganti tampil dengan tepi yang dilembutkan.'

/* ---------- Halaman: teks tiap bagian website ---------- */

export const Home = contentGlobal('Halaman', 'home', 'Beranda', [
  text('name', 'Nama', 40),
  text('tagline', 'Julukan', 40),
  list('headline', 'Judul utama (tiga baris)', [withEmphasis(text('text', 'Baris', 24))], { min: 3, max: 3 }),
  long('intro', 'Perkenalan', 220),
  long('proof', 'Baris pengalaman', 160),
  text('heroWord', 'Tulisan besar di belakang foto', 20),
  photo('portrait', 'Foto utama', true, softEdge),
  text('badge', 'Tulisan di lencana berputar', 60),
  list('actions', 'Tiga tombol: konsultasi, bicara, kolaborasi', [text('label', 'Tombol', 28), text('detail', 'Keterangan', 80)], { min: 3, max: 3 }),
  group('roles', 'Peran lo', [
    withEmphasis(text('heading', 'Judul', 40)),
    long('intro', 'Kalimat pembuka', 260),
    list('items', 'Daftar peran', [text('title', 'Peran', 40), long('text', 'Teks', 240), text('linkLabel', 'Tulisan link', 40), text('area', 'Topik konsultasi yang dibuka', 60, false), text('url', 'Atau alamat link', 300, false)]),
  ]),
  group('mirror', 'Which one sounds like you?', [
    text('heading', 'Judul', 60),
    long('intro', 'Kalimat pembuka', 200),
    list('items', 'Kalimat pilihan', [text('text', 'Kalimat', 90), text('label', 'Label', 20), text('area', 'Topik konsultasi', 60)]),
  ]),
  list('band', 'Pita berjalan (dua baris)', [text('text', 'Baris', 160)], { min: 2, max: 2 }),
], 'Bagian paling atas website sampai pita berjalan.')

export const Profile = contentGlobal('Halaman', 'profile', 'Profil', [
  text('heading', 'Judul', 60),
  long('lede', 'Paragraf pembuka', 400),
  list('paragraphs', 'Paragraf', [withEmphasis(long('text', 'Paragraf', 500))]),
  long('quote', 'Kutipan', 240),
  titled('values', 'Tiga nilai', { min: 3, max: 3 }),
  text('signoff', 'Kalimat penutup', 120),
  text('certifications', 'Sertifikasi', 200),
  photo('photo', 'Foto profil', true, softEdge),
])

export const FieldsPage = contentGlobal('Halaman', 'page-fields', 'Fields', [heading(), intro(), titled('items', 'Bidang')])

export const MediaPage = contentGlobal('Halaman', 'page-media', 'Media', [
  heading(),
  withEmphasis(long('lede', 'Kalimat pembuka (**tebal** boleh)', 240)),
  text('buttonLabel', 'Tombol', 40),
  photo('photo', 'Foto', true, softEdge),
  text('pressHeading', 'Judul daftar press', 40),
], 'Link YouTube dan Spotify ada di menu Link. Daftar press ada di Koleksi.')

export const WritingPage = contentGlobal('Halaman', 'page-writing', 'Tulisan', [
  heading(), list('beliefs', 'Kalimat keyakinan', [text('text', 'Kalimat', 80)]),
], 'Daftar essay ada di Koleksi.')

export const WorkPage = contentGlobal('Halaman', 'page-work', 'Ajakan kerja sama', [
  heading(),
  list('panels', 'Tiga panel', [text('title', 'Judul', 40), long('text', 'Teks', 220), long('topics', 'Topik', 220), text('buttonLabel', 'Tombol', 40)], { min: 3, max: 3 }),
])

export const KnowPage = contentGlobal('Halaman', 'page-know', 'Get to know me', [
  heading(), intro(), text('posterLabel', 'Label video', 40), withEmphasis(text('posterTitle', 'Judul video', 40)),
  text('spotifyHeading', 'Judul Spotify', 80), photo('photo', 'Gambar video', true, softEdge),
  text('followLabel', 'Tombol Spotify', 40), text('watchLabel', 'Tombol YouTube', 40), text('consultLabel', 'Tombol konsultasi', 40),
], 'ID playlist dan Spotify ada di menu Link.')

const headed = (name: string, label: string, extra: Field[] = []) => group(name, label, [heading(), intro(200), ...extra])

export const Headings = contentGlobal('Halaman', 'headings', 'Judul section', [
  headed('voices', 'Testimoni'),
  group('inAction', 'In Action', [
    { name: 'show', label: 'Tampilkan bagian ini di website', type: 'checkbox', defaultValue: false },
    heading(), intro(), text('buttonLabel', 'Tombol', 40),
  ]),
  headed('books', 'Buku'),
  headed('services', 'Services'),
  headed('products', 'Digital products'),
  withEmphasis(text('footerLine', 'Kalimat penutup di footer', 80)),
], 'Judul bagian yang daftar isinya ada di Koleksi.')

const form = (name: string, label: string) =>
  group(name, label, [
    text('dialogTitle', 'Judul form', 60), long('dialogSubtitle', 'Kalimat di bawah judul', 200),
    text('header', 'Baris pertama pesan WhatsApp', 60), text('opening', 'Kalimat setelah "Halo Sunil,"', 160),
  ])

export const EngageForms = contentGlobal('Halaman', 'engage', 'Form', [form('consult', 'Konsultasi'), form('speak', 'Undangan bicara'), form('collaborate', 'Kolaborasi')])

/* ---------- Link ---------- */

export const Navigation = contentGlobal('Link', 'navigation', 'Menu', [
  list('items', 'Menu di atas', [text('label', 'Tulisan', 18), text('href', 'Menuju ke', 300)]),
  text('ctaLabel', 'Tombol menu', 18),
])

export const LinksPage = contentGlobal('Link', 'links', 'Sosial media & link tombol', [
  links('socials', 'Sosial media (footer)'),
  link('voices', 'Di bawah testimoni'),
  link('booksFoot', 'Di bawah daftar buku'),
  links('media', 'Link di bagian Media'),
  links('writing', 'Link di bawah essay'),
  text('playlistId', 'ID playlist YouTube', 60),
  text('spotifyShowId', 'ID podcast Spotify', 40),
], 'Link milik satu buku, produk atau artikel diedit di datanya masing-masing.')

/* ---------- Pengaturan ---------- */

export const SiteSettings = contentGlobal('Pengaturan', 'site', 'Google & WhatsApp', [
  { ...(text('whatsapp', 'Nomor WhatsApp untuk form', 20) as object), validate: (v: unknown) => /^[0-9]{8,20}$/.test(String(v ?? '')) || 'Angka saja, pakai kode negara, contoh 6281234567890' } as Field,
  text('seoTitle', 'Judul di Google', 70),
  long('seoDescription', 'Deskripsi di Google', 160),
  text('shareTitle', 'Judul saat dibagikan', 70),
  long('shareDescription', 'Deskripsi saat dibagikan', 160),
  text('shareImageAlt', 'Isi gambar saat dibagikan', 160),
  photo('shareImage', 'Gambar saat dibagikan (1200 x 630)'),
])
