import { emphasis, html, lines, link, type Raw } from '../html'
import { picture } from '../picture'
import type { SiteContent } from '../types'
import { shown } from './visibility'

export function profile({ profile: p }: SiteContent): Raw {
  return html`<section class="profile" id="profile">
<div class="shell profile-grid">
<figure class="profile-photo" data-reveal>
${p.photo && picture(p.photo, { cutOut: true, lazy: true })}
</figure>
<div class="profile-text">
<h2 data-reveal>${emphasis(p.heading)}</h2>
<p class="lede" data-reveal>${p.lede}</p>
<div class="columns" data-reveal>
${lines(p.paragraphs.map((line) => html`<p>${emphasis(line.text)}</p>`))}
</div>
</div>
</div>
<div class="shell">
<blockquote data-reveal>${p.quote}</blockquote>
${p.values.length > 0 && html`<dl class="triad">
${lines(p.values.map((value) => html`<div data-reveal><dt>${value.title}</dt><dd>${value.text}</dd></div>`))}
</dl>`}
<div class="profile-foot" data-reveal>
<p class="signoff">${p.signoff}</p>
<p class="certs">${p.certifications}</p>
</div>
</div>
</section>`
}

export function fields({ fieldsPage: page }: SiteContent): Raw {
  return html`<section class="experience shell" id="experience">
<header class="head" data-reveal>
<h2>${emphasis(page.heading)}</h2>
<p>${page.intro}</p>
</header>
<ul class="fields">
${lines(page.items.map((item) => html`<li data-reveal><h3>${item.title}</h3><p>${item.text}</p></li>`))}
</ul>
</section>`
}

export function voices({ headings, testimonials, links }: SiteContent): Raw | null {
  if (!testimonials.length) return null
  return html`<section class="voices" id="voices">
<div class="shell">
<header class="head" data-reveal>
<h2>${emphasis(headings.voices.heading)}</h2>
<p>${headings.voices.intro}</p>
</header>
<ul>
${lines(testimonials.map((t) => html`<li data-reveal><figure><blockquote><p>&ldquo;${t.quote}&rdquo;</p></blockquote><figcaption><strong>${t.name}</strong><span>${t.role}</span><span>${t.relation}</span></figcaption></figure></li>`))}
</ul>
<p class="links" data-reveal><a ${link(links.voices.url)}>${links.voices.label}</a></p>
</div>
</section>`
}

export function inAction(content: SiteContent): Raw {
  const { heading, intro, buttonLabel } = content.headings.inAction
  const visible = shown(content).inAction
  // photos stay out of the page entirely until the owner switches the section on
  const photos = visible ? content.gallery.filter((item) => item.photo) : []
  const entries = photos.map((item) => {
    const detail = [item.type, item.place].filter(Boolean).join(' · ')
    return html`<li data-reveal><figure>${picture(item.photo!, { lazy: true })}<figcaption><h3>${item.title}</h3>${detail && html`<p>${detail}</p>`}</figcaption></figure></li>`
  })
  return html`<section class="inaction shell" id="in-action" data-in-action${visible ? '' : ' hidden'}>
<header class="head">
<h2>${emphasis(heading)}</h2>
<p>${intro}</p>
</header>
<ul class="gallery">${lines(entries)}</ul>
<p class="links"><a href="#speak" data-open="speak">${buttonLabel}</a></p>
</section>`
}
