import { emphasis, html, lines, raw, type Raw } from './html'
import { index } from './home'
import { lang } from './lang'

/**
 * The gallery on My Journey: event flyers and photos Sunil sent on 13 December 2026, cropped from his
 * Facebook and Instagram screenshots. Each caption says only what the flyer or the post itself shows.
 * Other people's phone numbers and emails on the flyers are covered. Years come from the flyers, or,
 * for Instagram stories without a year, from Instagram itself, which leaves the year out in the current year.
 * Files: /assets/journey/<file>.webp (up to 1200 wide) and <file>-sm.webp (up to 560 wide).
 */
type Words = { en: string; id: string }
type Shot = { file: string; kind: 'flyer' | 'photo'; title: string; detail?: Words }
type Group = { year: string | null; shots: Shot[] }

/** [width, height] of the large file, then of the small one */
const SIZES: Record<string, [number, number, number, number]> = {
  '2013-paradisus-bali': [1080, 605, 560, 314],
  '2015-8-cara-mudah-sikapi-pajak': [1080, 1080, 560, 560],
  '2015-hipmi-jaya-entrepreneur-series': [1080, 1080, 560, 560],
  '2016-i-speak': [1080, 1090, 560, 565],
  '2017-atsindo-launching': [1080, 1533, 560, 795],
  '2017-festival-entrepreneur-indonesia': [1080, 1083, 560, 562],
  '2017-localstartupfest-2': [1080, 1137, 560, 590],
  '2017-localstartupfest-speakers': [1080, 1082, 560, 561],
  '2018-payoneer-forum-jakarta': [1080, 1517, 560, 787],
  '2018-up-your-game-conference': [1080, 1350, 560, 700],
  '2019-talkshow-upnvj': [810, 746, 560, 516],
  '2020-millennials-mentoring': [848, 752, 560, 497],
  '2022-webinar-kolaborasi-komunitas': [1080, 1350, 560, 700],
  '2026-bni-prestige': [1052, 1280, 560, 681],
  '2026-coaching-conference': [1060, 544, 560, 287],
  '2026-idmc-selfie': [948, 858, 560, 507],
  '2026-idmc-speaking': [424, 610, 424, 610],
  '2026-idmc-stage': [1060, 1356, 560, 716],
  '2026-idmc-vip-pass': [1060, 1480, 560, 782],
  '2026-idx-keind-group': [816, 316, 560, 217],
  '2026-idx-keind-slide': [1055, 543, 560, 288],
  '2026-kopdar-books': [844, 708, 560, 470],
  '2026-kopdar-panel-1': [844, 1160, 560, 770],
  '2026-kopdar-panel-2': [844, 1040, 560, 690],
  '2026-kopdar-speaking': [844, 1104, 560, 733],
  '2026-kopdar-table': [420, 592, 420, 592],
  '2026-kopdar-with-guest': [416, 506, 416, 506],
  '2026-tossideas-card': [904, 1128, 560, 699],
  '2026-tossideas-stage': [880, 1336, 560, 850],
  'group-photo-1': [1057, 654, 560, 346],
  'group-photo-2': [1055, 612, 560, 325],
  'kopi-united': [1080, 1079, 560, 559],
  'night-out': [1080, 1232, 560, 639],
  'on-stage': [1080, 607, 560, 315],
  'trisakti-creativepreneur': [1080, 1296, 560, 672],
}

const w = (en: string, id: string): Words => ({ en, id })
const KOPDAR = 'KopDar Udah, Gini Aja!'
const IDMC = 'IDMC, Clipping Economy: Rise or Hype?'

