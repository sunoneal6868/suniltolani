import { contentCollection, links, long, photo, row, text, unused, wide } from '../content/fields'

export const Testimonials = contentCollection(
  'testimonials',
  { singular: 'Testimoni', plural: 'Testimoni' },
  'name',
  { about: 'Tiga testimoni tampil di homepage: satu besar, dua di sampingnya.', columns: ['name', 'quote', 'role'] },
  [
    long('quote', 'Kata mereka', 600),
    row(text('name', 'Nama', 60), text('role', 'Jabatan dan perusahaan', 80)),
    ...unused(text('relation', 'Hubungan dengan lo', 40)),
  ],
)

export const Books = contentCollection(
  'books',
  { singular: 'Buku', plural: 'Buku' },
  'title',
  { about: 'Buku dan ebook di bagian buku. Yang tanpa link tampil sebagai tidak dijual.', columns: ['title', 'cover', 'lang'] },
  [
    row(
      wide(text('title', 'Judul', 60), '65%'),
      wide({ name: 'lang', label: 'Bahasa deskripsi', type: 'select', required: true, defaultValue: 'id', options: [{ label: 'Indonesia', value: 'id' }, { label: 'Inggris', value: 'en' }] }, '35%'),
    ),
    long('description', 'Deskripsi', 220),
    photo('cover', 'Cover'),
    { name: 'featured', label: 'Tampilkan besar di paling atas', type: 'checkbox', defaultValue: false },
    links('links', 'Link beli atau baca (kosongkan kalau tidak dijual)'),
  ],
)

export const Ventures = contentCollection(
  'ventures',
  { singular: 'Service atau produk', plural: 'Services & produk' },
  'name',
  { about: 'Daftar usaha dan produk di halaman My Journey. Deskripsinya dibaca Google dan asisten AI.', columns: ['name', 'role', 'url'] },
  [
    row(text('name', 'Nama', 40), text('role', 'Peran lo', 40)),
    text('url', 'Alamat website', 300),
    long('description', 'Deskripsi', 260),
    { name: 'kind', label: 'Jenis', type: 'select', required: true, defaultValue: 'product', options: [{ label: 'Service', value: 'service' }, { label: 'Digital product', value: 'product' }] },
    ...unused(
      { name: 'look', label: 'Gaya gambar', type: 'select', required: true, defaultValue: 'logo', options: [
        { label: 'Logo', value: 'logo' }, { label: 'Logo (jarak Sukha Tumuwuh)', value: 'sukha' }, { label: 'Logo (jarak KinerjaTim)', value: 'kinerja' }, { label: 'Foto produk', value: 'photo' }, { label: 'Nama sebagai tulisan', value: 'word' },
      ] },
      photo('logo', 'Logo atau foto', false),
      text('wordmarkTagline', 'Kalimat di bawah nama', 80, false),
    ),
  ],
)

export const Gallery = contentCollection(
  'gallery',
  { singular: 'Foto In Action', plural: 'Foto In Action' },
  'title',
  { about: 'Foto speaking dan workshop. Bagiannya dinyalakan di Halaman, In Action & kalimat footer.', columns: ['title', 'photo', 'place'] },
  [photo('photo', 'Foto'), row(text('title', 'Nama acara', 60), text('type', 'Jenis (Speaking, Workshop...)', 30, false), text('place', 'Kota', 40, false))],
)

export const Press = contentCollection(
  'press',
  { singular: 'Liputan press', plural: 'Press' },
  'title',
  { about: 'Daftar liputan media di halaman My Journey.', columns: ['title', 'url'] },
  [row(wide(text('title', 'Nama media', 60), '35%'), wide(text('url', 'Alamat artikel', 600), '65%'))],
)

export const Essays = contentCollection(
  'essays',
  { singular: 'Essay', plural: 'Essay' },
  'title',
  { about: 'Dua esai teratas tampil di homepage.', columns: ['title', 'category', 'date'] },
  [
    text('title', 'Judul', 140),
    text('url', 'Alamat link', 600),
    row(text('category', 'Topik', 40), { name: 'date', label: 'Tanggal', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } }),
  ],
)
