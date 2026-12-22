import { emphasis, esc, html, lines, link, plain, raw, type Raw } from '../html'
import { picture } from '../picture'
import { playlistUrl, showUrl } from '../urls'
import type { SiteContent } from '../types'
import { INTENTS } from './hero'
import { footerMenu } from './header'
import { consentBanner, legal } from './legal'

export function media({ mediaPage: page, links, press }: SiteContent): Raw {
  return html`<section class="media" id="media">
<div class="shell media-grid">
<figure data-reveal>${page.photo && picture(page.photo, { cutOut: true, lazy: true })}</figure>
<div data-reveal>
<h2>${emphasis(page.heading)}</h2>
<p class="media-lede">${emphasis(page.lede)}</p>
<p class="links">${links.media.map((l) => html`<a ${link(l.url)}>${l.label}</a>`)}</p>
<button type="button" class="btn btn-ghost" data-open="collaborate" data-type="BigThinkersID brand partnership">${page.buttonLabel}</button>
</div>
</div>
${press.length > 0 && html`<div class="shell press" data-reveal>
<h3>${page.pressHeading}</h3>
<ul>
${lines(press.map((item) => html`<li><a ${link(item.url)}>${item.title}</a></li>`))}
</ul>
</div>`}
</section>`
}

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const written = (date: string) => (Number.isNaN(Date.parse(date)) ? '' : day.format(new Date(date)))

export function writing({ writingPage: page, essays, links }: SiteContent): Raw {
  return html`<section class="writing shell" id="writing">
<div data-reveal>
<h2>${emphasis(page.heading)}</h2>
<ul class="beliefs">
${lines(page.beliefs.map((b) => html`<li>${b.text}</li>`))}
</ul>
</div>
<div>
${essays.length > 0 && html`<ul class="essays">
${lines(essays.map((e) => html`<li data-reveal><a ${link(e.url)}><h3>${e.title}</h3><span>${[e.category, written(e.date)].filter(Boolean).join(', ')}</span></a></li>`))}
</ul>`}
<p class="links" data-reveal>${links.writing.map((l) => html`<a ${link(l.url)}>${l.label}</a>`)}</p>
</div>
</section>`
}

export function work({ workPage: page }: SiteContent): Raw {
  return html`<section class="work" id="work">
<div class="shell">
<h2 data-reveal>${emphasis(page.heading)}</h2>
<ul>
${lines(page.panels.slice(0, 3).map((panel, i) => html`<li data-reveal>
<h3>${panel.title}</h3>
<p>${panel.text}</p>
<p class="topics">${panel.topics}</p>
<a href="#${INTENTS[i]}" class="btn btn-paper" data-open="${INTENTS[i]}">${panel.buttonLabel}</a>
</li>`))}
</ul>
</div>
</section>`
}

/** The bars of the sound wave on the video cover: height in percent, one every 0.13 s. */
const WAVE = [35, 60, 45, 85, 55, 100, 70, 40, 90, 65, 50, 95, 75, 45, 80, 55, 35, 65, 90, 50, 70, 40]
const wave = raw(WAVE.map((h, i) => `<i style="--h:${h}%;--d:-${(i * 0.13).toFixed(2)}s"></i>`).join(''))

export function know({ knowPage: page, links, home }: SiteContent): Raw {
  return html`<section class="know shell" id="get-to-know-me" aria-labelledby="know-h">
<header class="head" data-reveal>
<h2 id="know-h">${plain(page.heading)}</h2>
<p>${page.intro}</p>
</header>
<div class="player" data-reveal>
<button type="button" class="poster" data-playlist="${links.playlistId}" aria-label="Play ${home.name}’s interview playlist">
<span class="poster-photo">${page.photo && picture(page.photo, { cutOut: true, alt: '', lazy: true })}</span>
<span class="poster-copy">
<span class="poster-label">${page.posterLabel}</span>
<span class="poster-title">${emphasis(page.posterTitle)}</span>
<span class="wave" aria-hidden="true">${wave}</span>
</span>
<span class="play" aria-hidden="true"></span>
</button>
</div>
<div class="listen" data-reveal>
<h3>${page.spotifyHeading}</h3>
<iframe src="https://open.spotify.com/embed/show/${raw(esc(encodeURIComponent(links.spotifyShowId)))}?theme=0" title="${home.name}’s podcast on Spotify" height="232" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
</div>
<div class="know-foot" data-reveal>
<a class="btn btn-ghost" ${link(showUrl(links.spotifyShowId))}>${page.followLabel}</a>
<a class="btn btn-ghost" ${link(playlistUrl(links.playlistId))}>${page.watchLabel}</a>
<a class="btn btn-paper" href="#consult" data-open="consult">${page.consultLabel}</a>
</div>
</section>`
}

export function footer(content: SiteContent, at?: string): Raw {
  const { headings, links, home, modified } = content
  return html`<footer class="footer shell">
<p class="footer-line">${emphasis(headings.footerLine)}</p>
${footerMenu(content, at)}
<ul class="social">
${lines(links.socials.map((l) => html`<li><a ${link(l.url)}>${l.label}</a></li>`))}
</ul>
${legal(home.name, modified)}
</footer>
${consentBanner()}`
}
