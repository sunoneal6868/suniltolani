import { emphasis, html, lines, raw, toString, type Raw } from './html'
import { lang, local } from './lang'
import { HOME_STYLES } from './styles'
import { engageDialog } from './sections/engage'
import { head } from './sections/head'
import { header } from './sections/header'
import { footer } from './sections/voice'
import type { SiteContent } from './types'
import { GALLERY_PATH, JOURNEY_PATH, SITE_URL } from './urls'

/**
 * The Gallery page (/gallery and /id/gallery): event flyers and photos Sunil sent on 13 December 2026, cropped from his
 * Facebook and Instagram screenshots. Each caption says only what the flyer or the post itself shows.
 * Other people's phone numbers and emails on the flyers are covered.
 * Files: /assets/journey/<file>.webp (up to 1200 wide) and <file>-sm.webp (up to 560 wide).
 */
type Words = { en: string; id: string }
type Shot = { file: string; kind: 'flyer' | 'photo'; title: string; detail?: Words }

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
  'kopi-united': [1080, 1079, 560, 559],
  'night-out': [1080, 1232, 560, 639],
  'on-stage': [1080, 607, 560, 315],
  'trisakti-creativepreneur': [1080, 1296, 560, 672],
  'idmc-mindsetmerdeka-group': [1080, 1182, 560, 613],
  'idmc-mindsetmerdeka-screen': [853, 621, 560, 408],
  'udah-gini-aja-podcast': [1080, 800, 560, 415],
  'biznis-id-webinar': [1080, 1082, 560, 561],
  'duo-cafe-selfie': [1079, 858, 560, 445],
  'duo-ecmall-backdrop': [1079, 955, 560, 496],
  'duo-seated-event': [922, 914, 560, 555],
  'duo-talk-chairs': [1079, 782, 560, 406],
  'festival-kopi-media-indonesia': [1080, 1070, 560, 555],
  'golden-moment-adi-sasono': [1049, 915, 560, 488],
  'group-profit-backdrop': [1050, 790, 560, 421],
  'opportunities-vs-possibilities-collage': [955, 1062, 560, 623],
  'rans-entertainment-table': [1079, 540, 560, 280],
  'selfie-group-event': [1080, 856, 560, 444],
  'selfie-trio-event': [945, 869, 560, 515],
  'speaking-at-flipchart': [1079, 826, 560, 429],
  'trio-event-front-row': [1079, 853, 560, 443],
  'trio-green-screen': [1079, 1078, 560, 559],
  'with-gue-ogah-ribet-books': [1080, 950, 560, 493],
  'bigthinkers-guest-1': [1080, 1079, 560, 559],
  'bigthinkers-guest-2': [1080, 1079, 560, 559],
  'bigthinkers-guest-3': [1080, 1079, 560, 559],
  'bigthinkers-guest-4': [1080, 1079, 560, 559],
  'group-dinner': [1080, 1079, 560, 559],
  'group-night-1': [1080, 760, 560, 394],
  'group-stage-screen': [1080, 809, 560, 419],
  'gue-ogah-ribet-with-raffi': [1080, 1919, 560, 995],
  'kopi-united-table': [1080, 844, 560, 438],
  'scale-up-aksoro': [1080, 1079, 560, 559],
  'selfie-crowd': [1080, 809, 560, 419],
  'talkshow-sumpah-pemuda': [1008, 1788, 560, 993],
  'three-friends-mall': [1080, 1079, 560, 559],
  'warteg-boyz-sukses-bisnis': [1080, 1078, 560, 559],
  'with-a-mentor': [1080, 1079, 560, 559],
  'yellow-hoodie-mic': [1080, 1079, 560, 559],
  'duo-wooden-restaurant': [1080, 810, 560, 420],
  'office-birthday-cake': [1080, 1864, 560, 967],
  'office-team-whiteboard': [1080, 607, 560, 315],
  'helicopter-selfie': [1080, 817, 560, 424],
  'duo-idaff-selfie': [1080, 1808, 560, 937],
  'techinasia-jakarta': [1080, 1080, 560, 560],
  'bigthinkers-guest-5': [1200, 675, 560, 315],
  'bigthinkers-guest-6': [1200, 675, 560, 315],
  'ai-boss-camp-class': [1200, 800, 560, 373],
  'ai-boss-camp-laptop': [1200, 800, 560, 373],
  'ai-boss-camp-extra-employee': [1200, 800, 560, 373],
  'ai-boss-camp-table': [1200, 800, 560, 373],
  'ai-boss-camp-map-the-work': [1200, 800, 560, 373],
  'ai-boss-camp-room': [1200, 800, 560, 373],
  'ai-boss-camp-mic': [1200, 800, 560, 373],
  'ai-boss-camp-coaching': [1200, 800, 560, 373],
  'group-warung-dinner': [1080, 842, 560, 437],
  'cerita-untuk-indonesia': [967, 607, 560, 352],
}