/** Newest first; the moments without a date come last. */
export const GALLERY: Group[] = [
  {
    year: '2026',
    shots: [
      { file: '2026-bni-prestige', kind: 'photo', title: 'BNI Prestige', detail: w('November 2026', 'November 2026') },
      { file: '2026-kopdar-speaking', kind: 'photo', title: KOPDAR, detail: w('Speaking, October 2026', 'Berbicara, Oktober 2026') },
      { file: '2026-kopdar-books', kind: 'photo', title: KOPDAR, detail: w('On the panel, with my books, October 2026', 'Di panel, bersama buku saya, Oktober 2026') },
      { file: '2026-kopdar-panel-2', kind: 'photo', title: KOPDAR, detail: w('In conversation, October 2026', 'Berbincang di panel, Oktober 2026') },
      { file: '2026-kopdar-panel-1', kind: 'photo', title: KOPDAR, detail: w('October 2026', 'Oktober 2026') },
      { file: '2026-kopdar-table', kind: 'photo', title: KOPDAR, detail: w('Around the table, October 2026', 'Satu meja, Oktober 2026') },
      { file: '2026-kopdar-with-guest', kind: 'photo', title: KOPDAR, detail: w('October 2026', 'Oktober 2026') },
      { file: '2026-tossideas-card', kind: 'flyer', title: 'TOSSIDEAS 2026', detail: w('Speaker, The Myth of Balance, 26 September 2026', 'Pembicara, The Myth of Balance, 26 September 2026') },
      { file: '2026-tossideas-stage', kind: 'photo', title: 'On stage', detail: w('26 September 2026', '26 September 2026') },
      { file: '2026-idx-keind-slide', kind: 'photo', title: 'IDX & KEIND Go Public Seminar', detail: w('Speaker, Build. Scale. IPO., 26 August 2026', 'Pembicara, Build. Scale. IPO., 26 Agustus 2026') },
      { file: '2026-idx-keind-group', kind: 'photo', title: 'IDX & KEIND Go Public Seminar', detail: w('August 2026', 'Agustus 2026') },
      { file: '2026-coaching-conference', kind: 'photo', title: 'Coaching Conference', detail: w('June 2026', 'Juni 2026') },
      { file: '2026-idmc-stage', kind: 'photo', title: IDMC, detail: w('Panel, June 2026', 'Panel, Juni 2026') },
      { file: '2026-idmc-speaking', kind: 'photo', title: IDMC, detail: w('June 2026', 'Juni 2026') },
      { file: '2026-idmc-vip-pass', kind: 'photo', title: 'IDMC', detail: w('VIP pass, 4 and 5 June 2026', 'VIP pass, 4 dan 5 Juni 2026') },
      { file: '2026-idmc-selfie', kind: 'photo', title: 'IDMC', detail: w('June 2026', 'Juni 2026') },
    ],
  },
  {
    year: '2022',
    shots: [
      { file: '2022-webinar-kolaborasi-komunitas', kind: 'flyer', title: 'Webinar Nasional: Pentingnya Kolaborasi melalui Komunitas untuk Indonesia Maju', detail: w('Panelist, Founder Mindset Merdeka, 22 February 2022', 'Panelis, Founder Mindset Merdeka, 22 Februari 2022') },
    ],
  },
  {
    year: '2020',
    shots: [
      { file: '2020-millennials-mentoring', kind: 'flyer', title: 'Millennials Mentoring Program (MMP): Social Entrepreneur', detail: w('Mentor, Rumah Millennials and Kewirausahaan Sosial UGM, 19 September to 28 November 2020', 'Mentor, Rumah Millennials dan Kewirausahaan Sosial UGM, 19 September sampai 28 November 2020') },
    ],
  },
  {
    year: '2019',
    shots: [{ file: '2019-talkshow-upnvj', kind: 'photo', title: 'Talkshow, Manfest UPNVJ', detail: w('October 2019', 'Oktober 2019') }],
  },
  {
    year: '2018',
    shots: [
      { file: '2018-up-your-game-conference', kind: 'flyer', title: 'Up Your Game Conference, South East Asia Tour 2018', detail: w('Speaker in Jakarta, MindfulPreneur and Chief Happiness Coach', 'Pembicara di Jakarta, MindfulPreneur dan Chief Happiness Coach') },
      { file: '2018-payoneer-forum-jakarta', kind: 'flyer', title: 'The Payoneer Forum Jakarta: Digital Revolution Summit', detail: w('Moderator, CEO and Co-Founder iDAFF, 7 July 2018', 'Moderator, CEO dan Co-Founder iDAFF, 7 Juli 2018') },
    ],
  },
  {
    year: '2017',
    shots: [
      { file: '2017-festival-entrepreneur-indonesia', kind: 'flyer', title: 'Festival Entrepreneur Indonesia #2, Kuta, Bali', detail: w('Speaker, Opportunities vs Possibilities, 17 to 19 November 2017', 'Pembicara, Opportunities vs Possibilities, 17 sampai 19 November 2017') },
      { file: '2017-localstartupfest-2', kind: 'flyer', title: 'LocalStartupFest 2.0, Kuningan City', detail: w('Speaker, Co-Founder and CEO at iDAFF, 18 and 19 October 2017', 'Pembicara, Co-Founder dan CEO iDAFF, 18 dan 19 Oktober 2017') },
      { file: '2017-localstartupfest-speakers', kind: 'flyer', title: 'LocalStartupFest', detail: w('Speaker, Chairman of Agrotech ATSINDO, October 2017', 'Pembicara, Chairman of Agrotech ATSINDO, Oktober 2017') },
      { file: '2017-atsindo-launching', kind: 'flyer', title: 'Launch of ATSINDO, the Association of Technology Startup Indonesia', detail: w('Moderator, Head of Agro Tech ATSINDO, 10 March 2017', 'Moderator, Kabid Agro Tech ATSINDO, 10 Maret 2017') },
    ],
  },
  {
    year: '2016',
    shots: [{ file: '2016-i-speak', kind: 'flyer', title: 'I SPEAK: Passion Create Creation', detail: w('Speaker, CEO of CalibreWorks, 14 May 2016', 'Pembicara, CEO CalibreWorks, 14 Mei 2016') }],
  },
  {
    year: '2015',
    shots: [
      { file: '2015-hipmi-jaya-entrepreneur-series', kind: 'flyer', title: 'HIPMI Jaya Entrepreneur Series: Business Growth Hacked', detail: w('Speaker, Paramadina Graduate School, 9 September 2015', 'Pembicara, Paramadina Graduate School, 9 September 2015') },
      { file: '2015-8-cara-mudah-sikapi-pajak', kind: 'flyer', title: 'Seminar and Talkshow: 8 Cara Mudah Sikapi Pajak', detail: w('Moderator, Founder UKMPintar.com, 10 June 2015', 'Moderator, Founder UKMPintar.com, 10 Juni 2015') },
    ],
  },
  {
    year: '2013',
    shots: [{ file: '2013-paradisus-bali', kind: 'photo', title: 'Paradisus by Meliá, Bali', detail: w('September 2013', 'September 2013') }],
  },
  {
    year: null,
    shots: [
      { file: 'trisakti-creativepreneur', kind: 'flyer', title: 'Universitas Trisakti: The Spirit of Creativepreneur', detail: w('Speaker, CEO and Founder Calibreworks.com', 'Pembicara, CEO dan Founder Calibreworks.com') },
      { file: 'kopi-united', kind: 'photo', title: 'Kopi United, Koperasi Komunitas Kopi Indonesia', detail: w('2 February, Blok M Square', '2 Februari, Blok M Square') },
      { file: 'on-stage', kind: 'photo', title: 'On stage' },
      { file: 'group-photo-1', kind: 'photo', title: 'Along the way' },
      { file: 'group-photo-2', kind: 'photo', title: 'Along the way' },
      { file: 'night-out', kind: 'photo', title: 'Along the way' },
    ],
  },
]

