import { emphasis, html, lines, link, plain, raw, esc, type Raw } from '../html'
import { picture } from '../picture'
import type { SiteContent } from '../types'

/** The three ways to work together, in the order the forms use. */
export const INTENTS = ['consult', 'speak', 'collaborate'] as const

export function hero({ home }: SiteContent): Raw {
  const words = raw(home.heroWord.split(/\s+/).map(esc).join('<br />'))
  const invite = `${home.badge.split('·')[0].trim()}. Invite ${home.name.split(' ')[0]} to speak`
  const headline = raw(home.headline.map((line) => `<span class="line"><span>${emphasis(line.text).__raw}</span></span>`).join(' '))
  return html`<section class="hero" id="top">
<div class="hero-photo">
<span class="hero-word" aria-hidden="true">${words}</span>
${home.portrait && picture(home.portrait, { cutOut: true, priority: true })}
</div>
<div class="hero-lead">
<p class="hero-name"><strong>${home.name}</strong><span>${home.tagline}</span></p>
<h1 class="hire">${headline}</h1>
<p class="hero-say">${home.intro}</p>
<p class="hero-proof">${home.proof}</p>
</div>
<a class="badge" href="#speak" data-open="speak" aria-label="${invite}">
<svg viewBox="0 0 200 200" aria-hidden="true">
<defs><path id="badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" /></defs>
<text><textPath href="#badge-circle" textLength="474" lengthAdjust="spacing">${home.badge}</textPath></text>
</svg>
<span aria-hidden="true">&#8599;</span>
</a>
<ul class="hero-actions" aria-label="How to work with ${home.name.split(' ')[0]}">
${lines(home.actions.slice(0, 3).map((action, i) => html`<li><a href="#${INTENTS[i]}" data-open="${INTENTS[i]}"><b>${action.label}</b><span>${action.detail}</span></a></li>`))}
</ul>
</section>`
}

export function roles({ home }: SiteContent): Raw {
  const { heading, intro, items } = home.roles
  return html`<section class="roles shell" aria-labelledby="roles-h">
<header class="roles-head" data-reveal>
<h2 id="roles-h" aria-label="${plain(heading)}">${raw(emphasis(heading).__raw.replace('<em>', '<em data-scramble>'))}</h2>
<p>${intro}</p>
</header>
<ul>
${lines(items.map((role) => html`<li data-reveal>
<h3>${role.title}</h3>
<p>${role.text}</p>
${role.url ? html`<a ${link(role.url)}>${role.linkLabel}</a>` : html`<a href="#consult" data-open="consult"${role.area ? html` data-area="${role.area}"` : ''}>${role.linkLabel}</a>`}
</li>`))}
</ul>
</section>`
}

export function mirror({ home }: SiteContent): Raw {
  const { heading, intro, items } = home.mirror
  return html`<section class="mirror shell" aria-labelledby="mirror-h">
<div class="mirror-head" data-reveal>
<h2 id="mirror-h">${heading}</h2>
<p>${intro}</p>
</div>
<ul>
${lines(items.map((item) => html`<li data-reveal><button type="button" data-open="consult" data-situation="${item.text.replace(/’/g, "'")}" data-area="${item.area}"><q>${item.text}</q><span>${item.label}</span></button></li>`))}
</ul>
</section>`
}

export const band = ({ home }: SiteContent): Raw => html`<div class="band" aria-hidden="true">
${lines(home.band.slice(0, 2).map((line, i) => html`<p data-drift="${i ? '1' : '-1'}">${line.text}</p>`))}
</div>`