const w = (en: string, id: string): Words => ({ en, id })
const KOPDAR = 'KopDar Udah, Gini Aja!'
const IDMC = 'IDMC, Clipping Economy: Rise or Hype?'
const SPEAKER = w('Speaker', 'Pembicara')
const BT = 'BigThinkersID podcast'
const ALONG = 'Along the way'
const MM = 'IDMC x MindsetMerdeka: Udah, Gini Aja! Meet & Greet'

/**
 * Every shot, newest first, with no years shown (Sunil's choice on 13 December 2026): captions give the event and
 * his role only. The file names keep the year for whoever edits this list. SHOTS below sets the order on the page.
 */
const ALL: Shot[] = [
  { file: '2026-bni-prestige', kind: 'photo', title: 'BNI Prestige' },
  { file: '2026-kopdar-speaking', kind: 'photo', title: KOPDAR, detail: SPEAKER },
  { file: '2026-kopdar-books', kind: 'photo', title: KOPDAR, detail: w('On the panel, with my books', 'Di panel, bersama buku saya') },
  { file: '2026-kopdar-panel-2', kind: 'photo', title: KOPDAR, detail: w('In conversation', 'Berbincang di panel') },
  { file: '2026-kopdar-panel-1', kind: 'photo', title: KOPDAR },
  { file: '2026-kopdar-table', kind: 'photo', title: KOPDAR, detail: w('Around the table', 'Satu meja') },
  { file: '2026-kopdar-with-guest', kind: 'photo', title: KOPDAR },
  { file: '2026-tossideas-card', kind: 'flyer', title: 'TOSSIDEAS', detail: w('Speaker, The Myth of Balance', 'Pembicara, The Myth of Balance') },
  { file: '2026-tossideas-stage', kind: 'photo', title: 'On stage' },
  { file: '2026-idx-keind-slide', kind: 'photo', title: 'IDX & KEIND Go Public Seminar', detail: w('Speaker, Build. Scale. IPO.', 'Pembicara, Build. Scale. IPO.') },
  { file: '2026-idx-keind-group', kind: 'photo', title: 'IDX & KEIND Go Public Seminar' },
  { file: '2026-coaching-conference', kind: 'photo', title: 'Coaching Conference' },
  { file: '2026-idmc-stage', kind: 'photo', title: IDMC, detail: w('Panel', 'Panel') },
  { file: '2026-idmc-speaking', kind: 'photo', title: IDMC },
  { file: '2026-idmc-vip-pass', kind: 'photo', title: 'IDMC', detail: w('VIP pass', 'VIP pass') },
  { file: '2026-idmc-selfie', kind: 'photo', title: 'IDMC' },
  { file: 'idmc-mindsetmerdeka-screen', kind: 'photo', title: MM, detail: w('Speaker, author of Udah, Gini Aja! and founder of MindsetMerdeka', 'Pembicara, penulis Udah, Gini Aja! dan founder MindsetMerdeka') },
  { file: 'idmc-mindsetmerdeka-group', kind: 'photo', title: MM, detail: w('Meet & Greet, Book Signing, Creative Business Gathering', 'Meet & Greet, Book Signing, Creative Business Gathering') },
  { file: 'udah-gini-aja-podcast', kind: 'photo', title: 'Udah, Gini Aja!', detail: w('At the mic', 'Di depan mic') },
  { file: 'bigthinkers-guest-1', kind: 'photo', title: BT },
  { file: 'bigthinkers-guest-2', kind: 'photo', title: BT, detail: w('With Udah, Gini Aja!', 'Bersama Udah, Gini Aja!') },
  { file: 'bigthinkers-guest-3', kind: 'photo', title: BT, detail: w('With Udah, Gini Aja!', 'Bersama Udah, Gini Aja!') },
  { file: 'bigthinkers-guest-4', kind: 'photo', title: BT, detail: w('With Udah, Gini Aja!', 'Bersama Udah, Gini Aja!') },
  { file: 'scale-up-aksoro', kind: 'photo', title: 'Scale Up 2.0' },
  { file: 'yellow-hoodie-mic', kind: 'photo', title: ALONG, detail: w('At the mic', 'Di depan mic') },
  { file: '2022-webinar-kolaborasi-komunitas', kind: 'flyer', title: 'Webinar Nasional: Pentingnya Kolaborasi melalui Komunitas untuk Indonesia Maju', detail: w('Panelist, Founder Mindset Merdeka', 'Panelis, Founder Mindset Merdeka') },
  { file: 'gue-ogah-ribet-with-raffi', kind: 'photo', title: 'Gue Ogah Ribet', detail: w('With Raffi Ahmad', 'Bersama Raffi Ahmad') },
  { file: 'warteg-boyz-sukses-bisnis', kind: 'flyer', title: 'Warteg Boyz Kumpul: Sukses Bisnis', detail: w('BroNeal, The Hacker, on Zoom and YouTube', 'BroNeal, The Hacker, di Zoom dan YouTube') },
  { file: 'biznis-id-webinar', kind: 'flyer', title: 'biznis.id' },
  { file: '2020-millennials-mentoring', kind: 'flyer', title: 'Millennials Mentoring Program (MMP): Social Entrepreneur', detail: w('Mentor, Rumah Millennials and Kewirausahaan Sosial UGM', 'Mentor, Rumah Millennials dan Kewirausahaan Sosial UGM') },
  { file: '2019-talkshow-upnvj', kind: 'photo', title: 'Talkshow, Manfest UPNVJ' },
  { file: 'talkshow-sumpah-pemuda', kind: 'flyer', title: 'Talkshow Inspiratif Sumpah Pemuda, Spesial Ulang Tahun ke-5 Secangkir Kopi', detail: w('Speaker, Founder Calibreworks, at Yogyatorium Dagadu', 'Pembicara, Founder Calibreworks, di Yogyatorium Dagadu') },
  { file: '2018-up-your-game-conference', kind: 'flyer', title: 'Up Your Game Conference, South East Asia Tour', detail: w('Speaker in Jakarta, MindfulPreneur and Chief Happiness Coach', 'Pembicara di Jakarta, MindfulPreneur dan Chief Happiness Coach') },
  { file: '2018-payoneer-forum-jakarta', kind: 'flyer', title: 'The Payoneer Forum Jakarta: Digital Revolution Summit', detail: w('Moderator, CEO and Co-Founder iDAFF', 'Moderator, CEO dan Co-Founder iDAFF') },
  { file: '2017-festival-entrepreneur-indonesia', kind: 'flyer', title: 'Festival Entrepreneur Indonesia #2, Kuta, Bali', detail: w('Speaker, Opportunities vs Possibilities', 'Pembicara, Opportunities vs Possibilities') },
  { file: '2017-localstartupfest-2', kind: 'flyer', title: 'LocalStartupFest 2.0, Kuningan City', detail: w('Speaker, Co-Founder and CEO at iDAFF', 'Pembicara, Co-Founder dan CEO iDAFF') },
  { file: '2017-localstartupfest-speakers', kind: 'flyer', title: 'LocalStartupFest', detail: w('Speaker, Chairman of Agrotech ATSINDO', 'Pembicara, Chairman of Agrotech ATSINDO') },
  { file: '2017-atsindo-launching', kind: 'flyer', title: 'ATSINDO Launching, Association of Technology Startup Indonesia', detail: w('Moderator, Head of Agro Tech ATSINDO', 'Moderator, Kabid Agro Tech ATSINDO') },
  { file: '2016-i-speak', kind: 'flyer', title: 'I SPEAK: Passion Create Creation', detail: w('Speaker, CEO of CalibreWorks', 'Pembicara, CEO CalibreWorks') },
  { file: '2015-hipmi-jaya-entrepreneur-series', kind: 'flyer', title: 'HIPMI Jaya Entrepreneur Series: Business Growth Hacked', detail: w('Speaker, Paramadina Graduate School', 'Pembicara, Paramadina Graduate School') },
  { file: '2015-8-cara-mudah-sikapi-pajak', kind: 'flyer', title: 'Seminar & Talkshow: 8 Cara Mudah Sikapi Pajak', detail: w('Moderator, Founder UKMPintar.com', 'Moderator, Founder UKMPintar.com') },
  { file: 'trisakti-creativepreneur', kind: 'flyer', title: 'Universitas Trisakti: The Spirit of Creativepreneur', detail: w('Speaker, CEO and Founder Calibreworks.com', 'Pembicara, CEO dan Founder Calibreworks.com') },
  { file: 'kopi-united', kind: 'photo', title: 'Kopi United, Koperasi Komunitas Kopi Indonesia', detail: w('Blok M Square', 'Blok M Square') },
  { file: 'kopi-united-table', kind: 'photo', title: 'Kopi United' },
  { file: '2013-paradisus-bali', kind: 'photo', title: 'Paradisus by Meliá, Bali' },
  { file: 'on-stage', kind: 'photo', title: 'On stage' },
  { file: 'group-photo-1', kind: 'photo', title: 'Along the way' },
  { file: 'night-out', kind: 'photo', title: 'Along the way' },
  { file: 'group-night-1', kind: 'photo', title: ALONG },
  { file: 'selfie-crowd', kind: 'photo', title: ALONG },
  { file: 'group-stage-screen', kind: 'photo', title: ALONG },
  { file: 'group-dinner', kind: 'photo', title: ALONG },
  { file: 'three-friends-mall', kind: 'photo', title: ALONG },
  { file: 'with-a-mentor', kind: 'photo', title: ALONG },
  { file: 'golden-moment-adi-sasono', kind: 'photo', title: 'Golden Moment', detail: w('Mentoring with the late Adi Sasono', 'Mentoring dengan sang guru, alm. Adi Sasono') },
  { file: 'festival-kopi-media-indonesia', kind: 'photo', title: 'Festival Kopi' },
  { file: 'duo-cafe-selfie', kind: 'photo', title: ALONG },
  { file: 'duo-ecmall-backdrop', kind: 'photo', title: ALONG },
  { file: 'duo-seated-event', kind: 'photo', title: ALONG },
  { file: 'selfie-trio-event', kind: 'photo', title: ALONG },
  { file: 'trio-event-front-row', kind: 'photo', title: ALONG },
  { file: 'trio-green-screen', kind: 'photo', title: ALONG },
  { file: 'duo-talk-chairs', kind: 'photo', title: ALONG, detail: w('In conversation', 'Berbincang') },
  { file: 'with-gue-ogah-ribet-books', kind: 'photo', title: 'Gue Ogah Ribet', detail: w('With my books', 'Bersama buku saya') },
  { file: 'speaking-at-flipchart', kind: 'photo', title: ALONG, detail: w('At the flipchart', 'Di depan flipchart') },
  { file: 'rans-entertainment-table', kind: 'photo', title: 'RANS Entertainment' },
  { file: 'opportunities-vs-possibilities-collage', kind: 'photo', title: 'Opportunities vs Possibilities' },
  { file: 'group-profit-backdrop', kind: 'photo', title: ALONG },
  { file: 'selfie-group-event', kind: 'photo', title: ALONG },
  { file: 'duo-wooden-restaurant', kind: 'photo', title: ALONG },
  { file: 'office-birthday-cake', kind: 'photo', title: ALONG, detail: w('A birthday', 'Ulang tahun') },
  { file: 'office-team-whiteboard', kind: 'photo', title: ALONG, detail: w('With the team', 'Bersama tim') },
  { file: 'helicopter-selfie', kind: 'photo', title: ALONG },
  { file: 'duo-idaff-selfie', kind: 'photo', title: ALONG },
  { file: 'techinasia-jakarta', kind: 'photo', title: 'Tech in Asia Jakarta' },
  { file: 'bigthinkers-guest-5', kind: 'photo', title: BT },
  { file: 'bigthinkers-guest-6', kind: 'photo', title: BT },
  { file: 'ai-boss-camp-laptop', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'ai-boss-camp-class', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'ai-boss-camp-extra-employee', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'ai-boss-camp-table', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'ai-boss-camp-map-the-work', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'ai-boss-camp-room', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'ai-boss-camp-mic', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'ai-boss-camp-coaching', kind: 'photo', title: 'AI Boss Camp' },
  { file: 'group-warung-dinner', kind: 'photo', title: ALONG },
  { file: 'cerita-untuk-indonesia', kind: 'photo', title: 'Cerita untuk Indonesia' },
]