const WORDS = {
  en: {
    label: 'Gallery',
    heading: 'Moments *on the road*',
    intro: 'Stages, panels and the people along the way, from the newest to the first. Tap a photo to see it whole.',
    undated: 'Along the way',
    titles: { 'On stage': 'On stage', 'Along the way': 'Along the way' } as Record<string, string>,
    flyer: 'Event flyer', photo: 'Photo',
    open: 'Open', prev: 'Previous photo', next: 'Next photo', close: 'Close', of: 'of',
  },
  id: {
    label: 'Galeri',
    heading: 'Momen *di perjalanan*',
    intro: 'Panggung, panel, dan orang-orang di sepanjang jalan, dari yang terbaru sampai yang pertama. Ketuk foto untuk melihatnya utuh.',
    undated: 'Di sepanjang jalan',
    titles: { 'On stage': 'Di panggung', 'Along the way': 'Di sepanjang jalan' } as Record<string, string>,
    flyer: 'Flyer acara', photo: 'Foto',
    open: 'Buka', prev: 'Foto sebelumnya', next: 'Foto berikutnya', close: 'Tutup', of: 'dari',
  },
}
export const galleryWords = () => WORDS[lang()]

const title = (s: Shot) => galleryWords().titles[s.title] ?? s.title
const detail = (s: Shot) => (s.detail ? s.detail[lang()] : '')
const alt = (s: Shot) => `${s.kind === 'flyer' ? galleryWords().flyer : galleryWords().photo}: ${[title(s), detail(s)].filter(Boolean).join(', ')}`

