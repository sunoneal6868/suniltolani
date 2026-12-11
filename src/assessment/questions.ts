import type { TemplateKind } from '../billing/services'

/**
 * Default content of the three pre-assessment templates. The Studio page "Template pre-assessment"
 * can change the wording; when a list there is empty, these defaults are used.
 * Life and Business follow the Satori Triveka onboarding. Hypnotherapy is new and non-clinical.
 */

export const PRIVACY_VERSION = 'v1-2026-12'
export const AGREEMENT_VERSION = 'v1-2026-12'
export const TESTIMONIAL_VERSION = 'v1-2026-12'

export type Question = { text: string; options?: string[] }

export type TemplateDefaults = {
  wheelTitle: string
  wheel: string[]
  priority: string
  questions: Question[]
  screening: string[]
}

export const SHARED_QUESTION = 'Apa yang sudah Anda ketahui harus dilakukan, tetapi belum berani Anda lakukan?'

export const DEFAULTS: Record<TemplateKind, TemplateDefaults> = {
  life: {
    wheelTitle: 'Roda kehidupan',
    wheel: [
      'Karier atau pekerjaan',
      'Keuangan',
      'Hubungan dengan pasangan',
      'Hubungan dengan keluarga dan teman',
      'Kesehatan fisik',
      'Pertumbuhan diri',
      'Makna dan tujuan hidup',
      'Istirahat dan rekreasi',
    ],
    priority: 'Area mana yang ingin Anda naikkan skornya lebih dahulu, dan mengapa?',
    questions: [
      { text: 'Apa tiga hal yang paling penting dalam hidup Anda saat ini?' },
      { text: 'Jika Anda dapat hidup sepenuhnya selaras dengan diri Anda, seperti apa itu? Jawab dalam satu atau dua kalimat.' },
      { text: 'Adakah pola yang terus berulang, meskipun Anda ingin berubah?' },
      { text: 'Apa yang biasanya membuat Anda menyerah atau kembali ke kebiasaan lama?' },
      { text: 'Apa yang sudah pernah Anda coba sebelumnya, dan apa yang Anda pelajari dari pengalaman itu?' },
      { text: 'Dalam skala 1 sampai 10, seberapa siap Anda untuk berubah saat ini? Apa yang membuat skor Anda belum mencapai 10?' },
      { text: 'Siapa satu orang yang paling mendukung Anda?' },
    ],
    screening: [],
  },
  business: {
    wheelTitle: 'Roda bisnis',
    wheel: [
      'Arah dan strategi',
      'Keuangan',
      'Pemasaran',
      'Penjualan',
      'Operasional dan sistem',
      'Tim dan SDM',
      'Pelanggan',
      'Kepemimpinan dan diri sendiri',
    ],
    priority: 'Area bisnis mana yang ingin Anda naikkan skornya lebih dahulu, dan mengapa?',
    questions: [
      { text: 'Bisnis atau usaha Anda bergerak di bidang apa, dan sudah berjalan berapa lama?' },
      { text: 'Siapa pelanggan utama Anda, dan dari mana sebagian besar mereka datang?' },
      { text: 'Berapa orang yang terlibat dalam bisnis ini, termasuk Anda?', options: ['Sendiri', '2 sampai 5', '6 sampai 20', 'Lebih dari 20'] },
      { text: 'Dalam enam bulan ke depan, apa satu hal paling penting yang ingin berubah?' },
      { text: 'Bagaimana Anda akan mengetahui bahwa coaching ini berhasil? Sebutkan hal yang dapat diukur, jika ada.' },
      { text: 'Bagian bisnis mana yang paling sering menguras energi Anda?' },
      { text: 'Apa yang sudah Anda coba untuk memperbaikinya, dan apa hasilnya?' },
      { text: 'Dari pekerjaan Anda setiap minggu, berapa persen yang hanya Anda yang dapat mengerjakannya?' },
      { text: 'Keputusan apa yang saat ini masih harus melalui Anda, padahal sebenarnya dapat didelegasikan?' },
      { text: 'Berapa waktu yang realistis dapat Anda sisihkan untuk latihan di antara sesi?' },
    ],
    screening: [],
  },
  hypnotherapy: {
    wheelTitle: 'Kondisi Anda saat ini',
    wheel: ['Kualitas tidur', 'Ketenangan sehari-hari', 'Rasa percaya diri', 'Fokus', 'Energi harian', 'Hubungan dengan orang terdekat'],
    priority: 'Dari area di atas, mana yang paling ingin Anda perbaiki lebih dahulu, dan mengapa?',
    questions: [
      { text: 'Topik apa yang ingin Anda kerjakan dalam sesi hipnoterapi? Misalnya kebiasaan, rasa percaya diri, rasa cemas sebelum tampil, fokus, atau tidur.' },
      { text: 'Sejak kapan hal ini terasa mengganggu, dan dalam situasi apa paling sering muncul?' },
      { text: 'Seberapa besar pengaruhnya pada keseharian Anda saat ini?', options: ['Ringan', 'Sedang', 'Berat'] },
      { text: 'Apa yang sudah pernah Anda coba untuk mengatasinya, dan apa hasilnya?' },
      { text: 'Apakah Anda pernah mengikuti sesi hipnoterapi sebelumnya?', options: ['Belum pernah', 'Pernah, pengalamannya baik', 'Pernah, pengalamannya kurang nyaman'] },
      { text: 'Jika sesi ini berhasil, apa yang akan berbeda dalam keseharian Anda?' },
      { text: 'Adakah hal yang membuat Anda ragu atau khawatir tentang hipnoterapi?' },
      { text: 'Hal apa yang biasanya membuat Anda merasa tenang dan aman? Misalnya sebuah tempat, suara, atau kegiatan.' },
    ],
    screening: [
      'Apakah saat ini Anda sedang dalam perawatan psikiater atau psikolog?',
      'Apakah Anda pernah didiagnosis epilepsi, atau pernah mengalami kejang?',
      'Apakah Anda pernah didiagnosis gangguan psikotik, bipolar, atau gangguan disosiatif?',
      'Apakah Anda sedang mengonsumsi obat yang memengaruhi kesadaran, tidur, atau suasana hati?',
      'Apakah Anda punya kondisi jantung atau kondisi medis lain yang membuat Anda perlu menghindari emosi yang kuat?',
      'Dalam dua minggu terakhir, apakah Anda punya pikiran untuk menyakiti diri sendiri?',
    ],
  },
}