/**
 * Photos of Sunil alone or with one or two others, shown first in this order (Sunil's ask on 13 December 2026).
 * Bigger group photos follow, then every event flyer.
 */
const FRONT = [
  'gue-ogah-ribet-with-raffi',
  'bigthinkers-guest-1',
  'bigthinkers-guest-2',
  'bigthinkers-guest-3',
  'bigthinkers-guest-4',
  'bigthinkers-guest-5',
  'bigthinkers-guest-6',
  'cerita-untuk-indonesia',
  '2026-idmc-selfie',
  '2026-kopdar-with-guest',
  'three-friends-mall',
  'with-a-mentor',
  'night-out',
  'golden-moment-adi-sasono',
  'festival-kopi-media-indonesia',
  'duo-cafe-selfie',
  'duo-ecmall-backdrop',
  'duo-seated-event',
  'selfie-trio-event',
  'trio-event-front-row',
  'trio-green-screen',
  'duo-talk-chairs',
  'duo-wooden-restaurant',
  'duo-idaff-selfie',
  'ai-boss-camp-laptop',
  'ai-boss-camp-table',
  '2026-kopdar-books',
  '2026-kopdar-panel-2',
  '2026-kopdar-panel-1',
  '2026-kopdar-speaking',
  '2026-tossideas-stage',
  '2026-idmc-speaking',
  'udah-gini-aja-podcast',
  'yellow-hoodie-mic',
  'on-stage',
  'with-gue-ogah-ribet-books',
  'speaking-at-flipchart',
  'techinasia-jakarta',
  'helicopter-selfie',
  'office-birthday-cake',
  'ai-boss-camp-map-the-work',
  'ai-boss-camp-mic',
]

