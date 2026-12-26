import type { Field } from 'payload'

import { ABOUT, OPENING } from '../content/words'
import { contentGlobal, group, link, links, list, long, photo, row, tabs, text, titled, unused, wide, withEmphasis } from '../content/fields'

const heading = (name = 'heading') => withEmphasis(text(name, 'Judul', 60))
const intro = (max = 160) => long('intro', 'Kalimat pembuka', max)
/** Fields from earlier designs stay in the database, so nothing is lost, but no longer clutter the forms: see `unused`. */
const softEdge = 'Foto pengganti tampil dengan tepi yang dilembutkan.'

/** The same text field in both languages, starting with the words the website already shows. */
const start = (field: Field, defaultValue: string): Field => ({ ...field, defaultValue }) as Field
const noted = (field: Field, description: string): Field => ({ ...field, admin: { ...(field as { admin?: object }).admin, description } }) as Field
const inBoth = (name: string, label: string, description: string, fields: (language: 'en' | 'id') => Field[]): Field =>
  noted(group(name, label, [group('english', 'Bahasa Inggris', fields('en')), group('indonesian', 'Bahasa Indonesia', fields('id'))]), description)

/* ---------- Halaman: teks tiap bagian website ---------- */

export const Home = contentGlobal('Halaman', 'home', 'Beranda', [
  inBoth('opening', 'Kata-kata di layar pertama', 'Ubah di kedua bahasa. Klik EN atau ID di preview untuk melihat masing-masing.', (l) => [
    start(noted(long('title', 'Judul besar', 80), 'Tiap kalimat tampil di baris sendiri. Apit dengan *bintang* supaya miring dan merah.'), OPENING[l].title),
    start(long('body', 'Kalimat pembuka', 260), OPENING[l].body),
  ]),
  row(text('name', 'Nama', 40), text('tagline', 'Julukan', 40)),
  photo('portrait', 'Foto utama', true, softEdge),
  // from the earlier design
  ...unused(
    list('headline', 'Judul utama (tiga baris)', 'Baris', [withEmphasis(text('text', 'Baris', 24))], { min: 3, max: 3 }),
    long('intro', 'Perkenalan', 220),
    long('proof', 'Baris pengalaman', 160),
    text('heroWord', 'Tulisan besar di belakang foto', 20),
    text('badge', 'Tulisan di lencana berputar', 60),
    list('actions', 'Tiga tombol: konsultasi, bicara, kolaborasi', 'Tombol', [row(wide(text('label', 'Tombol', 28), '35%'), wide(text('detail', 'Keterangan', 80), '65%'))], { min: 3, max: 3 }),
    group('roles', 'Peran lo', [
      withEmphasis(text('heading', 'Judul', 40)),
      long('intro', 'Kalimat pembuka', 260),
      list('items', 'Daftar peran', 'Peran', [
        text('title', 'Peran', 40),
        long('text', 'Teks', 240),
        row(text('linkLabel', 'Tulisan link', 40), text('area', 'Topik konsultasi yang dibuka', 60, false), text('url', 'Atau alamat link', 300, false)),
      ]),
    ]),
    group('mirror', 'Which one sounds like you?', [
      text('heading', 'Judul', 60),
      long('intro', 'Kalimat pembuka', 200),
      list('items', 'Kalimat pilihan', 'Kalimat', [text('text', 'Kalimat', 90), row(text('label', 'Label', 20), text('area', 'Topik konsultasi', 60))]),
    ]),
    list('band', 'Pita berjalan (dua baris)', 'Baris', [text('text', 'Baris', 160)], { min: 2, max: 2 }),
  ),
], 'Layar pertama di homepage.')

export const Profile = contentGlobal('Halaman', 'profile', 'Profil', [
  photo('photo', 'Foto profil', true, softEdge),
  inBoth('about', 'Tentang lo, di homepage', 'Ubah di kedua bahasa. Klik EN atau ID di preview untuk melihat masing-masing.', (l) => [
    start(withEmphasis(text('heading', 'Judul', 60)), ABOUT[l].heading),
    start(noted(long('bio', 'Bio', 1200), 'Beri satu baris kosong untuk memulai paragraf baru.'), ABOUT[l].bio),
  ]),
  long('lede', 'Paragraf pembuka', 400),
  text('certifications', 'Sertifikasi', 200),
  titled('values', 'Tiga nilai', 'Nilai', { min: 3, max: 3 }),
  ...unused(
    text('heading', 'Judul', 60),
    list('paragraphs', 'Paragraf', 'Paragraf', [withEmphasis(long('text', 'Paragraf', 500))]),
    long('quote', 'Kutipan', 240),
    text('signoff', 'Kalimat penutup', 120),
  ),
], 'Foto dan bio tampil di homepage, fotonya juga di My Journey. Paragraf pembuka, nilai, dan sertifikasi dibaca mesin pencari dan asisten AI.')

export const FieldsPage = contentGlobal('Halaman', 'page-fields', 'Fields', [titled('items', 'Bidang', 'Bidang'), ...unused(heading(), intro())])

