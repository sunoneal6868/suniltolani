import { emphasis, html, lines, link, raw, type Raw } from '../html'
import { picture } from '../picture'
import type { Book, SiteContent, Venture } from '../types'

const language = (book: Book) => book.lang === 'id' && raw(' lang="id"')

function feature(book: Book): Raw {
  const first = book.links[0]
  const cover = book.cover && picture(book.cover, { cutOut: true, lazy: true })
  return html`<article class="feature">
${cover && html`<figure data-reveal>${first ? html`<a ${link(first.url)} tabindex="-1">${cover}</a>` : cover}</figure>`}
<div data-reveal>
<h3>${book.title}</h3>
<p${language(book)}>${book.description}</p>
${book.links.length > 0 && html`<p class="links">${book.links.map((l) => html`<a ${link(l.url)}>${l.label}</a>`)}</p>`}
</div>
</article>`
}

function shelved(book: Book): Raw {
  const first = book.links[0]
  const cover = book.cover && html`<span class="cover">${picture(book.cover, { cutOut: !first, lazy: true })}</span>`
  if (!first)
    return html`<li data-reveal class="first">
${cover}
<h3>${book.title}</h3>
<p${language(book)}>${book.description}</p>
</li>`
  return html`<li data-reveal>
<a ${link(first.url)}>
${cover}
<h3>${book.title}</h3>
<p${language(book)}>${book.description}</p>
<span class="go">${first.label}</span>
</a>
</li>`
}

export function books({ books: all, headings, links }: SiteContent): Raw | null {
  if (!all.length) return null
  const featured = all.find((book) => book.featured)
  const rest = all.filter((book) => book !== featured)
  return html`<section class="books shell" id="books">
<header class="head" data-reveal>
<h2>${emphasis(headings.books.heading)}</h2>
<p>${headings.books.intro}</p>
</header>
${featured && feature(featured)}
${rest.length > 0 && html`<ul class="shelf">
${lines(rest.map(shelved))}
</ul>`}
<p class="links shelf-foot" data-reveal><a ${link(links.booksFoot.url)}>${links.booksFoot.label}</a></p>
</section>`
}

const looks = { logo: 'v-logo', sukha: 'v-sukha', kinerja: 'v-kinerja', photo: 'v-photo' } as const

function card(venture: Venture, service: boolean): Raw {
  const image = venture.look !== 'word' && venture.logo
  const face = image
    ? html`<span class="v-img ${looks[venture.look as keyof typeof looks]}">${picture(image, { cutOut: venture.look === 'photo', lazy: service })}</span>`
    : html`<span class="v-img v-word v-semesta"><b>${venture.name}</b>${venture.wordmarkTagline && html`<small lang="id">${venture.wordmarkTagline}</small>`}</span>`
  return html`<li${service && raw(' data-reveal')}><a ${link(venture.url)}>
${face}
<h3>${venture.name}</h3><span class="v-role">${venture.role}</span>
<p>${venture.description}</p>
</a></li>`
}

const head = ({ heading, intro }: { heading: string; intro: string }) => html`<header class="head" data-reveal>
<h2>${emphasis(heading)}</h2>
<p>${intro}</p>
</header>`

export function ventures({ ventures: all, headings }: SiteContent): Raw {
  const services = all.filter((v) => v.kind === 'service')
  const products = all.filter((v) => v.kind === 'product')
  // the motion script needs the rail, so without products it stays in the page, hidden
  return html`<section class="ventures" id="ventures"${all.length ? '' : ' hidden'}>
${services.length > 0 && html`<div class="v-services shell">
${head(headings.services)}
<ul class="v-duo">
${lines(services.map((v) => card(v, true)))}
</ul>
</div>`}
<div class="v-pin shell"${products.length ? '' : ' hidden'}><div class="v-stage">
${products.length > 0 && head(headings.products)}
<ul class="v-rail">
${lines(products.map((v) => card(v, false)))}
</ul>
<div class="v-foot">
<div class="v-bar" aria-hidden="true"><i></i></div>
<div class="v-nav">
<button type="button" data-step="-1" aria-label="Previous product">&#8592;</button>
<button type="button" data-step="1" aria-label="Next product">&#8594;</button>
</div>
</div>
</div></div>
</section>`
}
