import type { Image, SiteContent } from '../site/types'

const image = (originalAsset: string, width: number, height: number, alt: string): Image => ({ originalAsset, width, height, alt })
const youtube = 'https://www.youtube.com/@BigThinkersID'
const spotify = 'https://open.spotify.com/show/7d5vn9weUU2uWFTvy7e0xR'
const playlist = 'https://www.youtube.com/playlist?list=PLhyzAe2jW86_OkD_Vhe8sD1OoDQXaRa2Q'
const substack = 'https://suniltolani.substack.com/'
const medium = 'https://medium.com/@sunil.tolani'
const lynk = 'https://lynk.id/suniltolani'
const host = image('bigthinkers-solo.jpg', 708, 941, 'Sunil Tolani hosting at the BigThinkers podcast table')

/** The live page as it stood when the Studio was introduced. Words are copied, never rewritten. */
export const seedContent: SiteContent = {
  site: {
    seoTitle: 'Sunil Tolani | Mindset Hacker, Coach, AI Consultant & Speaker',
    seoDescription: 'Hire Sunil Tolani, the Mindset Hacker, for life and business coaching, AI consulting and speaking. Author, BigThinkersID host, Satori Triveka founder.',
    shareTitle: 'Hire Sunil Tolani to coach, consult or speak',
    shareDescription: 'Life and business coaching, AI consulting and speaking. Consult, invite to speak, or collaborate.',
    shareImageAlt: 'Sunil Tolani, the Mindset Hacker. Hire me to coach, consult or speak.',
    shareImage: image('og-image.jpg', 1200, 630, 'Sunil Tolani, the Mindset Hacker. Hire me to coach, consult or speak.'),
    whatsapp: '6281218182841',
    footerLine: 'Question deeply. Live consciously. *Create freely.*',
    socials: [
      { label: 'Instagram', url: 'https://instagram.com/nealtolani' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/suniltolani' },
      { label: 'TikTok', url: 'https://www.tiktok.com/@mindsetmerdeka' },
      { label: 'YouTube', url: youtube },
      { label: 'Spotify', url: spotify },
      { label: 'Substack', url: substack },
      { label: 'Medium', url: medium },
      { label: 'Lynk.id', url: lynk },
    ],
  },
  navigation: {
    items: [
      { label: 'Profile', href: '#profile' },
      { label: 'Fields', href: '#experience' },
      { label: 'In Action', href: '#in-action' },
      { label: 'Books', href: '#books' },
      { label: 'Ventures', href: '#ventures' },
      { label: 'Media', href: '#media' },
      { label: 'Writing', href: '#writing' },
    ],
    ctaLabel: 'Hire Sunil',
  },
  home: {
    name: 'Sunil Tolani',
    tagline: 'The Mindset Hacker',
    headline: [{ text: 'Hire me to' }, { text: '*coach,* *consult*' }, { text: 'or *speak.*' }],
    intro: 'For founders, leaders and teams who feel stuck: life and business coaching, AI consulting that fits real work, and talks that change how a room thinks.',
    proof: '25+ years of experience. Author of 4 books. Co-Founder and Host of BigThinkersID.',
    heroWord: 'Mindset Hacker',
    portrait: image('portrait.jpg', 1536, 1229, 'Sunil Tolani, the Mindset Hacker: life coach, business coach, AI consultant and speaker'),
    badge: 'Open for speaking · Invite Sunil ·',
    actions: [
      { label: 'Consult with me', detail: 'Life coaching, business coaching, AI consulting' },
      { label: 'Invite me to speak', detail: 'Keynotes, workshops, corporate training, podcasts' },
      { label: 'Collaborate with me', detail: 'Brand partnerships, content and ventures' },
    ],
    roles: {
      heading: 'Mindset *Hacker.*',
      intro: 'Over 25 years of entrepreneurial and professional experience, a lifelong exploration of consciousness, and one habit: questioning what everyone else takes for granted.',
      items: [
        { title: 'Life Coach', text: 'Life coaching, hypnotherapy and NLP through Sukha Tumuwuh. Recognise the pattern, then choose your response consciously.', linkLabel: 'Work on your mind', area: 'Life coaching' },
        { title: 'Business Coach', text: 'Strategy, leadership and alignment through Satori Triveka and the B.E.S.T.I.E Framework, for founders tired of thinking alone.', linkLabel: 'Work on your business', area: 'Business coaching' },
        { title: 'AI Enabler', text: 'Tech consulting grounded in systems architecture and software development. AI that fits how your team actually works.', linkLabel: 'Put AI to work', area: 'Tech consulting & AI enablement' },
        { title: 'Podcast Host', text: 'Co-Founder and Host of BigThinkersID. Real conversations about the decisions behind the success story.', linkLabel: 'Watch our conversation', url: youtube },
      ],
    },
    mirror: {
      heading: 'Which one sounds like you?',
      intro: 'Pick the sentence that is closest. It becomes the start of our conversation.',
      items: [
        { text: 'I’m successful, but I still feel stuck.', label: 'Clarity', area: 'Leadership & mindset coaching' },
        { text: 'My team is talented, but we’re not aligned.', label: 'Authority', area: 'Executive consulting' },
        { text: 'I want to build my personal brand, but I don’t know where to start.', label: 'Attention', area: 'Personal & product branding' },
        { text: 'I know AI can help, but it feels overwhelming.', label: 'Leverage', area: 'Tech consulting & AI enablement' },
      ],
    },
    band: [
      { text: 'Question deeply. Live consciously. Create freely. Question deeply. Live consciously.' },
      { text: 'Mindset Hacker, Life Coach, Business Coach, AI Enabler, Podcast Host, Author.' },
    ],
  },
  profile: {
    heading: 'The man behind the mind',
    lede: 'At the intersection of consciousness, entrepreneurship and human development, Sunil Tolani brings together over 25 years of professional experience, entrepreneurial insights and a lifelong exploration of what it means to live consciously.',
    paragraphs: [
      { text: 'His work extends across personal development, business transformation, leadership, authorship, media and digital innovation.' },
      { text: 'As an author, his works include *Udah, Gini Aja!*, *Gue Ogah Ribet*, and *Udah, Tenang Aja!*, exploring life, mindset, spirituality and human consciousness through an unconventional yet practical lens.' },
      { text: 'As the Founder of Satori Triveka, Creator of the B.E.S.T.I.E Framework, and Co-Founder & Host of BigThinkersID Media Podcast, Sunil translates ideas into frameworks, conversations, platforms and meaningful experiences.' },
      { text: 'Beyond his professional endeavors, his work is driven by a deeper purpose: helping individuals recognize their unconscious patterns, challenge their limiting beliefs, and reclaim the freedom to consciously create their lives.' },
    ],
    quote: 'He does not advocate a perfect life, but a conscious one.',
    values: [
      { title: 'Freedom', text: 'to choose what we create.' },
      { title: 'Responsibility', text: 'to own our actions.' },
      { title: 'Wisdom', text: 'to accept that not every outcome is within our control.' },
    ],
    signoff: 'Professional in conduct. Unfiltered in thought. Conscious in intention.',
    certifications: 'Certified Hypnotherapist (CHt), NLP Associate Coach, Certified Life Coach',
    photo: image('sunil-seated.webp', 1122, 1402, 'Sunil Tolani writing notes in his study'),
  },
  sections: {
    areas: {
      heading: 'The fields I work in',
      intro: 'Technology, business, people and media.',
      items: [
        { title: 'Technology', text: 'Digital transformation, software, AI at work and agritech.' },
        { title: 'Business', text: 'Building companies and mentoring startups and small businesses.' },
        { title: 'Leadership & mindset', text: 'Training, mentoring and coaching for people and teams.' },
        { title: 'Media & authorship', text: 'BigThinkersID, MindsetMerdeka and four books.' },
      ],
    },
    voices: {
      heading: 'In their words',
      intro: 'From clients and collaborators, as written on LinkedIn.',
      link: { label: 'All recommendations on LinkedIn', url: 'https://www.linkedin.com/in/suniltolani/details/recommendations/' },
    },
    inAction: { show: false, heading: 'In Action', intro: 'Stages, rooms and conversations.', buttonLabel: 'Invite me to speak' },
    books: {
      heading: 'Words that challenge',
      intro: 'Life, mindset, spirituality and human consciousness through an unconventional yet practical lens.',
      footLink: { label: 'All digital products', url: lynk },
    },
    services: { heading: 'Services', intro: 'Two practices you can work with.' },
    products: { heading: 'Digital products', intro: 'Frameworks and platforms built to be used, not admired.' },
    media: {
      heading: 'Conversations that matter',
      lede: '**BigThinkersID**, co-founded and hosted by Sunil. Real conversations, real decisions, real perspectives.',
      links: [
        { label: 'YouTube', url: youtube },
        { label: 'Mindset Merdeka on Spotify', url: spotify },
        { label: 'Interviews', url: playlist },
      ],
      buttonLabel: 'Partner with BigThinkersID',
      photo: host,
      pressHeading: 'As covered in',
    },
    writing: {
      heading: 'I simplify the complex.',
      beliefs: [
        { text: 'Clarity beats motivation.' },
        { text: 'Questions create more change than advice.' },
        { text: 'Growth is subtraction.' },
        { text: 'Simplicity is a superpower.' },
        { text: 'You’re not broken. You’re just human.' },
      ],
      links: [
        { label: 'All essays on Substack', url: substack },
        { label: 'Medium', url: medium },
      ],
    },
    work: {
      heading: 'Let’s do the *real* work.',
      panels: [
        { title: 'Consult with me', text: 'For founders, leaders and individuals who need to see the real problem and decide with confidence.', topics: 'Life coaching. Business coaching. Tech consulting and AI enablement.', buttonLabel: 'Start a consultation' },
        { title: 'Invite me to speak', text: 'For companies, communities and event organisers who want a room to leave thinking differently.', topics: 'Mindset, leadership and AI at work. Keynotes, workshops, corporate training, panels and podcasts.', buttonLabel: 'Send an invitation' },
        { title: 'Collaborate with me', text: 'For brands, media and builders with an idea worth putting real effort behind.', topics: 'BigThinkersID partnerships, content, publishing and business ventures.', buttonLabel: 'Propose an idea' },
      ],
    },
    know: {
      heading: 'Get to know me',
      intro: 'Interviews and conversations. Hear how I think before we talk.',
      posterLabel: 'The interview playlist',
      posterTitle: 'Sunil,*unfiltered.*',
      playlistId: 'PLhyzAe2jW86_OkD_Vhe8sD1OoDQXaRa2Q',
      spotifyShowId: '7d5vn9weUU2uWFTvy7e0xR',
      spotifyHeading: 'Mindset Merdeka, my podcast on Spotify',
      photo: host,
      followLabel: 'Follow on Spotify',
      watchLabel: 'Watch the full playlist',
      consultLabel: 'Consult with me',
    },
  },
  engage: {
    consult: { dialogTitle: 'Consult with me', dialogSubtitle: 'Tell me where you are. The more honest the answer, the more useful the first conversation.', header: 'CONSULTATION REQUEST', opening: 'saya ingin konsultasi. Berikut detailnya:' },
    speak: { dialogTitle: 'Invite me to speak', dialogSubtitle: 'Share the room, the date and what people should leave with.', header: 'SPEAKING INVITATION', opening: 'saya ingin mengundang Anda untuk berbicara. Berikut detailnya:' },
    collaborate: { dialogTitle: 'Collaborate with me', dialogSubtitle: 'Tell me the idea and why it deserves to exist.', header: 'COLLABORATION PROPOSAL', opening: 'saya ingin mengajak berkolaborasi. Berikut detailnya:' },
  },
  testimonials: [
    { quote: 'He captures our needs and able to understand our industry and challenges, not only that but also find practical and implementable solutions.', name: 'Johny Gunawan', role: 'CEO, Hartanah Group', relation: 'Client', order: 10 },
    { quote: 'I have worked with Sunil and been very satisfied with his depth of knowledge and client service attributes.', name: 'Shaanti Shamdasani', role: 'Policy Advisor and Board Member', relation: 'Client', order: 20 },
    { quote: 'Sunil is a great entrepreneur and a strong people person. He knows what he is doing.', name: 'Jeriel Charis', role: 'Director, FAME Consultant', relation: 'Client', order: 30 },
    { quote: 'His skill and knowledge in understanding the overall strategy was amazing.', name: 'Raymond Buana', role: 'Founder & CEO, Omeoo Creative', relation: 'Worked together', order: 40 },
    { quote: 'His professional dedication and attention to details are second to none.', name: 'Bob Bastian', role: 'Digital and Performance Marketing', relation: 'Worked together', order: 50 },
  ],
  books: [
    {
      title: 'Udah, Gini Aja!', lang: 'id', featured: true, order: 10,
      description: 'Lebih dari 100 mindset hacks simple yang bisa langsung dipraktekin.',
      cover: image('book-udah-gini-aja.webp', 1199, 1312, 'Book: Udah, Gini Aja!'),
      links: [
        { label: 'Visit the book', url: 'https://udahginiaja.com/' },
        { label: 'Buy on Shopee', url: 'https://shopee.co.id/Buku-Udah-Gini-Aja-%E2%80%93-Sunil-R.-Tolani-(Original)-Mindset-Hacks-Anti-Overthinking-Mental-Block-Self-Improvement-i.144506165.28542443694' },
      ],
    },
    {
      title: 'Udah, Tenang Aja!', lang: 'id', featured: false, order: 20,
      description: 'Panduan lembut memprogram ulang pikiran, emosi, rejeki, dan energi hidup kamu.',
      cover: image('book-udah-tenang-aja.jpg', 760, 1051, 'Udah, Tenang Aja! ebook cover by Sunil R. Tolani'),
      links: [{ label: 'Get the ebook', url: 'https://lynk.id/suniltolani/8xzv35dgvp0w' }],
    },
    {
      title: 'Semesta Bukan ATM!', lang: 'id', featured: false, order: 30,
      description: 'Kenapa Law of Attraction sering gagal dan bagaimana momentum sebenarnya bekerja.',
      cover: image('book-semesta-bukan-atm.jpg', 760, 1050, 'Semesta Bukan ATM! ebook cover by Sunil R. Tolani'),
      links: [{ label: 'Get the ebook', url: 'https://lynk.id/suniltolani/w38y9k1xozzz' }],
    },
    {
      title: 'Gue Ogah Ribet', lang: 'en', featured: false, order: 40,
      description: 'Where the writing began. Sunil’s first book, published by Aksoro.id in 2021. No longer on sale.',
      cover: image('book-gue-ogah-ribet.jpg', 450, 340, 'Book: Gue Ogah Ribet, front and back cover'),
      links: [],
    },
  ],
  ventures: [
    { kind: 'service', name: 'Satori Triveka', role: 'Founder', url: 'https://www.satoritriveka.com/', look: 'logo', order: 10,
      description: 'A business and consulting company. Coaching, consulting and AI enablement for leaders and teams, through four levers: Clarity, Authority, Attention and Leverage.',
      logo: image('logo-satori.png', 1774, 887, 'Satori Triveka logo') },
    { kind: 'service', name: 'Sukha Tumuwuh', role: 'Life Coach & Practitioner', url: 'https://www.sukhatumuwuh.com/', look: 'sukha', order: 20,
      description: 'A life and NLP counseling brand. Life coaching, hypnotherapy and NLP in a non-clinical space with clear boundaries.',
      logo: image('logo-sukha.png', 540, 124, 'Sukha Tumuwuh logo') },
    { kind: 'product', name: 'B.E.S.T.I.E Framework', role: 'Creator', url: 'https://bestieframework.com/', look: 'photo', order: 30,
      description: 'A clarity-first system that helps entrepreneurs and leaders see where they honestly stand, and grow in a healthy order.',
      logo: image('bestie-framework.jpg', 1060, 880, 'B.E.S.T.I.E Framework products') },
    { kind: 'product', name: 'KinerjaTim', role: 'Digital Innovator', url: 'https://www.kinerjatim.com/', look: 'kinerja', order: 40,
      description: 'A research-based assessment of work behaviour and motivation: 8 performance archetypes, 4 core drivers, 50 items.',
      logo: image('logo-kinerja.png', 658, 174, 'KinerjaTim logo') },
    { kind: 'product', name: 'Profil Semesta', role: 'Vedic Astrology', url: 'https://www.profilsemesta.com/', look: 'word', order: 50,
      description: 'A self-map drawn from Vedic astrology: real patterns, hidden strengths and blind spots, in a report made for reflection.',
      logo: null, wordmarkTagline: 'Baca diri. Pahami pola. Pilih arah.' },
  ],
  press: [
    { title: 'Media Indonesia', order: 10, url: 'https://mediaindonesia.com/humaniora/858234/sunil-r-tolani-gelar-ajang-meet--greet--book-signing-buku-udah-gini-aja' },
    { title: 'Bisnis Jakarta', order: 20, url: 'https://bisnisjakarta.co.id/ratusan-orang-datang-ke-kota-kasablanka-untuk-satu-pesan-ini-udah-gini-aja/' },
    { title: 'Radar Jakarta', order: 30, url: 'https://radarjakarta.id/di-tengah-kesibukan-acara-ini-mengajak-peserta-berhenti-dan-bertanya-tentang-hidup/' },
    { title: 'Detik60', order: 40, url: 'https://www.detik60.com/profil/37016663831/satu-buku-satu-ebook-dan-satu-ruang-yang-membuat-orang-berhenti-sekadar-sibuk' },
    { title: 'Kompasiana', order: 50, url: 'https://www.kompasiana.com/tetypolmasari5220/69818663c925c434e9745582/dari-diri-ke-karya-ke-dampak-refleksi-untuk-terlalu-sibuk-mengejar-hidup-sampai-lupa-menikmatinya' },
  ],
  essays: [
    { title: 'From Hello to Hired', category: 'Career & networking', date: '2026-10-21', order: 10, url: 'https://suniltolani.substack.com/p/from-hello-to-hired' },
    { title: 'Maybe You’re Not Stuck. Maybe You’re Looking in the Wrong Place.', category: 'Clarity', date: '2026-08-30', order: 20, url: 'https://suniltolani.substack.com/p/maybe-youre-not-stuck-maybe-youre' },
    { title: 'AI Won’t Replace You. But It Might Expose You.', category: 'AI & work', date: '2026-08-16', order: 30, url: 'https://suniltolani.substack.com/p/ai-wont-replace-you-but-it-might' },
  ],
  gallery: [],
}