const byFile = (file: string): Shot => {
  const shot = ALL.find((s) => s.file === file)
  if (!shot) throw new Error(`Gallery: no shot named ${file}`)
  return shot
}

/** Page order: Sunil alone or with one or two others, then group photos, then every event flyer at the bottom. */
export const SHOTS: Shot[] = [
  ...FRONT.map(byFile),
  ...ALL.filter((s) => s.kind === 'photo' && !FRONT.includes(s.file)),
  ...ALL.filter((s) => s.kind === 'flyer'),
]

const WORDS = {
  en: {
    title: 'Gallery | Sunil Tolani, The Clarity Architect',
    description: 'Stages, panels and events with Sunil Tolani: event flyers and photos from the road so far.',
    eyebrow: 'Gallery',
    heading: 'Moments *on the road*',
    intro: 'Stages, panels and the people along the way. Tap a photo to see it whole.',
    titles: { 'On stage': 'On stage', 'Along the way': 'Along the way' } as Record<string, string>,
    flyer: 'Event flyer', photo: 'Photo',
    prev: 'Previous photo', next: 'Next photo', close: 'Close', of: 'of', viewer: 'Photo viewer',
    close_: { heading: 'Have a *stage* in mind?', body: 'Tell me about the event, the audience and the date.', primary: 'Invite me to speak', secondary: 'Read my journey' },
  },
  id: {
    title: 'Galeri | Sunil Tolani, The Clarity Architect',
    description: 'Panggung, panel, dan acara bersama Sunil Tolani: flyer acara dan foto dari perjalanan sejauh ini.',
    eyebrow: 'Galeri',
    heading: 'Momen *di perjalanan*',
    intro: 'Panggung, panel, dan orang-orang di sepanjang jalan. Ketuk foto untuk melihatnya utuh.',
    titles: { 'On stage': 'Di panggung', 'Along the way': 'Di sepanjang jalan' } as Record<string, string>,
    flyer: 'Flyer acara', photo: 'Foto',
    prev: 'Foto sebelumnya', next: 'Foto berikutnya', close: 'Tutup', of: 'dari', viewer: 'Penampil foto',
    close_: { heading: 'Punya *panggung* yang ingin diisi?', body: 'Ceritakan acaranya, audiensnya, dan tanggalnya.', primary: 'Undang saya bicara', secondary: 'Baca perjalanan saya' },
  },
}
export const galleryWords = () => WORDS[lang()]

