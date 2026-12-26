import { emphasis, html, lines, toString, type Raw } from './html'
import { lang, local, localized } from './lang'
import { HOME_STYLES } from './styles'
import { engageDialog } from './sections/engage'
import { head } from './sections/head'
import { header } from './sections/header'
import { footer } from './sections/voice'
import type { SiteContent } from './types'
import { PRIVACY_PATH, SITE_URL } from './urls'

/**
 * The Privacy Policy (/privacy-policy and /id/privacy-policy). It describes only what the site really does, as of the
 * date below: no tracking, no ads, no cookies of its own on public pages, forms that open WhatsApp, and the client
 * pre-assessment kept in the Studio. Change the words and the date when any of that changes.
 * The 90 days match the data clause of the service agreement (src/assessment/agreement.ts).
 */
export const PRIVACY_UPDATED = '2026-12-13'

/** An email address for privacy requests, shown beside WhatsApp once Sunil gives one. Empty: WhatsApp only. */
export const PRIVACY_EMAIL: string = ''

type Block = string | { list: string[] }
type Part = { heading: string; body: Block[]; contact?: boolean }
type PrivacyCopy = { title: string; description: string; eyebrow: string; heading: string; updated: string; intro: string; parts: Part[]; whatsapp: string; email: string }

const EN: PrivacyCopy = {
  title: 'Privacy Policy | Sunil Tolani',
  description: 'How suniltolani.com handles your data: no tracking and no ads, what the site keeps in your browser, how client answers are kept, and how to reach Sunil about your data.',
  eyebrow: 'Privacy',
  heading: 'Privacy *policy*',
  updated: 'Last updated 13 December 2026',
  intro: 'This website, suniltolani.com, is run by Sunil Tolani personally. In this policy, "I" and "me" mean Sunil Tolani. Here is what happens to your data when you visit, contact me or become my client.',
  parts: [
    {
      heading: 'In short',
      body: [
        {
          list: [
            'No ads, and no tracking or visitor statistics tools.',
            'The public pages set no cookies of their own.',
            'Nothing you type into the contact forms is stored by the site.',
            'I do not sell or rent personal data.',
          ],
        },
      ],
    },
    {
      heading: 'When you contact me',
      body: [
        'The contact forms on this site write your answers into a WhatsApp message. Nothing is sent until you press send in WhatsApp, and the site keeps no copy. What you send through WhatsApp is also handled under WhatsApp’s own terms.',
        'I use what you write only to reply to you and to work with you.',
      ],
    },
    {
      heading: 'What your browser keeps',
      body: [
        'The site saves two small notes in your browser’s local storage. They are not cookies, and they are never sent to me:',
        { list: ['Your language choice (EN or ID), so the site opens in that language next time.', 'Your choice in the cookie banner, so you are not asked again.'] },
        'You can remove both by clearing this site’s data in your browser.',
      ],
    },
    {
      heading: 'Services this site uses',
      body: [
        'A website needs a few outside services. Each of them sees the technical details that every web request carries, such as your IP address and browser.',
        {
          list: [
            '**Vercel** hosts the site. Like every web server, it records technical details of each visit to deliver the pages and to protect the site from abuse.',
            '**Fontshare** delivers the fonts. Your browser asks its server for them.',
            '**jsDelivr** delivers a small script for smooth scrolling on the How Can I Help page.',
            'Links to other websites, such as Instagram, YouTube, Spotify or WhatsApp, lead to services that follow their own privacy policies.',
          ],
        },
      ],
    },
    {
      heading: 'If you become my client',
      body: [
        'Before our first session I send you a private link to a pre-assessment. Your name, contact details, answers and invoice are stored in this site’s database, in a private area that only the people who run this site can open. The database runs on Neon.',
        'I use your answers only to prepare and run our sessions, and you agree to this on the first screen of the pre-assessment. Some answers, such as the screening questions for hypnotherapy, can be about your health. I treat them as sensitive.',
        'When you finish, I get an email notice through Resend. It says only that the form is done and holds none of your answers. While you fill in the form, your browser may keep a draft of some answers on your device until you send them.',
        'Your answers are deleted or made anonymous within 90 days after your program ends, unless the law requires me to keep them. Invoices are kept as long as tax rules require.',
      ],
    },
    {
      heading: 'Cookies',
      body: [
        'The public pages of this site set no cookies. The only cookie this site uses is the sign-in cookie of its private studio, for the people who run the site. Other websites you open from here may set their own.',
        'You can change your cookie choice at any time with Cookie settings at the bottom of every page.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'Under Indonesia’s Personal Data Protection Law (Law No. 27 of 2022), you can ask to see your personal data, to have it corrected or deleted, or to withdraw your consent. Send me a message and I will reply as soon as I can.',
      ],
      contact: true,
    },
    {
      heading: 'Changes to this policy',
      body: ['If this policy changes, the new version appears on this page with a new date.'],
    },
  ],
  whatsapp: 'WhatsApp',
  email: 'Email',
}

