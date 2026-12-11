import { HELP } from '../help'
import { emphasis, html, lines, type Raw } from '../html'
import { HELP_PATH } from '../urls'

/**
 * A short look at the How Can I Help page, for the home page: both areas, one line per service,
 * and a link to the full page. The words come from the How Can I Help page itself, so the two never drift.
 */
export const HELP_TEASER = {
  eyebrow: 'How Can I Help',
  heading: 'How can I *help you?*',
  opener: HELP.help.opener,
  button: 'More on how I can help',
} as const

export function helpTeaser(): Raw {
  const t = HELP_TEASER
  return html`<section class="hteaser" id="how-i-help" aria-labelledby="hteaser-h">
<div class="shell">
<header class="hteaser-head" data-reveal>
<p class="hteaser-eyebrow">${t.eyebrow}</p>
<h2 id="hteaser-h">${emphasis(t.heading)}</h2>
<p class="hteaser-opener"><em>${t.opener}</em></p>
</header>
<div class="hteaser-areas">
${lines(HELP.areas.map((a, i) => html`<div class="hteaser-area hteaser-${a.id}" data-reveal style="--i:${i}">
<p class="hteaser-num" aria-hidden="true">${a.number}</p>
<h3>${a.title}</h3>
<p class="hteaser-area-opener"><em>${a.opener}</em></p>
<ul>
${lines(a.services.map((s) => html`<li><a href="${HELP_PATH}#${s.id}"><b>${s.title}</b><span>${s.opener}</span></a></li>`))}
</ul>
</div>`))}
</div>
<p class="hteaser-more" data-reveal><a class="btn btn-wine" href="${HELP_PATH}">${t.button}</a></p>
</div>
</section>`
}