export const MediaPage = contentGlobal('Halaman', 'page-media', 'Media', [
  text('pressHeading', 'Judul daftar press', 40),
  ...unused(
    heading(),
    withEmphasis(long('lede', 'Kalimat pembuka (**tebal** boleh)', 240)),
    text('buttonLabel', 'Tombol', 40),
    photo('photo', 'Foto', true, softEdge),
  ),
], 'Link YouTube dan Spotify ada di menu Link. Daftar press ada di Koleksi.')

export const WritingPage = contentGlobal('Halaman', 'page-writing', 'Tulisan', [
  heading(), list('beliefs', 'Kalimat keyakinan', 'Kalimat', [text('text', 'Kalimat', 80)]),
], 'Dari desain sebelumnya.', true)

export const WorkPage = contentGlobal('Halaman', 'page-work', 'Ajakan kerja sama', [
  heading(),
  list('panels', 'Tiga panel', 'Panel', [text('title', 'Judul', 40), long('text', 'Teks', 220), long('topics', 'Topik', 220), text('buttonLabel', 'Tombol', 40)], { min: 3, max: 3 }),
], 'Dari desain sebelumnya.', true)

export const KnowPage = contentGlobal('Halaman', 'page-know', 'Get to know me', [
  heading(), intro(), text('posterLabel', 'Label video', 40), withEmphasis(text('posterTitle', 'Judul video', 40)),
  text('spotifyHeading', 'Judul Spotify', 80), photo('photo', 'Gambar video', true, softEdge),
  text('followLabel', 'Tombol Spotify', 40), text('watchLabel', 'Tombol YouTube', 40), text('consultLabel', 'Tombol konsultasi', 40),
], 'Dari desain sebelumnya.', true)

const headed = (name: string, label: string) => group(name, label, [heading(), intro(200)])

export const Headings = contentGlobal('Halaman', 'headings', 'In Action & kalimat footer', [
  group('inAction', 'In Action', [
    { name: 'show', label: 'Tampilkan bagian ini di website', type: 'checkbox', defaultValue: false },
    heading(), intro(), text('buttonLabel', 'Tombol', 40),
  ]),
  withEmphasis(text('footerLine', 'Kalimat penutup di footer', 80)),
  ...unused(headed('voices', 'Testimoni'), headed('books', 'Buku'), headed('services', 'Services'), headed('products', 'Digital products')),
], 'Fotonya ada di Koleksi, Foto In Action.')

const form = (name: string, label: string) =>
  group(name, label, [
    text('dialogTitle', 'Judul form', 60), long('dialogSubtitle', 'Kalimat di bawah judul', 200),
    text('header', 'Baris pertama pesan WhatsApp', 60), text('opening', 'Kalimat setelah "Halo Sunil,"', 160),
  ])

export const EngageForms = contentGlobal('Halaman', 'engage', 'Form', [
  tabs(['Konsultasi', [form('consult', 'Konsultasi')]], ['Undangan bicara', [form('speak', 'Undangan bicara')]], ['Kolaborasi', [form('collaborate', 'Kolaborasi')]]),
])

/* ---------- Link ---------- */

export const Navigation = contentGlobal('Link', 'navigation', 'Menu', [
  list('items', 'Link di footer', 'Link', [row(wide(text('label', 'Tulisan', 18), '35%'), wide(text('href', 'Menuju ke', 300), '65%'))]),
  text('ctaLabel', 'Tombol menu', 18),
], 'About, How I Help, Ideas, dan Journey selalu tampil dengan nama yang sama di menu atas dan footer, jadi nama Profile dan Books di sini tidak dipakai. Link lainnya tampil di footer.')

export const LinksPage = contentGlobal('Link', 'links', 'Sosial media & link tombol', [
  tabs(
    ['Sosial media', [links('socials', 'Sosial media (footer)')]],
    ['Link tombol', [
      link('voices', 'Di bawah testimoni'),
      link('booksFoot', 'Di bawah daftar buku'),
      links('media', 'Link di bagian Media'),
      links('writing', 'Link di bawah essay'),
    ]],
    ['YouTube & Spotify', [text('playlistId', 'ID playlist YouTube', 60), text('spotifyShowId', 'ID podcast Spotify', 40)]],
  ),
], 'Link milik satu buku, produk atau artikel diedit di datanya masing-masing.')

/* ---------- Pengaturan ---------- */

export const SiteSettings = contentGlobal('Pengaturan', 'site', 'Google & WhatsApp', [
  tabs(
    ['WhatsApp', [{ ...(text('whatsapp', 'Nomor WhatsApp untuk form', 20) as object), validate: (v: unknown) => /^[0-9]{8,20}$/.test(String(v ?? '')) || 'Angka saja, pakai kode negara, contoh 6281234567890' } as Field]],
    ['Google', [text('seoTitle', 'Judul di Google', 70), long('seoDescription', 'Deskripsi di Google', 160)]],
    ['Saat dibagikan', [
      text('shareTitle', 'Judul saat dibagikan', 70),
      long('shareDescription', 'Deskripsi saat dibagikan', 160),
      photo('shareImage', 'Gambar saat dibagikan (1200 x 630)'),
      text('shareImageAlt', 'Isi gambar saat dibagikan', 160),
    ]],
  ),
])
