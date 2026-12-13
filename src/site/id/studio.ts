import { inLang, translator, type Lang } from '../lang'
import type { SiteContent } from '../types'

/**
 * Indonesian for the English text that comes from the Studio, and for the descriptions of the site's own
 * photos. Each entry is matched on the exact English words. When the owner changes a text in the Studio,
 * the Indonesian page shows the new English words until an entry is added here, so it never shows an old
 * translation of something that has changed. Testimonials, essay and press titles keep their own words.
 */
export const STUDIO_ID: Record<string, string> = {
  // search engines and sharing
  'Sunil Tolani | Clarity Architect, Coach, AI Consultant & Speaker': 'Sunil Tolani | Clarity Architect, Coach, Konsultan AI & Pembicara',
  'Sunil Tolani, the Clarity Architect: life and business coaching, AI consulting and speaking. Author, BigThinkersID host, Satori Triveka founder.':
    'Sunil Tolani, the Clarity Architect: life coaching, business coaching, konsultasi AI, dan pembicara. Penulis, host BigThinkersID, dan pendiri Satori Triveka.',
  'Sunil Tolani: coaching, consulting and speaking': 'Sunil Tolani: coaching, konsultasi, dan pembicara',
  'Life and business coaching, AI consulting and speaking. Consult, invite to speak, or collaborate.':
    'Life coaching, business coaching, konsultasi AI, dan pembicara. Konsultasi, undang sebagai pembicara, atau ajak berkolaborasi.',
  'Sunil Tolani, the Clarity Architect. Coaching, consulting and speaking.': 'Sunil Tolani, the Clarity Architect. Coaching, konsultasi, dan pembicara.',

  // menu
  Profile: 'Profil',
  Fields: 'Bidang',
  'In Action': 'Momen',
  Books: 'Buku',
  Ventures: 'Usaha',
  Writing: 'Tulisan',
  'Let’s talk': 'Mari bicara',

  // roles in the moving band
  Author: 'Penulis',
  Speaker: 'Pembicara',

  // profile
  'The man behind the mind': 'Sosok di balik pemikiran',
  'At the intersection of consciousness, entrepreneurship and human development, Sunil Tolani brings together over 25 years of professional experience, entrepreneurial insights and a lifelong exploration of what it means to live consciously.':
    'Di titik temu antara kesadaran, kewirausahaan, dan pengembangan manusia, Sunil Tolani memadukan lebih dari 25 tahun pengalaman profesional, wawasan sebagai pengusaha, dan penjelajahan seumur hidup tentang apa artinya hidup dengan sadar.',
  'His work extends across personal development, business transformation, leadership, authorship, media and digital innovation.':
    'Karyanya mencakup pengembangan diri, transformasi bisnis, kepemimpinan, kepenulisan, media, dan inovasi digital.',
  'As an author, his works include *Udah, Gini Aja!*, *Gue Ogah Ribet*, and *Udah, Tenang Aja!*, exploring life, mindset, spirituality and human consciousness through an unconventional yet practical lens.':
    'Sebagai penulis, karyanya antara lain *Udah, Gini Aja!*, *Gue Ogah Ribet*, dan *Udah, Tenang Aja!*, yang membahas hidup, mindset, spiritualitas, dan kesadaran manusia lewat sudut pandang yang tidak biasa, tapi tetap praktis.',
  'As the Founder of Satori Triveka, Creator of the B.E.S.T.I.E Framework, and Co-Founder & Host of BigThinkersID Media Podcast, Sunil translates ideas into frameworks, conversations, platforms and meaningful experiences.':
    'Sebagai Founder Satori Triveka, pencipta B.E.S.T.I.E Framework, serta Co-Founder dan Host BigThinkersID Media Podcast, Sunil mengubah gagasan menjadi kerangka kerja, percakapan, platform, dan pengalaman yang bermakna.',
  'Beyond his professional endeavors, his work is driven by a deeper purpose: helping individuals recognize their unconscious patterns, challenge their limiting beliefs, and reclaim the freedom to consciously create their lives.':
    'Di luar kiprah profesionalnya, karyanya digerakkan oleh tujuan yang lebih dalam: membantu orang mengenali pola bawah sadarnya, menantang keyakinan yang membatasi, dan merebut kembali kebebasan untuk menciptakan hidupnya dengan sadar.',

  // fields
  Technology: 'Teknologi',
  'Digital transformation, software, AI at work and agritech.': 'Transformasi digital, software, AI di tempat kerja, dan agritech.',
  Business: 'Bisnis',
  'Building companies and mentoring startups and small businesses.': 'Membangun perusahaan serta membimbing startup dan usaha kecil.',
  'Leadership & mindset': 'Kepemimpinan & mindset',
  'Training, mentoring and coaching for people and teams.': 'Pelatihan, mentoring, dan coaching untuk individu dan tim.',
  'Media & authorship': 'Media & kepenulisan',
  'BigThinkersID, MindsetMerdeka and four books.': 'BigThinkersID, MindsetMerdeka, dan empat buku.',

  // links and headings
  'As covered in': 'Diliput oleh',
  'All recommendations on LinkedIn': 'Semua rekomendasi di LinkedIn',
  'All digital products': 'Semua produk digital',
  'All essays on Substack': 'Semua esai di Substack',
  'Mindset Merdeka on Spotify': 'Mindset Merdeka di Spotify',
  Interviews: 'Wawancara',
  'Question deeply. Live consciously. *Create freely.*': 'Bertanya lebih dalam. Hidup dengan sadar. *Berkarya dengan bebas.*',
  'Stages, rooms and conversations.': 'Panggung, ruang, dan percakapan.',

  // the form's titles and the first line of the WhatsApp message
  'Consult with me': 'Konsultasi dengan saya',
  'Tell me where you are. The more honest the answer, the more useful the first conversation.':
    'Ceritakan posisi Anda saat ini. Makin jujur jawabannya, makin berguna percakapan pertama kita.',
  'CONSULTATION REQUEST': 'PERMINTAAN KONSULTASI',
  'Invite me to speak': 'Undang saya sebagai pembicara',
  'Share the room, the date and what people should leave with.': 'Ceritakan acaranya, tanggalnya, dan apa yang perlu dibawa pulang peserta.',
  'SPEAKING INVITATION': 'UNDANGAN PEMBICARA',
  'Collaborate with me': 'Berkolaborasi dengan saya',
  'Tell me the idea and why it deserves to exist.': 'Ceritakan idenya, dan kenapa ide itu layak diwujudkan.',
  'COLLABORATION PROPOSAL': 'PROPOSAL KOLABORASI',

  // books
  'Where the writing began. Sunil’s first book, published by Aksoro.id in 2021. No longer on sale.':
    'Awal perjalanan menulis. Buku pertama Sunil, terbit lewat Aksoro.id pada 2021. Sudah tidak dijual lagi.',
  'Visit the book': 'Lihat bukunya',
  'Buy on Shopee': 'Beli di Shopee',
  'Get the ebook': 'Dapatkan ebooknya',
  'Book: Udah, Gini Aja!': 'Buku: Udah, Gini Aja!',
  'Udah, Tenang Aja! ebook cover by Sunil R. Tolani': 'Sampul ebook Udah, Tenang Aja! karya Sunil R. Tolani',
  'Semesta Bukan ATM! ebook cover by Sunil R. Tolani': 'Sampul ebook Semesta Bukan ATM! karya Sunil R. Tolani',
  'Book: Gue Ogah Ribet, front and back cover': 'Buku: Gue Ogah Ribet, sampul depan dan belakang',

  // what Sunil does in each venture
  'Life Coach & Practitioner': 'Life Coach & Praktisi',
  Creator: 'Pencipta',
  'Vedic Astrology': 'Astrologi Veda',

  // photos
  'Sunil Tolani, the Clarity Architect: life coach, business coach, AI consultant and speaker':
    'Sunil Tolani, the Clarity Architect: life coach, business coach, konsultan AI, dan pembicara',
  'Sunil Tolani writing notes in his study': 'Sunil Tolani menulis catatan di ruang kerjanya',
  'Sunil Tolani speaking to a room of business owners at AI Boss Camp, next to a slide that reads Make the Work Visible':
    'Sunil Tolani berbicara di depan para pemilik bisnis di AI Boss Camp, di samping slide bertuliskan Make the Work Visible',
  'Sunil Tolani presenting a slide titled Why Map the Work to business owners at AI Boss Camp':
    'Sunil Tolani mempresentasikan slide berjudul Why Map the Work kepada para pemilik bisnis di AI Boss Camp',
  'Sunil Tolani laughing as he answers a question with a microphone at AI Boss Camp': 'Sunil Tolani tertawa sambil menjawab pertanyaan dengan mikrofon di AI Boss Camp',
  'A full room of business owners working on laptops during an AI Boss Camp session led by Sunil Tolani':
    'Ruangan penuh pemilik bisnis yang bekerja dengan laptop dalam sesi AI Boss Camp yang dipandu Sunil Tolani',
  'Sunil Tolani pointing at a laptop screen as he works through an exercise with participants at their table':
    'Sunil Tolani menunjuk layar laptop saat mengerjakan latihan bersama peserta di meja mereka',
  'Sunil Tolani laughing with participants at a table during an AI Boss Camp working session': 'Sunil Tolani tertawa bersama peserta di meja dalam sesi kerja AI Boss Camp',
  'Sunil Tolani with AI Boss Camp participants, each holding a copy of Udah, Gini Aja!': 'Sunil Tolani bersama peserta AI Boss Camp, masing-masing memegang buku Udah, Gini Aja!',
  'Sunil Tolani hosting a conversation in the BigThinkersID studio': 'Sunil Tolani memandu percakapan di studio BigThinkersID',
  'Sunil Tolani hosting at the BigThinkers podcast table': 'Sunil Tolani memandu podcast di meja BigThinkers',
}

/** Indonesian words for a Studio text or photo description on an Indonesian page; the text itself otherwise. */
export const tr = translator(STUDIO_ID)

/** Fields that hold addresses or codes, never words to translate. */
const KEEP = new Set(['url', 'href', 'originalAsset', 'whatsapp', 'playlistId', 'spotifyShowId', 'lang', 'kind', 'look', 'area'])

const translate = (value: unknown, key = ''): unknown => {
  if (typeof value === 'string') return KEEP.has(key) ? value : tr(value)
  if (Array.isArray(value)) return value.map((item) => translate(item))
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, translate(v, k)]))
  return value
}

/** The Studio's content with every known English text in Indonesian, on an Indonesian page. Testimonials keep their own words. */
export function studioInLanguage(content: SiteContent): SiteContent {
  const { testimonials, essays, press, ...rest } = content
  return { ...(translate(rest) as Omit<SiteContent, 'testimonials' | 'essays' | 'press'>), testimonials, essays, press }
}

/** A page built in a language, with the Studio's words in that language where they have a translation. */
export const inLanguage =
  (language: Lang, build: (content: SiteContent) => string) =>
  (content: SiteContent): string =>
    inLang(language, () => build(language === 'id' ? studioInLanguage(content) : content))
