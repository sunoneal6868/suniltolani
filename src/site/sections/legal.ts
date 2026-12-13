import { html, type Raw } from '../html'
import { local, localized } from '../lang'
import { PRIVACY_PATH } from '../urls'

/**
 * The bottom of every page: copyright, the privacy policy and the cookie choice.
 *
 * The site sets no cookies of its own and loads no tracking or ads. The banner still asks once, so that any
 * optional service added later (visitor statistics, a video player) runs only for visitors who accepted it:
 * script.js stores the choice and puts it on <html data-consent>, and announces it as a "consentchange" event.
 */
const WORDS = localized({
  en: {
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    settings: 'Cookie settings',
    label: 'Cookie choice',
    text: 'This site uses no tracking and no ads. It keeps only what it needs to work, such as your language choice. Optional services, if any are added later, run only if you accept.',
    accept: 'Accept',
    essential: 'Essentials only',
  },
  id: {
    rights: 'Hak cipta dilindungi.',
    privacy: 'Kebijakan Privasi',
    settings: 'Pengaturan cookie',
    label: 'Pilihan cookie',
    text: 'Situs ini tidak memakai pelacak maupun iklan. Situs hanya menyimpan yang dibutuhkan agar berjalan, misalnya pilihan bahasa Anda. Layanan tambahan, jika nanti ada, hanya berjalan kalau Anda setuju.',
    accept: 'Terima',
    essential: 'Hanya yang penting',
  },
})


/** The year is the year of the latest publish; script.js turns it into this year in the browser. */
export function legal(name: string, modified: string): Raw {
  return html`<div class="legal">
<p class="copy">&copy; <span id="year">${modified.slice(0, 4)}</span> ${name}. ${WORDS.rights}</p>
<p class="legal-links"><a href="${local(PRIVACY_PATH)}">${WORDS.privacy}</a><button type="button" data-consent-open>${WORDS.settings}</button></p>
</div>`
}

/** Shown by script.js until the visitor chooses; fixed to the bottom of the screen, so nothing on the page moves. */
export function consentBanner(): Raw {
  return html`<div class="consent" id="consent" role="region" aria-label="${WORDS.label}" hidden>
<p>${WORDS.text} <a href="${local(PRIVACY_PATH)}">${WORDS.privacy}</a></p>
<div class="consent-actions">
<button type="button" class="consent-btn" data-consent="essential">${WORDS.essential}</button>
<button type="button" class="consent-btn consent-accept" data-consent="all">${WORDS.accept}</button>
</div>
</div>`
}