const title = (s: Shot) => galleryWords().titles[s.title] ?? s.title
const detail = (s: Shot) => (s.detail ? s.detail[lang()] : '')
const alt = (s: Shot) => `${s.kind === 'flyer' ? galleryWords().flyer : galleryWords().photo}: ${[title(s), detail(s)].filter(Boolean).join(', ')}`

const tile = (s: Shot, first: boolean): Raw => {
  const [fw, fh, sw, sh] = SIZES[s.file]
  return html`<li style="--r:${(fw / fh).toFixed(3)}"><a class="g-shot" href="/assets/journey/${s.file}.webp?v=2" data-shot data-w="${fw}" data-h="${fh}" data-title="${title(s)}" data-detail="${detail(s)}">
<img src="/assets/journey/${s.file}-sm.webp?v=2" alt="${alt(s)}" width="${sw}" height="${sh}"${first ? raw(' fetchpriority="high"') : raw(' loading="lazy"')} decoding="async" />
<span class="g-shot-cap" aria-hidden="true">${title(s)}</span>
</a></li>`
}

function data(c: SiteContent): object {
  const g = galleryWords()
  const url = `${SITE_URL}${local(GALLERY_PATH)}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: g.title, description: g.description, inLanguage: lang(),
        isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#person` }, dateModified: c.modified,
        breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.home.name, item: `${SITE_URL}${local('/')}` },
          { '@type': 'ListItem', position: 2, name: g.eyebrow, item: url },
        ] },
      },
    ],
  }
}