const ID: PrivacyCopy = {
  title: 'Kebijakan Privasi | Sunil Tolani',
  description: 'Cara suniltolani.com menangani data Anda: tanpa pelacak dan tanpa iklan, apa yang disimpan di browser Anda, bagaimana jawaban klien disimpan, dan cara menghubungi Sunil soal data Anda.',
  eyebrow: 'Privasi',
  heading: 'Kebijakan *privasi*',
  updated: 'Terakhir diperbarui 13 Desember 2026',
  intro: 'Situs ini, suniltolani.com, dikelola langsung oleh Sunil Tolani secara pribadi. Dalam kebijakan ini, "saya" berarti Sunil Tolani. Berikut yang terjadi pada data Anda saat Anda berkunjung, menghubungi saya, atau menjadi klien saya.',
  parts: [
    {
      heading: 'Singkatnya',
      body: [
        {
          list: [
            'Tidak ada iklan, dan tidak ada alat pelacak atau statistik pengunjung.',
            'Halaman publik tidak memasang cookie milik situs ini.',
            'Apa pun yang Anda ketik di formulir kontak tidak disimpan oleh situs.',
            'Saya tidak menjual atau menyewakan data pribadi.',
          ],
        },
      ],
    },
    {
      heading: 'Saat Anda menghubungi saya',
      body: [
        'Formulir kontak di situs ini menyusun jawaban Anda menjadi pesan WhatsApp. Tidak ada yang terkirim sampai Anda menekan kirim di WhatsApp, dan situs tidak menyimpan salinannya. Pesan yang Anda kirim lewat WhatsApp juga tunduk pada ketentuan WhatsApp sendiri.',
        'Saya memakai apa yang Anda tulis hanya untuk membalas dan bekerja sama dengan Anda.',
      ],
    },
    {
      heading: 'Yang disimpan browser Anda',
      body: [
        'Situs ini menyimpan dua catatan kecil di local storage browser Anda. Keduanya bukan cookie, dan tidak pernah dikirim ke saya:',
        { list: ['Pilihan bahasa Anda (EN atau ID), supaya situs terbuka dalam bahasa itu di kunjungan berikutnya.', 'Pilihan Anda di banner cookie, supaya Anda tidak ditanya lagi.'] },
        'Anda bisa menghapus keduanya dengan membersihkan data situs ini di browser Anda.',
      ],
    },
    {
      heading: 'Layanan yang dipakai situs ini',
      body: [
        'Sebuah situs membutuhkan beberapa layanan dari luar. Masing-masing melihat detail teknis yang dibawa setiap permintaan web, seperti alamat IP dan browser Anda.',
        {
          list: [
            '**Vercel** menjadi tempat situs ini berjalan. Seperti semua server web, Vercel mencatat detail teknis setiap kunjungan untuk menampilkan halaman dan melindungi situs dari penyalahgunaan.',
            '**Fontshare** menyediakan huruf (font). Browser Anda memintanya dari server Fontshare.',
            '**jsDelivr** menyediakan skrip kecil untuk gulir halus di halaman Cara Saya Membantu.',
            'Tautan ke situs lain, seperti Instagram, YouTube, Spotify, atau WhatsApp, membawa Anda ke layanan yang mengikuti kebijakan privasinya sendiri.',
          ],
        },
      ],
    },
    {
      heading: 'Jika Anda menjadi klien saya',
      body: [
        'Sebelum sesi pertama, saya mengirim tautan pribadi ke pre-assessment. Nama, kontak, jawaban, dan invoice Anda disimpan di database situs ini, di area pribadi yang hanya bisa dibuka oleh pengelola situs. Database ini berjalan di Neon.',
        'Saya memakai jawaban Anda hanya untuk menyiapkan dan menjalankan sesi kita, dan Anda menyetujuinya di layar pertama pre-assessment. Sebagian jawaban, misalnya pertanyaan skrining untuk hipnoterapi, bisa menyangkut kesehatan Anda. Saya memperlakukannya sebagai data sensitif.',
        'Saat Anda selesai, saya menerima pemberitahuan email lewat Resend. Isinya hanya kabar bahwa formulir sudah selesai, tanpa jawaban Anda. Selama Anda mengisi, browser Anda bisa menyimpan draf sebagian jawaban di perangkat Anda sampai Anda mengirimnya.',
        'Jawaban Anda dihapus atau dianonimkan dalam 90 hari setelah program berakhir, kecuali hukum mewajibkan saya menyimpannya. Invoice disimpan selama aturan pajak mewajibkan.',
      ],
    },
    {
      heading: 'Cookie',
      body: [
        'Halaman publik situs ini tidak memasang cookie. Satu-satunya cookie yang dipakai situs ini adalah cookie masuk untuk studio pribadinya, khusus bagi pengelola situs. Situs lain yang Anda buka dari sini bisa memasang cookie miliknya sendiri.',
        'Anda bisa mengubah pilihan cookie kapan saja lewat Pengaturan cookie di bagian bawah setiap halaman.',
      ],
    },
    {
      heading: 'Hak Anda',
      body: [
        'Berdasarkan Undang-Undang Pelindungan Data Pribadi (UU No. 27 Tahun 2022), Anda bisa meminta untuk melihat data pribadi Anda, memperbaiki atau menghapusnya, atau menarik persetujuan Anda. Kirimkan pesan kepada saya, dan saya akan membalas secepat yang saya bisa.',
      ],
      contact: true,
    },
    {
      heading: 'Perubahan kebijakan ini',
      body: ['Jika kebijakan ini berubah, versi barunya muncul di halaman ini dengan tanggal baru.'],
    },
  ],
  whatsapp: 'WhatsApp',
  email: 'Email',
}

