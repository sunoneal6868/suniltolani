import { html, type Raw } from '../html'
import { LANGS, lang, local, localized } from '../lang'
import type { SiteContent } from '../types'
import { GALLERY_PATH, HELP_PATH, JOURNEY_PATH } from '../urls'
import { shown } from './visibility'

const WORDS = localized({
  en: {
    gallery: 'Gallery', skip: 'Skip to content', menu: 'Menu', main: 'Main', language: 'Language',
    about: 'About', howIHelp: 'How I Help', ideas: 'Ideas', journeyShort: 'Journey', more: 'More on this site',
  },
  id: {
    gallery: 'Galeri', skip: 'Langsung ke isi', menu: 'Menu', main: 'Utama', language: 'Bahasa',
    about: 'Tentang', howIHelp: 'Cara Saya Membantu', ideas: 'Gagasan', journeyShort: 'Perjalanan', more: 'Lainnya di situs ini',
  },
})

/**
 * EN | ID: the same page in the other language. The script remembers the choice for the next visit.
 * `at` is the page's English path; the home page has none.
 */
export function languageSwitch(at = '/'): Raw {
  return html`<div class="lang-switch" role="group" aria-label="${WORDS.language}">${LANGS.map(
    (l, i) =>
      html`${i ? html`<span aria-hidden="true">|</span>` : ''}<a href="${local(at, l)}" hreflang="${l}" lang="${l}" data-lang="${l}"${l === lang() ? html` aria-current="true"` : ''}>${l.toUpperCase()}</a>`,
  )}</div>`
}

/** The four main links. The top bar and the footer share them, so a page has one name everywhere. */
function mainLinks(content: SiteContent, at?: string): Raw[] {
  const back = at ? local('/') : ''
  return [
    html`<a href="${back}#profile">${WORDS.about}</a>`,
    pageLink(HELP_PATH, WORDS.howIHelp, at),
    html`<a href="${back}#${shown(content).books ? 'books' : 'shelf'}">${WORDS.ideas}</a>`,
    pageLink(JOURNEY_PATH, WORDS.journeyShort, at),
  ]
}
const MAIN = ['#profile', '#books', HELP_PATH, JOURNEY_PATH]

const pageLink = (href: string, label: string, at?: string): Raw =>
  html`<a href="${local(href)}"${at === href ? html` aria-current="page"` : ''}>${label}</a>`

/**
 * The footer's links: the four main ones, then the rest of the Studio's menu and the Gallery.
 * On another page (`at` is its path) the section links lead back to the home page.
 */
export function menuLinks(content: SiteContent, at?: string): Raw[] {
  const visible = shown(content)
  const back = at ? local('/') : ''
  const rest = content.navigation.items
    .filter((item) => !MAIN.includes(item.href) && item.href !== GALLERY_PATH)
    .map((item) => {
      if (item.href === '#in-action') return html`<a href="${back}#in-action" data-in-action${visible.inAction ? '' : ' hidden'}>${item.label}</a>`
      // the ventures live on My Journey, and a link to an empty list would lead nowhere
      if (item.href === '#ventures') return visible.ventures ? html`<a href="${at === JOURNEY_PATH ? '' : local(JOURNEY_PATH)}#ventures">${item.label}</a>` : null
      return html`<a href="${item.href.startsWith('#') ? back + item.href : '#'}">${item.label}</a>`
    })
    .filter((a): a is Raw => Boolean(a))
  return [...mainLinks(content, at), ...rest, pageLink(GALLERY_PATH, WORDS.gallery, at)]
}

/**
 * The top bar: four calm links and one way to talk. On the home page the section links jump down the page.
 * On another page (`at` is its path) they lead back to those sections, and the call to action opens the form on the spot.
 */
export function header(content: SiteContent, at?: string): Raw {
  const { home, navigation } = content
  const cta = at
    ? html`<a href="#consult" class="nav-cta" data-open="consult">${navigation.ctaLabel}</a>`
    : html`<a href="#work" class="nav-cta">${navigation.ctaLabel}</a>`
  return html`<a class="skip" href="#main">${WORDS.skip}</a>
<div class="progress" aria-hidden="true"></div>
<div class="peek" aria-hidden="true"><img alt="" /></div>
<header class="nav" id="nav">
<a href="${at ? local('/') : '#top'}" class="brand">${home.name}</a>
<button type="button" class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu" aria-label="${WORDS.menu}"><span class="burger" aria-hidden="true"><span></span><span></span><span></span></span></button>
<nav id="menu" aria-label="${WORDS.main}">
${mainLinks(content, at).map((a) => html`${a}
`)}${cta}
</nav>
${languageSwitch(at)}
</header>`
}

/** The footer's list of every page and section, under the line and above the socials. */
export const footerMenu = (content: SiteContent, at?: string): Raw =>
  html`<nav class="footer-menu" aria-label="${WORDS.more}">
${menuLinks(content, at).map((a) => html`${a}
`)}</nav>`
