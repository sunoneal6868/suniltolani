import type { JourneyCopy } from '../journey'
import { STAGE_PHOTO, STUDIO_PHOTO } from '../home'

/** The My Journey page in Indonesian. Same road, same order; *words* are italic. */
export const JOURNEY_ID: JourneyCopy = {
  title: 'Perjalanan Saya | Sunil Tolani, The Clarity Architect',
  description:
    'Dua puluh lima tahun membangun sistem, dan manusia di dalamnya: perjalanan Sunil Tolani dari arsitektur sistem dan kepemimpinan teknologi ke coaching, buku, panggung, podcast, dan Satori Triveka.',
  eyebrow: 'Perjalanan Saya',
  heading: 'Dua puluh lima tahun membangun sistem, *dan manusia di dalamnya.*',
  intro:
    'Saya memulai karier dengan merancang software dan sistem untuk bisnis. Selama 25 tahun, pertanyaan yang saya geluti bergeser dari bagaimana sebuah sistem berjalan menjadi kenapa orang-orang di dalamnya memutuskan seperti yang mereka lakukan. Inilah versi singkat perjalanan itu.',
  roles: ['Penulis', 'Pembicara Publik', 'Trainer', 'Astrologi Veda', 'Aktif di komunitas dan organisasi'],
  years: { n: '25+', label: 'tahun' },
  road: { label: 'Perjalanan', heading: '*Perjalanannya*' },
  before: [
    {
      title: 'Sang pembangun',
      text: 'Arsitektur sistem dan pengembangan software. Selama lebih dari dua puluh tahun saya merancang software dan sistem di sekitarnya, dan belajar bagaimana pekerjaan benar-benar bergerak di sebuah perusahaan: siapa yang memutuskan, di mana pekerjaan tertahan, dan di mana masalah yang sama terus muncul.',
    },
    {
      title: 'Pemimpin teknologi',
      text: 'CTO dan strategic mentor di Lumino Digital Kreativ, sebuah agensi kreatif digital, mendampingi CEO dan COO-nya. Komisaris PT Yelooo Integra Datanet Tbk, perusahaan telekomunikasi yang tercatat di bursa.',
    },
  ],
  turn: {
    label: 'Titik balik',
    year: '2013',
    text: 'Pada 2013, perjalanan pengembangan diri saya dimulai. Seiring waktu, perjalanan itu tumbuh menjadi praktik kesadaran diri, dan sampai sekarang masih terus bertumbuh. Kerja batin itulah yang kemudian membawa saya ke dunia coaching.',
  },
  after: [
    {
      title: 'Sang coach',
      text: 'Saya belajar menjadi hipnoterapis, NLP coach, life coach, dan business coach, lalu mendirikan Sukha Tumuwuh untuk life coaching, hipnoterapi, dan NLP di ruang non-klinis dengan batasan yang jelas.',
    },
    {
      title: 'Penulis dan pembicara',
      text: 'Buku pertama saya, *Gue Ogah Ribet*, diterbitkan Aksoro.id. Lalu menyusul *Udah, Gini Aja!*, dengan acara meet and greet dan book signing yang diliput Media Indonesia, kemudian ebook *Udah, Tenang Aja!* dan *Semesta Bukan ATM!*. Sebagai pembicara publik dan trainer, saya sudah berbicara di banyak panggung, dari Xpreneur Summit dan IDMC sampai AI Boss Camp. Saya juga melatih tim secara in-house dan tetap aktif di komunitas dan organisasi.',
      photo: STAGE_PHOTO,
      caption: 'AI Boss Camp, Desember 2026',
    },
    {
      title: 'Sang host',
      text: 'Saya ikut mendirikan BigThinkersID, brand media dan podcast, dan memandu percakapannya tentang keputusan di balik cerita sukses. Saya juga berbagi pemikiran yang lebih singkat di podcast saya, Mindset Merdeka, dan lewat esai di Substack.',
      photo: STUDIO_PHOTO,
      caption: 'Studio BigThinkersID',
    },
    {
      title: 'Sang founder',
      text: 'Saya mendirikan Satori Triveka untuk konsultasi, coaching, dan AI enablement bagi pemimpin dan tim. Saya menciptakan B.E.S.T.I.E Framework, sistem yang mendahulukan kejernihan untuk pengusaha dan pemimpin, lalu KinerjaTim, asesmen kinerja tim untuk bisnis Indonesia, dan Profilsemesta, yang berbasis astrologi Veda.',
    },
    {
      title: 'Hari ini',
      text: 'Semuanya bertemu dalam satu jenis pekerjaan: membantu orang di persimpangan dan founder yang menghadapi keputusan sulit untuk melihat apa yang membentuk keputusan itu, lalu memutuskan langkah berikutnya.',
    },
  ],
  bring: {
    label: 'Yang saya bawa',
    heading: 'Yang saya *bawa*',
    items: [
      { icon: 'tech', title: 'Teknologi', items: ['Arsitektur sistem', 'Pengembangan dan delivery software', 'Data dan dashboard KPI', 'AI enablement'] },
      { icon: 'business', title: 'Bisnis', items: ['Konsultasi', 'Advisory sebagai Fractional CEO', 'Kinerja tim', 'Digital marketing dan content distribution'] },
      { icon: 'mind', title: 'Kepemimpinan dan mindset', items: ['Life coaching dan business coaching', 'Konseling non-klinis', 'Hipnoterapi', 'Corporate training'] },
      { icon: 'media', title: 'Media dan kepenulisan', items: ['Empat buku', 'BigThinkersID', 'Mindset Merdeka', 'Esai di Substack dan Medium'] },
    ],
  },
  more: { label: 'Selengkapnya', heading: 'Buku, media, *dan usaha*', intro: 'Semua yang saya tulis, pandu, dan bangun, di satu tempat.' },
  certs: {
    label: 'Sertifikasi',
    heading: '*Sertifikasi*',
    items: ['Certified Hypnotherapist (CHt)', 'NLP Associate Coach', 'Certified Life Coach', 'Certified Business Coach'],
  },
  close: {
    heading: 'Di mana Anda berada *di perjalanan Anda sendiri?*',
    body: 'Beberapa kalimat sudah cukup. Ceritakan apa yang sedang berubah, apa yang terus berulang, atau apa yang sedang Anda putuskan.',
    primary: 'Ceritakan yang sedang terjadi',
    secondary: 'Lihat cara saya membantu',
  },
  ui: { breadcrumb: 'Perjalanan Saya', nowrap: 'Dua puluh lima' },
}