/** The Gallery page: one grid of photos set edge to edge in rows of one height, and a viewer that opens each photo whole. */
export function renderGallery(content: SiteContent): string {
  const g = galleryWords()
  return `<!DOCTYPE html>
${toString(html`<html lang="${lang()}" data-whatsapp="${content.site.whatsapp}" class="home-v2 gallery-page">
${head(content, { title: g.title, description: g.description, path: GALLERY_PATH, data: data(content), styles: [`/${HOME_STYLES}`, '/gallery.css?v=7'] })}
<body>
${header(content, GALLERY_PATH)}
<main id="main">
<section class="g-hero v2-grid-bg" id="top">
<div class="shell">
<p class="v2-eyebrow">${g.eyebrow}</p>
<h1>${emphasis(g.heading)}</h1>
<p class="g-intro">${g.intro}</p>
</div>
</section>

<section class="g-body" aria-labelledby="top">
<div class="shell">
<ul class="g-grid">
${lines(SHOTS.map((s, i) => tile(s, i === 0)))}
</ul>
</div>
</section>

<section class="v2-close" id="work" aria-labelledby="close-h">
<div class="shell">
<div class="v2-close-panel" data-reveal>
<div class="v2-orbits v2-orbits-close" aria-hidden="true"><i></i><i></i><i></i></div>
<h2 id="close-h">${emphasis(g.close_.heading)}</h2>
<p>${g.close_.body}</p>
<p><a class="btn btn-paper" href="#speak" data-open="speak">${g.close_.primary}</a></p>
<p class="v2-close-links"><a href="${local(JOURNEY_PATH)}">${g.close_.secondary}</a></p>
</div>
</div>
</section>
</main>
${footer(content, GALLERY_PATH)}
${engageDialog(content)}
<dialog class="g-viewer" id="viewer" aria-label="${g.viewer}" data-of="${g.of}">
<figure class="g-viewer-frame">
<img alt="" />
<figcaption><b></b><span></span><small></small></figcaption>
</figure>
<button type="button" class="g-viewer-btn g-viewer-prev" aria-label="${g.prev}">${raw('&#8249;')}</button>
<button type="button" class="g-viewer-btn g-viewer-next" aria-label="${g.next}">${raw('&#8250;')}</button>
<button type="button" class="g-viewer-close" aria-label="${g.close}">${raw('&times;')}</button>
</dialog>
<script src="/script.js?v=22"></script>
<script src="/gallery.js?v=2"></script>
</body>
</html>`)}
`
}

/** every large and small file the gallery asks for, for the tests */
export const galleryFiles = (): string[] => SHOTS.flatMap((s) => [`assets/journey/${s.file}.webp`, `assets/journey/${s.file}-sm.webp`])
