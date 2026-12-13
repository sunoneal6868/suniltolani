import { html, raw, type Raw } from '../html'
import { lang, localized } from '../lang'
import type { Form, SiteContent } from '../types'

/**
 * The form's own words. Field names stay in English: the script and the buttons that fill the form use
 * them. On the Indonesian page each field carries its Indonesian label for the WhatsApp message, and each
 * choice keeps its English value with an Indonesian label.
 */
const W = localized({
  en: {
    tabs: 'How would you like to work together?', consult: 'Consult', speak: 'Speaking', collaborate: 'Collaborate', close: 'Close',
    situation: 'What’s happening right now?', name: 'Your name', whatsapp: 'WhatsApp number', email: 'Email', optional: 'optional',
    company: 'Company and role', area: 'I need help with', choose: 'Choose one', preferred: 'Preferred format',
    phoneHint: 'Enter a phone number, 8 to 20 digits, for example 0812 3456 7890',
    submit: 'Continue to WhatsApp', note: 'This opens WhatsApp with your message as a draft. You can read and edit it there before you send it.',
    organisation: 'Organisation', event: 'Event name', date: 'Date', location: 'City or online', audience: 'Audience size', format: 'Format',
    brief: 'Topic and what the audience should leave with', brand: 'Brand or organisation', type: 'Type of collaboration',
    link: 'Website or social link', idea: 'Your idea', timeline: 'Timeline or budget',
    readyTitle: 'One last step.', readyBefore: 'Your message is ready. It reaches Sunil only after you press', readySend: 'send', readyAfter: 'in WhatsApp.',
    open: 'Open WhatsApp', copy: 'Copy message', edit: 'Edit answers', privacy: 'This page does not store your answers.',
  },
  id: {
    tabs: 'Bagaimana Anda ingin bekerja sama?', consult: 'Konsultasi', speak: 'Pembicara', collaborate: 'Kolaborasi', close: 'Tutup',
    situation: 'Apa yang sedang terjadi saat ini?', name: 'Nama Anda', whatsapp: 'Nomor WhatsApp', email: 'Email', optional: 'opsional',
    company: 'Perusahaan dan jabatan', area: 'Saya butuh bantuan untuk', choose: 'Pilih salah satu', preferred: 'Format yang diinginkan',
    phoneHint: 'Masukkan nomor telepon, 8 sampai 20 digit, misalnya 0812 3456 7890',
    submit: 'Lanjut ke WhatsApp', note: 'Ini akan membuka WhatsApp dengan pesan Anda sebagai draf. Anda bisa membaca dan mengubahnya di sana sebelum mengirim.',
    organisation: 'Organisasi', event: 'Nama acara', date: 'Tanggal', location: 'Kota atau online', audience: 'Jumlah peserta', format: 'Format',
    brief: 'Topik dan apa yang perlu dibawa pulang peserta', brand: 'Brand atau organisasi', type: 'Jenis kolaborasi',
    link: 'Website atau link media sosial', idea: 'Ide Anda', timeline: 'Timeline atau anggaran',
    readyTitle: 'Satu langkah lagi.', readyBefore: 'Pesan Anda sudah siap. Pesan baru sampai ke Sunil setelah Anda menekan', readySend: 'kirim', readyAfter: 'di WhatsApp.',
    open: 'Buka WhatsApp', copy: 'Salin pesan', edit: 'Ubah jawaban', privacy: 'Halaman ini tidak menyimpan jawaban Anda.',
  },
})

/** Indonesian labels for the choices. Their values stay in English. */
const CHOICES_ID: Record<string, string> = {
  Counseling: 'Konseling',
  Hypnotherapy: 'Hipnoterapi',
  'Business consulting': 'Konsultasi bisnis',
  'Leadership & mindset coaching': 'Coaching kepemimpinan & mindset',
  'Executive consulting': 'Konsultasi eksekutif',
  'Tech consulting & AI enablement': 'Konsultasi teknologi & AI enablement',
  'Not sure yet': 'Belum yakin',
  'In person': 'Tatap muka',
  Either: 'Keduanya bisa',
  'Podcast or media': 'Podcast atau media',
  'BigThinkersID brand partnership': 'Kemitraan brand BigThinkersID',
  'Content or media': 'Konten atau media',
  'Books or publishing': 'Buku atau penerbitan',
  'Business partnership': 'Kemitraan bisnis',
  'Something else': 'Lainnya',
}
const option = (value: string): Raw =>
  lang() === 'id' && CHOICES_ID[value] ? html`<option value="${value}">${CHOICES_ID[value]}</option>` : html`<option>${value}</option>`
const options = (values: string[]): Raw => raw(values.map((v) => option(v).__raw).join(''))
/** The label a field gets in the WhatsApp message, on the Indonesian page. */
const label = (text: string): Raw => (lang() === 'id' ? html` data-label="${text}"` : raw(''))
const optional = (): Raw => html`<small>${W.optional}</small>`

/** What the script reads: the dialog's title and the first lines of the WhatsApp message. */
const words = (form: Form) =>
  html`data-title="${form.dialogTitle}" data-subtitle="${form.dialogSubtitle}" data-header="${form.header}" data-opening="${form.opening}"`

