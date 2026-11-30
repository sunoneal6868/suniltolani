import { html, type Raw } from '../html'
import type { SiteContent } from '../types'
import { shown } from './visibility'

export function header({ home, navigation, ...content }: SiteContent): Raw {
  const visible = shown(content)
  const entries = navigation.items.map((item) => {
    if (item.href === '#in-action') return html`<a href="#in-action" data-in-action${visible.inAction ? '' : ' hidden'}>${item.label}</a>`
    // a link to a section with nothing in it would lead nowhere
    if ((item.href === '#books' && !visible.books) || (item.href === '#ventures' && !visible.ventures)) return null
    return html`<a href="${item.href.startsWith('#') ? item.href : '#'}">${item.label}</a>`
  })
  return html`<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<div class="peek" aria-hidden="true"><img alt="" /></div>
<header class="nav" id="nav">
<a href="#top" class="brand">${home.name}</a>
<button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu">Menu</button>
<nav id="menu" aria-label="Main">
${entries.filter(Boolean).map((a) => html`${a}
`)}<a href="#work" class="nav-cta">${navigation.ctaLabel}</a>
</nav>
</header>`
}
