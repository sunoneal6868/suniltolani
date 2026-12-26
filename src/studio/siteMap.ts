/** The website as the Studio's welcome screen shows it: each part, where it sits on the page, and what edits it. */
export type Part = { at: string; title: string; text: string; path: string }
export type SitePage = { name: string; url: string; parts: Part[] }

export const SITE_MAP: SitePage[] = [
  {
    name: 'Homepage',
    url: '/preview',
    parts: [
      { at: '#top', title: 'Layar pertama', text: 'Judul besar, kalimat pembuka, foto', path: 'globals/home' },
      { at: '#experience', title: 'Metode', text: 'Daftar bidang', path: 'globals/page-fields' },
      { at: '#voices', title: 'Kata klien', text: 'Testimoni', path: 'collections/testimonials' },
      { at: '#book-shelf', title: 'Buku', text: 'Cover, deskripsi, link beli', path: 'collections/books' },
      { at: '#writing', title: 'Esai', text: 'Dua esai terbaru', path: 'collections/essays' },
      { at: '#profile', title: 'Tentang lo', text: 'Bio, foto, sertifikasi', path: 'globals/profile' },
      { at: '#in-action', title: 'In Action', text: 'Foto speaking dan workshop', path: 'collections/gallery' },
      { at: '#work', title: 'Form kontak', text: 'Judul form, pesan WhatsApp', path: 'globals/engage' },
      { at: '.footer', title: 'Footer', text: 'Sosial media dan link', path: 'globals/links' },
    ],
  },
  {
    name: 'My Journey',
    url: '/preview?page=my-journey',
    parts: [
      { at: '#top', title: 'Foto pembuka', text: 'Foto profil', path: 'globals/profile' },
      { at: '.j-books', title: 'Semua buku', text: 'Cover, deskripsi, link beli', path: 'collections/books' },
      { at: '#ventures', title: 'Usaha dan produk', text: 'Satori, Sukha Tumuwuh, produk', path: 'collections/ventures' },
      { at: '.j-lists .v2-media', title: 'Percakapan', text: 'Link YouTube dan Spotify', path: 'globals/links' },
      { at: '.v2-press', title: 'Liputan media', text: 'Nama media dan link', path: 'collections/press' },
    ],
  },
]

/**
 * Where Live Preview opens for each form, so the part being edited is the part on screen.
 * preview.js does the scrolling: with a #hash the browser would scroll the form away too.
 */
export function previewUrl(slug: string): string {
  for (const page of SITE_MAP)
    for (const part of page.parts) if (part.path.endsWith(`/${slug}`)) return `${page.url}${page.url.includes('?') ? '&' : '?'}at=${encodeURIComponent(part.at)}`
  return '/preview'
}