/** Field labels stay in code: they are also the labels inside the WhatsApp message. */
export const engageDialog = ({ engage }: SiteContent): Raw => html`<dialog class="engage" id="engage" aria-labelledby="engage-title">
    <div class="engage-top">
      <div class="tabs" role="tablist" aria-label="${W.tabs}">
        <button type="button" role="tab" id="tab-consult" aria-controls="form-consult" data-tab="consult">${W.consult}</button>
        <button type="button" role="tab" id="tab-speak" aria-controls="form-speak" data-tab="speak">${W.speak}</button>
        <button type="button" role="tab" id="tab-collaborate" aria-controls="form-collaborate" data-tab="collaborate">${W.collaborate}</button>
      </div>
      <button type="button" class="close" id="closeEngage">${W.close}</button>
    </div>
    <h2 id="engage-title">${engage.consult.dialogTitle}</h2>
    <p class="engage-sub" id="engage-sub"></p>

    <form id="form-consult" role="tabpanel" aria-labelledby="tab-consult" ${words(engage.consult)}>
      <label class="full">${W.situation}<textarea name="Situation"${label(W.situation)} rows="4" maxlength="900" required></textarea></label>
      <label>${W.name}<input name="Name"${label(W.name)} autocomplete="name" required /></label>
      <label>${W.whatsapp}<input name="WhatsApp"${label(W.whatsapp)} type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ \\(\\)\\-]{8,20}" title="${W.phoneHint}" required /></label>
      <label>${W.email} ${optional()}<input name="Email"${label(W.email)} type="email" autocomplete="email" /></label>
      <label>${W.company} ${optional()}<input name="Company and role"${label(W.company)} autocomplete="organization" /></label>
      <label>${W.area}<select name="Area"${label(W.area)} required><option value="">${W.choose}</option>${options(['Life coaching', 'Counseling', 'Hypnotherapy', 'Business coaching', 'Business consulting', 'Advisory (Fractional CEO)', 'Leadership & mindset coaching', 'Executive consulting', 'Tech consulting & AI enablement', 'Personal & product branding', 'Not sure yet'])}</select></label>
      <label>${W.preferred}<select name="Format"${label(W.preferred)}>${options(['Online', 'In person', 'Either'])}</select></label>
      <button type="submit" class="btn btn-wine full">${W.submit}</button>
      <p class="engage-note full">${W.note}</p>
    </form>

    <form id="form-speak" role="tabpanel" aria-labelledby="tab-speak" ${words(engage.speak)} hidden>
      <label>${W.name}<input name="Name"${label(W.name)} autocomplete="name" required /></label>
      <label>${W.organisation}<input name="Organisation"${label(W.organisation)} autocomplete="organization" required /></label>
      <label>${W.whatsapp}<input name="WhatsApp"${label(W.whatsapp)} type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ \\(\\)\\-]{8,20}" title="${W.phoneHint}" required /></label>
      <label>${W.email}<input name="Email"${label(W.email)} type="email" autocomplete="email" required /></label>
      <label>${W.event}<input name="Event"${label(W.event)} required /></label>
      <label>${W.date} ${optional()}<input name="Date"${label(W.date)} type="date" /></label>
      <label>${W.location}<input name="Location"${label(W.location)} required /></label>
      <label>${W.audience} ${optional()}<input name="Audience size"${label(W.audience)} inputmode="numeric" /></label>
      <label class="full">${W.format}<select name="Format"${label(W.format)} required><option value="">${W.choose}</option>${options(['Keynote', 'Workshop', 'Corporate training', 'Panel', 'Podcast or media'])}</select></label>
      <label class="full">${W.brief}<textarea name="Brief"${label(W.brief)} rows="4" maxlength="900" required></textarea></label>
      <button type="submit" class="btn btn-wine full">${W.submit}</button>
      <p class="engage-note full">${W.note}</p>
    </form>

    <form id="form-collaborate" role="tabpanel" aria-labelledby="tab-collaborate" ${words(engage.collaborate)} hidden>
      <label>${W.name}<input name="Name"${label(W.name)} autocomplete="name" required /></label>
      <label>${W.brand} ${optional()}<input name="Organisation"${label(W.brand)} autocomplete="organization" /></label>
      <label>${W.whatsapp}<input name="WhatsApp"${label(W.whatsapp)} type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ \\(\\)\\-]{8,20}" title="${W.phoneHint}" required /></label>
      <label>${W.email}<input name="Email"${label(W.email)} type="email" autocomplete="email" required /></label>
      <label>${W.type}<select name="Type"${label(W.type)} required><option value="">${W.choose}</option>${options(['BigThinkersID brand partnership', 'Content or media', 'Books or publishing', 'Business partnership', 'Something else'])}</select></label>
      <label>${W.link} ${optional()}<input name="Link"${label(W.link)} inputmode="url" /></label>
      <label class="full">${W.idea}<textarea name="Idea"${label(W.idea)} rows="4" maxlength="900" required></textarea></label>
      <label class="full">${W.timeline} ${optional()}<input name="Timeline or budget"${label(W.timeline)} /></label>
      <button type="submit" class="btn btn-wine full">${W.submit}</button>
      <p class="engage-note full">${W.note}</p>
    </form>

    <div class="ready" id="ready" hidden tabindex="-1">
      <h3>${W.readyTitle}</h3>
      <p>${W.readyBefore} <strong>${W.readySend}</strong> ${W.readyAfter}</p>
      <pre id="preview"></pre>
      <div class="ready-actions">
        <a class="btn btn-wine" id="waLink" target="_blank" rel="noopener">${W.open}</a>
        <button type="button" class="btn btn-line" id="copyBtn">${W.copy}</button>
        <button type="button" class="btn btn-line" id="editBtn">${W.edit}</button>
      </div>
    </div>
    <p class="privacy">${W.privacy}</p>
  </dialog>`
