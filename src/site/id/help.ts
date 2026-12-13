import type { HelpCopy } from '../help'

/**
 * The How Can I Help page in Indonesian. Service names stay as Sunil uses them (Life Coaching, Business
 * Coaching, Fractional CEO). The form values (`form.area`, `form.format`) stay in English: they pick the
 * matching choice in the form, which shows its own Indonesian label.
 */
export const HELP_ID: HelpCopy = {
  title: 'Cara Saya Membantu | Sunil Tolani',
  description:
    'Life coaching, konseling, dan hipnoterapi untuk individu. Business coaching, konsultasi bisnis, advisory (Fractional CEO), dan corporate training untuk perusahaan. Undangan sebagai pembicara atau tamu podcast. Dan siapa saja yang bisa Anda perkenalkan kepada Sunil Tolani.',
  heroTitle: ['Apa yang bisa', '*saya bantu?*'],
  heroLine: 'Ada keputusan yang sifatnya pribadi. Ada juga yang memengaruhi satu tim. Mulailah dari apa yang sedang Anda hadapi, dan saya bantu menemukan bentuk dukungan yang tepat.',
  paths: [
    {
      href: '#individual',
      kicker: 'Untuk diri Anda',
      title: 'Saya butuh kejernihan untuk diri sendiri',
      text: 'Life Coaching, Konseling, dan Hipnoterapi, empat mata.',
      go: 'Lihat Area Individu',
    },
    {
      href: '#business',
      kicker: 'Untuk bisnis Anda',
      title: 'Saya butuh teman berpikir untuk bisnis saya',
      text: 'Business Coaching, Konsultasi Bisnis, Advisory, dan Corporate Training.',
      go: 'Lihat Area Bisnis',
    },
  ],
  stage: { lead: 'Ingin mengundang saya ke panggung atau podcast Anda?', go: 'Pembicara dan tamu podcast', href: '#collaboration' },
  referLink: { lead: 'Kenal seseorang yang bisa saya bantu?', go: 'Cara Anda bisa membantu saya', href: '#refer' },
  refer: {
    heading: 'Bagaimana Anda bisa *membantu saya?*',
    opener: 'Sebagian besar kerja terbaik saya berawal dari satu perkenalan yang hangat.',
    text: 'Saat diperkenalkan oleh orang yang sudah mereka percaya, orang bisa melewati berminggu-minggu mencari dan ragu, dan saya bisa bertemu orang-orang yang paling bisa saya bantu. Kalau ada seseorang yang terlintas saat Anda membaca halaman ini, memperkenalkannya kepada saya mungkin hal paling berguna yang Anda lakukan untuknya minggu ini.',
    listTitle: 'Siapa yang bisa Anda perkenalkan kepada saya?',
    listText: 'Inilah orang-orang yang paling bisa saya bantu.',
    groups: [
      {
        title: 'Orang yang siap berubah',
        items: [
          ['Seseorang yang terjebak dalam lingkaran yang sama.', 'Mereka tahu apa yang mereka mau, tapi terus tidak melakukannya.'],
          ['Seseorang yang memikul lebih banyak dari yang terlihat.', 'Stres, keraguan diri, atau pola lama yang terus muncul di tempat kerja dan di rumah.'],
          ['Seseorang yang sedang di persimpangan.', 'Peran baru, pindah karier, kehilangan, atau keputusan besar yang terus ditunda.'],
        ],
      },
      {
        title: 'Bisnis yang sudah melampaui cara kerjanya',
        items: [
          ['Founder atau pemilik yang bisnisnya tumbuh lebih cepat dari sistemnya.', 'Penjualan naik, tapi tim, proses, dan datanya belum menyusul.'],
          ['CEO yang butuh teman berpikir.', 'Seseorang yang membaca angka sekaligus orangnya, dan berani menyampaikan apa adanya.'],
          ['Perusahaan yang ingin memakai AI atau digital marketing dengan benar.', 'Mereka tahu ini penting, tapi belum tahu mulai dari mana dan apa yang bisa dipercaya.'],
        ],
      },
    ],
    phrasesTitle: 'Kalimat yang ingin saya dengar',
    phrasesText: 'Kalau Anda mendengar seseorang mengucapkan salah satu kalimat ini, tanyakan apakah mereka mau bertemu saya.',
    phrases: [
      'Tim saya keluar masuk terus…',
      'Omzet stagnan, dan saya tidak tahu kenapa…',
      'Penjualan terus turun, padahal kami kerja makin keras…',
      'Pasar lagi lesu, jadi kami tunggu saja dulu…',
      'Di atas kertas semuanya baik, tapi saya merasa tertahan…',
      'Saya terus menunda keputusan yang saya tahu harus diambil…',
    ],
    howTitle: 'Cara memperkenalkan seseorang',
    howText: 'Tanyakan dulu apakah mereka mau bertemu saya. Kalau mereka setuju, kirim namanya lewat WhatsApp, atau cukup bagikan halaman ini kepada mereka. Anda tidak perlu menceritakan apa yang sedang mereka hadapi. Mereka bisa menyampaikannya sendiri saat kita bicara, tanpa tekanan dan tanpa hard sell.',
    button: 'Perkenalkan seseorang',
    message: 'Halo Sunil, saya kenal seseorang yang ingin bertemu Anda, dan mereka sudah setuju untuk diperkenalkan.\n\nNamanya:\nSaya kenal mereka dari:',
  },
  help: {
    heading: 'Apa yang bisa *saya bantu?*',
    opener: 'Saya melihat setiap tantangan lewat dua lensa: manusianya dan sistemnya.',
    text: 'Ada tantangan yang ada di dalam diri Anda. Ada yang ada di dalam bisnis Anda. Kebanyakan ada di keduanya. Pilih area yang paling sesuai dengan posisi Anda sekarang.',
    lenses: ['Manusianya', 'Sistemnya', 'Di sinilah kebanyakan tantangan berada'],
    lensMid: ['Kebanyakan', 'tantangan di sini'],
  },
  areas: [
    {
      id: 'individual',
      number: '01',
      title: 'Area Individu',
      opener: 'Untuk Anda, sebagai pribadi.',
      guide: 'Bingung mana yang cocok? **Coaching** pas untuk Anda yang ingin bergerak menuju sebuah tujuan. **Konseling** pas saat Anda butuh ruang untuk mengurai apa yang sedang Anda pikul. **Hipnoterapi** pas saat sebuah pola terus kembali, padahal Anda sudah memahaminya. Ketiganya bersifat non-klinis.',
      services: [
        {
          id: 'life-coaching',
          title: 'Life Coaching',
          opener: 'Untuk saat Anda tahu ada yang harus berubah, dan kata “nanti” sudah terlalu lama.',
          text: 'Kita perjelas apa yang sebenarnya Anda inginkan, temukan apa yang terus menarik Anda mundur, lalu ubah menjadi langkah yang bisa Anda jalani.',
          points: ['**Sesi 1-on-1** dengan tujuan yang jelas sejak pertemuan pertama', '**Akuntabilitas yang jujur** di antara sesi', '**Alat yang tetap Anda pakai** lama setelah kita selesai'],
          outcome: 'Anda pulang dengan **arah yang jelas** dan **kebiasaan yang bertahan**, bukan sekadar obrolan yang menyenangkan.',
          form: { open: 'consult', area: 'Life coaching' },
        },
        {
          id: 'counseling',
          title: 'Konseling',
          opener: 'Untuk saat Anda butuh ruang aman untuk berpikir keras dan didengar tanpa dihakimi.',
          text: 'Percakapan yang suportif dan rahasia untuk membantu Anda mengurai stres, hubungan, dan masa transisi hidup, lalu memutuskan langkah berikutnya dengan pikiran yang lebih tenang.',
          points: ['**Ruang untuk didengar** tanpa dihakimi atau diburu-buru', '**Perspektif praktis** yang berakar pada coaching dan NLP', '**Langkah berikutnya yang jelas** di akhir setiap sesi'],
          note: 'Konseling ini bersifat **non-klinis**. Ini bukan pengganti psikolog atau psikiater. Kalau yang Anda hadapi membutuhkan penanganan klinis, saya akan membantu Anda menemukan tenaga profesional yang tepat.',
          form: { open: 'consult', area: 'Counseling' },
        },
        {
          id: 'hypnotherapy',
          title: 'Sesi Hipnoterapi',
          opener: 'Untuk pola yang belum bisa diubah dengan logika saja.',
          text: 'Sebagai Certified Hypnotherapist (CHt), saya memandu Anda masuk ke kondisi yang tenang dan fokus, tempat kita bekerja pada apa yang ada di bawah permukaan: keyakinan yang membatasi, kebiasaan yang tidak membantu, dan reaksi emosional yang siap Anda lepaskan.',
          points: ['**Anda tetap sadar dan memegang kendali** sepanjang sesi', '**Fokus pada satu pola** yang ingin Anda ubah', '**Dipadukan dengan teknik NLP** agar perubahannya terbawa ke keseharian'],
          outcome: 'Kita bekerja menuju **respons yang lebih tenang** terhadap pemicu lama, dengan kecepatan yang terasa aman bagi Anda.',
          form: { open: 'consult', area: 'Hypnotherapy' },
        },
      ],
    },
    {
      id: 'business',
      number: '02',
      title: 'Area Bisnis',
      opener: 'Untuk perusahaan Anda, dan orang-orang yang memimpinnya.',
      guide: 'Ini adalah cara bekerja **langsung dengan saya**, sebagai coach, konsultan, atau advisor Anda. Saat seluruh organisasi Anda membutuhkan program terstruktur dengan tim di belakangnya, kami menjalankannya sebagai engagement bersama **Satori Triveka**, perusahaan yang saya dirikan.',
      services: [
        {
          id: 'business-coaching',
          title: 'Business Coaching',
          opener: 'Untuk founder, CEO, dan pemimpin yang ingin mengubah cara mereka memutuskan, memimpin, dan bekerja.',
          text: 'Coaching 1-on-1 yang dibangun dari keputusan nyata Anda, tim nyata Anda, dan angka nyata Anda.',
          points: ['**8 sampai 16 sesi**, bisa diperpanjang', '**Tujuan terukur** yang disepakati sejak awal', '**Akuntabilitas** yang membuat Anda terus bergerak di antara sesi'],
          outcome: 'Anda pulang dengan **kepemimpinan yang lebih jernih** dan **keputusan yang lebih cepat**, tanpa banyak menebak-nebak.',
          form: { open: 'consult', area: 'Business coaching' },
        },
        {
          id: 'business-consulting',
          title: 'Konsultasi Bisnis',
          opener: 'Untuk tim yang butuh jawaban jelas di satu area tertentu.',
          text: 'Anda yang memilih areanya. Saya membawa pengalaman 20+ tahun di arsitektur sistem dan software, ditambah pembacaan yang cermat tentang cara orang-orang Anda benar-benar bekerja.',
          points: [],
          areas: ['Arsitektur software dan sistem', 'ERP', 'Delivery software dan QA', 'Data dan dashboard KPI', 'Kinerja tim', 'AI enablement', 'Digital marketing', 'Content distribution'],
          outcome: 'Anda pulang dengan **keputusan yang tepat arah sejak awal** dan **dokumen yang langsung bisa dipakai tim Anda**.',
          form: { open: 'consult', area: 'Business consulting' },
        },
        {
          id: 'advisory',
          title: 'Advisory (Fractional CEO)',
          opener: 'Untuk founder yang ingin advisor setingkat C-level di sisinya, tanpa merekrut penuh waktu.',
          text: 'Saya mendampingi CEO sebagai advisor, seperti peran seorang Fractional CEO. Saya melihat dari ketinggian ke seluruh departemen, lalu menyelam ke dalam data dan perilaku manusia di baliknya.',
          points: ['**Sekitar 4 jam per minggu**, ditambah komunikasi online', '**Pandangan ke seluruh departemen**, bukan cuma satu', '**Keputusan yang didukung data** dan pemahaman yang jelas tentang orang-orang Anda'],
          note: '**Yang perlu diketahui:** ini peran advisory. Saya tidak menjalankan perusahaan atau mengambil alih keputusan operasional harian. Saya memberikan sekitar 4 jam per minggu, ditambah komunikasi online, untuk melihat seluruh departemen, membaca data dan orang-orangnya, dan menantang cara berpikir Anda untuk keputusan yang penting. Anda dan tim tetap memegang keputusan akhir dan eksekusinya.',
          outcome: 'Anda mendapat **teman sparring di puncak perusahaan** dan **bisnis yang berjalan lebih jernih**.',
          form: { open: 'consult', area: 'Advisory (Fractional CEO)' },
        },
        {
          id: 'corporate-training',
          title: 'Corporate Training',
          opener: 'Untuk tim yang perlu berpikir dan bekerja lebih baik, bersama-sama.',
          text: 'Workshop in-house yang interaktif, dibangun dari kasus nyata perusahaan Anda, bukan slide generik.',
          points: ['**Lima topik:** Productivity Hack, Growth Mindset, Problem Solving, Creativity Mindset, dan Leadership', '**Interaktif**, dibangun dari kasus Anda sendiri', '**Tatap muka atau online**, untuk seluruh tim'],
          outcome: 'Tim Anda pulang dengan **bahasa yang sama** dan **kebiasaan yang benar-benar dipakai** di hari kerja berikutnya.',
          form: { open: 'speak', format: 'Corporate training' },
        },
      ],
    },
  ],
  close: {
    heading: 'Belum yakin *mana yang cocok?*',
    opener: 'Ceritakan di mana Anda tertahan. Kita temukan titik mulai yang tepat bersama.',
    button: 'Mari Bicara',
    whatsapp: 'Ceritakan tantangan Anda lewat WhatsApp',
    message: 'Halo Sunil, saya menemukan Anda lewat halaman Cara Saya Membantu. Ini yang sedang membuat saya tertahan:',
  },
  ui: {
    eyebrow: 'Sunil Tolani',
    pathsLabel: 'Mulai dari mana',
    areasLabel: 'Area yang bisa saya bantu',
    startWith: 'Mulai dengan',
    breadcrumb: 'Cara Saya Membantu',
    servicesBy: 'Layanan dari',
  },
}
