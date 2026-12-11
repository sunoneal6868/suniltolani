import { html, type Raw } from '../html'
import type { SiteContent } from '../types'
import { HELP_PATH, JOURNEY_PATH } from '../urls'
import { shown } from './visibility'

/** The menu link to the How Can I Help page, added after the Studio's links unless the Studio has it already. */
export const HELP_LINK = { label: 'How Can I Help', href: HELP_PATH }
/** The menu link to the My Journey page, added the same way, before How Can I Help. */
export const JOURNEY_LINK = { label: 'My Journey', href: JOURNEY_PATH }
const PAGES = [JOURNEY_LINK, HELP_LINK]

/**
 * The top bar. On the home page the links jump to its sections. On another page (`at` is its path) they
 * lead back to those sections on the home page, and the call to action opens the form on the spot.
 */
export function header({ home, navigation, ...content }: SiteContent, at?: string): Raw {
  const visible = shown(content)
  const back = at ? '/' : ''
  const items = [...navigation.items, ...PAGES.filter((page) => !navigation.items.some((item) => item.href === page.href))]
  const entries = items.map((item) => {
    if (item.href === '#in-action') return html`<a href="${back}#in-action" data-in-action${visible.inAction ? '' : ' hidden'}>${item.label}</a>`
    // a link to a section with nothing in it would lead nowhere
    if ((item.href === '#books' && !visible.books) || (item.href === '#ventures' && !visible.ventures)) return null
    if (PAGES.some((page) => page.href === item.href)) return html`<a href="${item.href}"${at === item.href ? html` aria-current="page"` : ''}>${item.label}</a>`
    return html`<a href="${item.href.startsWith('#') ? back + item.href : '#'}">${item.label}</a>`
  })
  const cta = at
    ? html`<a href="#consult" class="nav-cta" data-open="consult">${navigation.ctaLabel}</a>`
    : html`<a href="#work" class="nav-cta">${navigation.ctaLabel}</a>`
  return html`<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<div class="peek" aria-hidden="true"><img alt="" /></div>
<header class="nav" id="nav">
<a href="${at ? '/' : '#top'}" class="brand">${home.name}</a>
<button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu">Menu</button>
<nav id="menu" aria-label="Main">
${entries.filter(Boolean).map((a) => html`${a}
`)}${cta}
</nav>
</header>`
}