const PRIVACY = localized({ en: EN, id: ID })

/** 6281218182841 becomes +62 812 1818 2841 */
const phone = (n: string) => (/^62\d{9,}$/.test(n) ? `+62 ${n.slice(2, 5)} ${n.slice(5, 9)} ${n.slice(9)}` : `+${n}`)

const block = (b: Block): Raw =>
  typeof b === 'string' ? html`<p>${emphasis(b)}</p>` : html`<ul>
${lines(b.list.map((item) => html`<li>${emphasis(item)}</li>`))}
</ul>`

const contact = (number: string): Raw => html`<ul class="p-contact">
<li>${PRIVACY.whatsapp}: <a href="https://wa.me/${encodeURIComponent(number)}" target="_blank" rel="noopener">${phone(number)}</a></li>
${PRIVACY_EMAIL && html`<li>${PRIVACY.email}: <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a></li>`}
</ul>`

function data(c: SiteContent): object {
  const url = `${SITE_URL}${local(PRIVACY_PATH)}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: PRIVACY.title, description: PRIVACY.description, inLanguage: lang(),
        isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#website` }, dateModified: PRIVACY_UPDATED,
        breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.home.name, item: `${SITE_URL}${local('/')}` },
          { '@type': 'ListItem', position: 2, name: PRIVACY.eyebrow, item: url },
        ] },
      },
    ],
  }
}

/** The Privacy Policy page: a short hero, then the policy as plain sections. */
export function renderPrivacy(content: SiteContent): string {
  const p = PRIVACY
  return `<!DOCTYPE html>
${toString(html`<html lang="${lang()}" data-whatsapp="${content.site.whatsapp}" class="home-v2 privacy-page">
${head(content, { title: p.title, description: p.description, path: PRIVACY_PATH, data: data(content), styles: [`/${HOME_STYLES}`, '/privacy.css?v=1'] })}
<body>
${header(content, PRIVACY_PATH)}
<main id="main">
<section class="p-hero v2-grid-bg" id="top">
<div class="shell">
<p class="v2-eyebrow">${p.eyebrow}</p>
<h1 id="p-title">${emphasis(p.heading)}</h1>
<p class="p-updated"><time datetime="${PRIVACY_UPDATED}">${p.updated}</time></p>
</div>
</section>

<section class="p-body" aria-labelledby="p-title">
<div class="shell">
<div class="p-prose">
<p class="p-intro">${p.intro}</p>
${lines(p.parts.map((part, i) => html`<section aria-labelledby="p-${i + 1}">
<h2 id="p-${i + 1}">${part.heading}</h2>
${lines(part.body.map(block))}
${part.contact && contact(content.site.whatsapp)}
</section>`))}
</div>
</div>
</section>
</main>
${footer(content, PRIVACY_PATH)}
${engageDialog(content)}
<script src="/script.js?v=22"></script>
</body>
</html>`)}
`
}
