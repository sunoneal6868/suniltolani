import { html, type Raw } from '../html'
import { tr } from '../id/studio'
import { LANGS, lang, local, localized } from '../lang'
import type { SiteContent } from '../types'
import { GALLERY_PATH, HELP_PATH, JOURNEY_PATH } from '../urls'
import { shown } from './visibility'

const WORDS = localized({
  en: {
    help: 'How Can I Help', journey: 'My Journey', gallery: 'Gallery', skip: 'Skip to content', menu: 'Menu', main: 'Main', language: 'Language',
    about: 'About', howIHelp: 'How I Help', ideas: 'Ideas', journeyShort: 'Journey', more: 'More on this site',
  },
  id: {
    help: 'Cara Saya Membantu', journey: 'Perjalanan Saya', gallery: 'Galeri', skip: 'Langsung ke isi', menu: 'Menu', main: 'Utama', language: 'Bahasa',
    about: 'Tentang', howIHelp: 'Cara Saya Membantu', ideas: 'Gagasan', journeyShort: 'Perjalanan', more: 'Lainnya di situs ini',
  },
})

/** The menu link to the How Can I Help page, added after the Studio's links unless the Studio has it already. */
export const HELP_LINK = { label: 'How Can I Help', href: HELP_PATH }
/** The menu link to the My Journey page, added the same way, before How Can I Help. */
export const JOURNEY_LINK = { label: 'My Journey', href: JOURNEY_PATH }
/** The menu link to the Gallery page, added the same way, after My Journey. */
export const GALLERY_LINK = { label: 'Gallery', href: GALLERY_PATH }
const PAGES = [JOURNEY_LINK, GALLERY_LINK, HELP_LINK]
const pageLabel = (href: string, label: string) =>
  lang() === 'en' ? label : href === HELP_PATH ? WORDS.help : href === JOURNEY_PATH ? WORDS.journey : href === GALLERY_PATH ? WORDS.gallery : tr(label)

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

/**
 * Every link of the Studio's menu, plus My Journey, Gallery and How Can I Help. The footer carries them all,
 * so the top bar can stay short. On another page (`at` is its path) the section links lead back to the home page.
 */
export function menuLinks({ navigation, ...content }: SiteContent, at?: string): Raw[] {
  const visible = shown(content)
  const back = at ? local('/') : ''
  const items = [...navigation.items, ...PAGES.filter((page) => !navigation.items.some((item) => item.href === page.href))]
  return items
    .map((item) => {
      if (item.href === '#in-action') return html`<a href="${back}#in-action" data-in-action${visible.inAction ? '' : ' hidden'}>${item.label}</a>`
      // a link to a section with nothing in it would lead nowhere
      if ((item.href === '#books' && !visible.books) || (item.href === '#ventures' && !visible.ventures)) return null
      // the ventures live on My Journey
      if (item.href === '#ventures') return html`<a href="${at === JOURNEY_PATH ? '' : local(JOURNEY_PATH)}#ventures">${item.label}</a>`
      if (PAGES.some((page) => page.href === item.href))
        return html`<a href="${local(item.href)}"${at === item.href ? html` aria-current="page"` : ''}>${pageLabel(item.href, item.label)}</a>`
      return html`<a href="${item.href.startsWith('#') ? back + item.href : '#'}">${item.label}</a>`
    })
    .filter((a): a is Raw => Boolean(a))
}

/**
 * The top bar: four calm links and one way to talk. On the home page the section links jump down the page.
 * On another page (`at` is its path) they lead back to those sections, and the call to action opens the form on the spot.
 */
export function header(content: SiteContent, at?: string): Raw {
  const { home, navigation } = content
  const visible = shown(content)
  const back = at ? local('/') : ''
  const page = (href: string, label: string) => html`<a href="${local(href)}"${at === href ? html` aria-current="page"` : ''}>${label}</a>`
  const entries = [
    html`<a href="${back}#profile">${WORDS.about}</a>`,
    page(HELP_PATH, WORDS.howIHelp),
    html`<a href="${back}#${visible.books ? 'books' : 'shelf'}">${WORDS.ideas}</a>`,
    page(JOURNEY_PATH, WORDS.journeyShort),
  ]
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
${entries.map((a) => html`${a}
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
