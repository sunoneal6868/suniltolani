import type { TemplateKind } from '../billing/services'

/**
 * Service agreement, adapted from the Satori Triveka agreement for Sunil as a person, with clauses for hypnotherapy.
 * Placeholders are filled from the package snapshot and the invoice, so the client signs the numbers they were sold.
 * Draft: have it reviewed by a lawyer before relying on it.
 */
export const AGREEMENT_COURT = 'Pengadilan Negeri Jakarta Selatan'

export type Clause = { title: string; body: string[] }

export type AgreementVars = {
  kind: TemplateKind
  providerName: string
  contactEmail: string
  clientName: string
  serviceLabel: string
  sessionCount: number
  sessionDurationMin: number
  bonusDurationMin: number
  programDurationDays: number
  fee: string
}

const contact = (email: string) => (email ? `melalui email ke ${email}` : 'melalui kontak yang tercantum pada invoice')

export const agreementClauses = (v: AgreementVars): Clause[] => {
  const hypno = v.kind === 'hypnotherapy'
  const provider = v.providerName || 'Sunil Tolani'
  const clauses: Clause[] = [
    {
      title: 'Para pihak',
      body: [`Perjanjian ini dibuat antara ${provider}, sebagai penyedia layanan ("Penyedia"), dan ${v.clientName || 'Klien'} ("Klien"). Penyedia memberikan layanan ini secara pribadi, dan pembayaran dilakukan atas nama Penyedia sesuai invoice.`],
    },
    {
      title: 'Ruang lingkup dan paket',
      body: [
        `Penyedia menyediakan layanan ${v.serviceLabel} dengan rincian:`,
        `- ${v.sessionCount} sesi, masing-masing berdurasi ${v.sessionDurationMin} menit.`,
        ...(v.bonusDurationMin > 0 ? [`- Setiap sesi mendapat tambahan waktu bonus hingga ${v.bonusDurationMin} menit di luar durasi sesi.`] : []),
        `- Masa program ${v.programDurationDays} hari sejak tanggal aktivasi.`,
      ],
    },
    {
      title: 'Format pelaksanaan',
      body: [
        '- Format: sesi dapat dilaksanakan secara online atau offline, disesuaikan dengan kesepakatan kedua pihak.',
        '- Bahasa: sesi dilaksanakan dalam Bahasa Indonesia, Bahasa Inggris, atau campuran keduanya, sesuai kebutuhan dan kenyamanan Klien.',
        '- Online: dilaksanakan melalui video call. Tautan dikirim sebelum sesi dimulai.',
        '- Offline: dilaksanakan di lokasi yang disepakati bersama. Biaya transportasi dan akomodasi, jika ada, ditanggung Klien kecuali disepakati lain.',
        '- Perubahan format dapat dilakukan atas kesepakatan kedua pihak, paling lambat 24 jam sebelum sesi.',
      ],
    },
    {
      title: 'Batasan layanan',
      body: hypno
        ? [
            'Hipnoterapi dalam layanan ini bersifat non-klinis. Layanan ini bukan psikoterapi, konseling klinis, konsultasi medis, atau pengganti perawatan oleh dokter, psikiater, maupun psikolog. Penyedia bukan dokter atau psikolog berlisensi, dan tidak memberikan diagnosis atau pengobatan.',
            'Apabila Klien sedang menjalani perawatan medis atau psikologis, Klien tidak menghentikan atau mengubah perawatan tersebut karena sesi ini, kecuali atas saran tenaga kesehatan yang menanganinya. Apabila diperlukan, Penyedia dapat membantu merujuk kepada profesional yang berlisensi.',
          ]
        : ['Layanan ini bukan psikoterapi, konseling klinis, konsultasi medis, konsultasi hukum, atau nasihat keuangan maupun investasi. Penyedia tidak memberikan diagnosis atau pengobatan. Apabila Klien memerlukan layanan tersebut, Penyedia dapat membantu merujuk kepada profesional yang berlisensi.'],
    },
    ...(hypno
      ? [
          {
            title: 'Keamanan sesi hipnoterapi',
            body: [
              '- Klien tetap sadar selama sesi, dapat mendengar, dan dapat menghentikan sesi kapan saja.',
              '- Klien memberikan jawaban yang jujur pada pertanyaan keamanan sebelum sesi, dan memberi tahu Penyedia apabila kondisinya berubah.',
              '- Apabila jawaban Klien menunjukkan hal yang perlu dibicarakan lebih dahulu, Penyedia akan menghubungi Klien sebelum sesi. Penyedia dapat menyesuaikan, menunda, atau tidak melanjutkan sesi apabila menurut pertimbangannya sesi tersebut tidak aman bagi Klien.',
              '- Klien tidak mengemudi atau mengoperasikan mesin apabila masih merasa mengantuk setelah sesi.',
            ],
          },
        ]
      : []),
    {
      title: 'Tanggung jawab Klien',
      body: ['Klien memberikan informasi yang jujur dan akurat sejauh diperlukan untuk proses ini. Klien bertanggung jawab penuh atas keputusan, tindakan, dan hasil yang diambil dalam kehidupan maupun bisnisnya. Klien juga bertanggung jawab untuk mengerjakan latihan atau tugas di antara sesi, apabila disepakati.'],
    },
    {
      title: 'Tidak ada jaminan hasil',
      body: ['Penyedia berkomitmen memberikan layanan terbaik, tetapi tidak menjamin hasil tertentu, termasuk peningkatan pendapatan, pencapaian target, atau perubahan perilaku tertentu. Hasil bergantung pada banyak faktor, termasuk keputusan dan usaha Klien.'],
    },
    {
      title: 'Jadwal, reschedule, dan pembatalan',
      body: [
        `- Sesi dijadwalkan bersama. Setiap sesi berdurasi ${v.sessionDurationMin} menit${v.bonusDurationMin > 0 ? `, ditambah waktu bonus hingga ${v.bonusDurationMin} menit` : ''}.`,
        '- Reschedule dapat dilakukan paling lambat 24 jam sebelum sesi, maksimal dua kali selama masa program.',
        '- Sesi yang dibatalkan kurang dari 24 jam sebelumnya, atau tidak dihadiri tanpa pemberitahuan, dihitung sebagai sesi yang telah dilaksanakan.',
        '- Penyedia dapat menjadwal ulang apabila terjadi keadaan di luar kendali, dan akan memberi tahu Klien secepat mungkin.',
        ...(v.bonusDurationMin > 0 ? ['- Waktu bonus tidak dapat diuangkan, dialihkan, atau digabungkan dengan sesi lain.'] : []),
        '- Sesi yang tidak digunakan hingga masa program berakhir dianggap hangus.',
      ],
    },
    {
      title: 'Biaya dan pembayaran',
      body: [`Biaya program adalah ${v.fee || 'sesuai invoice'}, dibayarkan melalui transfer bank sesuai invoice yang diterbitkan Penyedia. Program dianggap aktif setelah pembayaran dikonfirmasi.`],
    },
    {
      title: 'Kerahasiaan',
      body: ['Penyedia menjaga kerahasiaan informasi Klien dan hanya menggunakannya untuk keperluan layanan. Penyedia tidak membagikan informasi tersebut kepada pihak lain tanpa persetujuan Klien, kecuali diwajibkan oleh hukum. Kewajiban kerahasiaan ini tidak berlaku apabila Penyedia memiliki alasan kuat untuk meyakini adanya risiko serius bagi keselamatan Klien atau orang lain. Dalam kondisi tersebut, Penyedia akan mengambil langkah yang wajar dan sesuai dengan hukum yang berlaku.'],
    },
    {
      title: 'Data pribadi',
      body: [`Data pribadi Klien dikelola sesuai Undang-Undang Pelindungan Data Pribadi. Klien berhak meminta akses, koreksi, atau penghapusan data ${contact(v.contactEmail)}. Data jawaban pre-assessment akan dihapus atau dianonimkan dalam waktu 90 hari setelah program berakhir, kecuali diwajibkan untuk disimpan oleh hukum.`],
    },
    {
      title: 'Testimoni',
      body: ['Testimoni bersifat sukarela. Penggunaan testimoni oleh Penyedia hanya dilakukan atas persetujuan tertulis Klien yang diberikan melalui halaman testimoni, dan dapat ditarik kembali sewaktu-waktu sesuai ketentuan pada halaman tersebut.'],
    },
    {
      title: 'Pengakhiran',
      body: ['Klien dapat mengakhiri program kapan saja dengan pemberitahuan tertulis. Biaya untuk sesi yang telah dilaksanakan tidak dapat dikembalikan. Pengembalian dana sebagian, apabila ada, akan dibahas dan disepakati secara tertulis. Penyedia dapat mengakhiri program apabila Klien melanggar perjanjian ini, dengan pemberitahuan sebelumnya.'],
    },
    {
      title: 'Hak atas materi',
      body: ['Materi, kerangka kerja, rekaman audio, dan metode yang digunakan dalam sesi tetap menjadi hak Penyedia. Klien dapat menggunakannya untuk kebutuhan pribadi atau bisnisnya sendiri, tetapi tidak boleh menyebarluaskan atau menjualnya tanpa izin tertulis.'],
    },
    {
      title: 'Penyelesaian sengketa',
      body: [`Perjanjian ini tunduk pada hukum Republik Indonesia. Apabila terjadi perselisihan, para pihak akan berupaya menyelesaikannya secara musyawarah. Apabila tidak tercapai kesepakatan, perselisihan diselesaikan melalui ${AGREEMENT_COURT}.`],
    },
  ]
  return clauses.map((c, i) => ({ ...c, title: `Pasal ${i + 1}: ${c.title}` }))
}