const tile = (s: Shot): Raw => {
  const [fw, fh, sw, sh] = SIZES[s.file]
  const ratio = (fw / fh).toFixed(3)
  return html`<li style="--r:${ratio}"><a class="j-shot j-shot-${s.kind}" href="/assets/journey/${s.file}.webp" data-shot data-w="${fw}" data-h="${fh}" data-title="${title(s)}" data-detail="${detail(s)}">
<img src="/assets/journey/${s.file}-sm.webp" alt="${alt(s)}" width="${sw}" height="${sh}" loading="lazy" decoding="async" />
<span class="j-shot-cap" aria-hidden="true">${title(s)}</span>
</a></li>`
}

/** The gallery section: one row of photos per year, set edge to edge, and a viewer that opens each photo whole. */
export function gallery(n: number): Raw {
  const g = galleryWords()
  return html`<section class="j-gallery" id="gallery" aria-labelledby="gallery-h">
<div class="shell">
<header class="v2-head">
${index(n, g.label)}
<h2 id="gallery-h">${emphasis(g.heading)}</h2>
<p class="j-gallery-intro">${g.intro}</p>
</header>
${lines(GALLERY.map((group) => html`<div class="j-year" data-reveal>
<h3 class="j-year-label">${group.year ?? g.undated}</h3>
<ul class="j-grid">
${lines(group.shots.map(tile))}
</ul>
</div>`))}
</div>
<dialog class="j-viewer" id="viewer" aria-label="${g.label}" data-prev="${g.prev}" data-next="${g.next}" data-of="${g.of}">
<figure class="j-viewer-frame">
<img alt="" />
<figcaption><b></b><span></span><small></small></figcaption>
</figure>
<button type="button" class="j-viewer-btn j-viewer-prev" aria-label="${g.prev}">${raw('&#8249;')}</button>
<button type="button" class="j-viewer-btn j-viewer-next" aria-label="${g.next}">${raw('&#8250;')}</button>
<button type="button" class="j-viewer-close" aria-label="${g.close}">${raw('&times;')}</button>
</dialog>
</section>`
}

/** every large and small file the gallery asks for, for the tests */
export const galleryFiles = (): string[] => GALLERY.flatMap((g) => g.shots.flatMap((s) => [`assets/journey/${s.file}.webp`, `assets/journey/${s.file}-sm.webp`]))
