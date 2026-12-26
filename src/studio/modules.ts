/** What the welcome screen and the menu show. A test makes sure nothing editable is left out. */
export type Card = { path: string; title: string; text: string }
export type Module = { group: 'Halaman' | 'Koleksi' | 'Gambar' | 'Link' | 'Klien' | 'Pengaturan'; hint: string; cards: Card[] }

const page = (slug: string, title: string, text: string): Card => ({ path: `globals/${slug}`, title, text })
const list = (slug: string, title: string, text: string): Card => ({ path: `collections/${slug}`, title, text })

export const MODULES: Module[] = [
  {
    group: 'Halaman',
    hint: 'Teks di tiap bagian website',
    cards: [
      page('home', 'Beranda', 'Judul besar, kalimat pembuka, foto'),
      page('profile', 'Profil', 'Bio, foto, sertifikasi'),
      page('page-fields', 'Fields', 'Bidang yang lo kerjakan'),
      page('page-media', 'Media', 'Judul daftar liputan'),
      page('headings', 'In Action & kalimat footer', 'Nyalakan In Action, kalimat penutup'),
      page('engage', 'Form', 'Judul form dan pembuka pesan WhatsApp'),
    ],
  },
  {
    group: 'Koleksi',
    hint: 'Daftar yang bisa ditambah dan diurutkan',
    cards: [
      list('testimonials', 'Testimoni', 'Kata klien dan rekan kerja'),
      list('books', 'Buku', 'Cover, deskripsi, link beli'),
      list('ventures', 'Services & produk', 'Satori, Sukha Tumuwuh, produk digital'),
      list('gallery', 'Foto In Action', 'Foto speaking dan workshop'),
      list('press', 'Press', 'Liputan media'),
      list('essays', 'Essay', 'Tulisan terbaru'),
    ],
  },
  { group: 'Gambar', hint: 'Semua foto dan logo', cards: [list('media', 'Pustaka gambar', 'Upload, potong, ganti foto')] },
  {
    group: 'Link',
    hint: 'Menu dan alamat link',
    cards: [page('navigation', 'Menu', 'Link footer dan tombol menu'), page('links', 'Sosial media & link tombol', 'Instagram, LinkedIn, YouTube, Spotify')],
  },
  {
    group: 'Klien',
    hint: 'Invoice, klien dan pre-assessment',
    cards: [
      list('documents', 'Penawaran & invoice', 'Buat invoice, unduh PDF, link WhatsApp'),
      list('pre-assessments', 'Pre-assessment', 'Jawaban klien sebelum sesi pertama'),
      list('billing-clients', 'Klien', 'Tersimpan otomatis dari invoice'),
      page('billing-profile', 'Profil invoice', 'Nama pengirim, rekening, syarat'),
      page('pre-assessment-templates', 'Template pre-assessment', 'Pertanyaan Life, Business, Hipnoterapi'),
    ],
  },
  {
    group: 'Pengaturan',
    hint: 'Nomor WhatsApp, Google, pengguna',
    cards: [page('site', 'Google & WhatsApp', 'Nomor form, judul di Google'), list('users', 'Pengguna', 'Siapa yang boleh masuk')],
  },
]