export const TIMEZONES = ['WIB', 'WITA', 'WIT', 'Lainnya'] as const
export const SUPPORT_STYLES = ['push', 'challenge', 'listen', 'mixed'] as const
export const SUPPORT_LABEL: Record<string, string> = {
  push: 'Didorong dan diberi target yang jelas',
  challenge: 'Ditantang untuk melihat sudut pandang lain',
  listen: 'Didengarkan terlebih dahulu, baru diarahkan',
  mixed: 'Campuran, tergantung situasi',
}

export const EXPECTATION_KEYS = ['wantFeel', 'fromCoach', 'avoid'] as const
export const EXPECTATION_LABEL: Record<(typeof EXPECTATION_KEYS)[number], string> = {
  wantFeel: 'Setelah program ini, apa yang ingin Anda rasakan atau miliki?',
  fromCoach: 'Dari Sunil, apa yang paling Anda harapkan?',
  avoid: 'Apa yang tidak ingin Anda alami selama sesi?',
}

/** Optional reflection questions on the testimonial screen. */
export const TESTIMONIAL_QUESTIONS = [
  { key: 't1', text: 'Apa yang Anda rasakan sebelum memulai program ini?' },
  { key: 't2', text: 'Perubahan apa yang paling terasa setelah program berjalan?' },
  { key: 't3', text: 'Apa yang paling berkesan dari cara sesi dilakukan?' },
  { key: 't4', text: 'Apakah ada hal yang ingin Anda sampaikan kepada orang lain yang sedang mempertimbangkan program serupa?' },
]

/**
 * Basic keyword check for signs of risk to self or others in the answers. It only raises a flag
 * for Sunil to follow up the same day. It does not decide anything about the client.
 */
export const RISK_PATTERNS = [
  /bunuh\s*diri/i,
  /menyakiti\s*diri/i,
  /sakiti\s*diri/i,
  /melukai\s*diri/i,
  /ingin\s*mati/i,
  /tidak\s*ingin\s*hidup/i,
  /lebih\s*baik\s*mati/i,
  /self[-\s]?harm/i,
  /suicid/i,
  /dianiaya/i,
  /dipukul/i,
  /diancam/i,
  /kekerasan/i,
]

export const containsRiskSignal = (values: unknown[]) =>
  values.some((v) => typeof v === 'string' && RISK_PATTERNS.some((p) => p.test(v)))
