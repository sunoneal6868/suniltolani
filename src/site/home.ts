import { emphasis, html, lines, link, raw, type Raw } from './html'
import { picture, source } from './picture'
import { COLLABORATION } from './sections/collaboration'
import { inAction } from './sections/about'
import type { Book, Image, SiteContent, Testimonial } from './types'
import { HELP, lenses as lensArt } from './help'
import { GALLERY_PATH, HELP_PATH, JOURNEY_PATH, playlistUrl, showUrl } from './urls'
import { HOME_ID } from './id/home'
import { tr } from './id/studio'
import { lang, local, localized } from './lang'

/**
 * The home page copy, in the order a new visitor reads it: a calm first screen, which situation sounds
 * like theirs, how he looks at it, who vouches for him, his books and media, what he has built along the way,
 * the stage, then one way to start.
 * The words live here, as on the How Can I Help page. Photos, testimonials, books, essays, press,
 * ventures, links and the WhatsApp number still come from the Studio.
 */
const HOME_EN = {
  hero: {
    eyebrow: 'Sunil Tolani · The Clarity Architect',
    title: 'Slow down. *See clearly. Then decide.*',
    body: 'I work with people facing a crossroads and founders facing tough calls. Together, we look at what’s shaping the decision and what you can change next.',
    primary: 'Find the right support',
  },
  situations: {
    heading: 'Which one *sounds like you?*',
    intro: 'Start with what’s happening. We can figure out what kind of help fits from there.',
    items: [
      { text: 'Things are going well on paper, but I feel stuck.', go: 'Explore personal support' },
      { text: 'My team is talented, but we keep revisiting the same decisions.', go: 'Explore business support' },
      { text: 'I’m good at what I do, but I struggle to explain why it matters.', go: 'Talk about positioning' },
      { text: 'We’ve tried AI tools, but they haven’t changed how we work.', go: 'Talk about AI at work' },
    ],
  },
  lenses: {
    heading: 'The person *and the system*',
    intro: 'A team keeps revisiting a decision. Is the founder reluctant to let go, or has no one been given the authority to decide? The answer changes what you do next.',
    person: { title: 'The person', text: 'We look at the habits, assumptions and pressures shaping your choices.' },
    system: { title: 'The system', text: 'We look at who decides, how work moves and where the same problem keeps coming back.' },
    question: 'What can you change next?',
    paths: ['For yourself', 'For your business'],
    fieldsLabel: 'Fields',
    cta: 'See how I can help',
  },
  proof: {
    heading: 'What clients and *collaborators say*',
    featured: 'Johny Gunawan',
    label: 'Consulting client',
    more: 'Read more recommendations on LinkedIn',
  },
  stage: {
    heading: 'Bring a better question *into the room.*',
    body: 'Keynotes, workshops and conversations on self-leadership, better decisions, and putting AI to work in real teams.',
    speak: 'Invite Sunil to speak',
    podcast: 'Invite Sunil as a podcast guest',
    partner: 'Partner with BigThinkersID',
    caption: 'AI Boss Camp, December 2026',
    photoAlt: 'Sunil Tolani speaking to a room of business owners at AI Boss Camp, next to a slide that reads Make the Work Visible',
  },
  shelf: {
    heading: 'Get to know *how I think.*',
    body: 'Start with a book, an essay, or a conversation. Pick a subject you’ve already been thinking about.',
    moreBooks: 'Books',
    bookMoment: 'With readers at AI Boss Camp, December 2026',
    essaysHeading: 'Recent essays',
    mediaHeading: 'Conversations',
    mediaWatch: { title: 'BigThinkersID', text: 'Co-founded and hosted by Sunil. Real conversations about the decisions behind the success story.' },
    mediaListen: { title: 'Mindset Merdeka', text: 'Sunil’s podcast on Spotify.' },
    mediaInterviews: { title: 'Interviews', text: 'Sunil as a guest on other shows.' },
    venturesHeading: 'Ventures and products',
    all: 'All books, conversations and ventures',
  },
  along: {
    heading: 'The man *behind the mind*',
    bio: [
      'I’ve spent over 25 years building software, systems and businesses. Over time, the question that held my attention moved from how a system runs to why the people inside it decide the way they do.',
      'Today I help people notice the patterns they’ve stopped seeing, question the beliefs that hold them back, and choose their next step on purpose. I do that through coaching, books, conversations and Satori Triveka, the firm I founded.',
    ],
    stats: [
      { n: '25+', text: 'years, from software architecture to the coaching room' },
      { n: '4', text: 'books, including *Gue Ogah Ribet* and *Udah, Gini Aja!*' },
      { n: '2013', text: 'the year my inner work began' },
    ],
    journey: 'Read my journey',
    gallery: 'See the gallery',
  },
  index: {
    situations: 'Start here',
    lenses: 'The method',
    proof: 'Proof',
    shelf: 'Ideas',
    along: 'About me',
    stage: 'On stage',
  },
  close: {
    heading: 'What are you trying *to figure out?*',
    body: 'A few lines are enough. Tell me what’s changing, what keeps coming back, or what you’re trying to decide.',
    primary: 'Tell me what’s going on',
    speak: 'Invite me to speak',
    collaborate: 'Propose a collaboration',
  },
}
export type HomeCopy = typeof HOME_EN
/** The home page copy in the language of the page being built. */
export const HOME = localized<HomeCopy>({ en: HOME_EN, id: HOME_ID })

/** Sunil on stage at AI Boss Camp, December 2026, where the speaking invitation sits. */
export const STAGE_PHOTO: Image = { originalAsset: 'sunil-speaking.webp', width: 1200, height: 1390, alt: HOME.stage.photoAlt }
/** More moments from AI Boss Camp, December 2026; the first three sit in a strip under the speaking invitation. */
const ROOM_PHOTOS: Image[] = [
  { originalAsset: 'sunil-map-the-work.webp', width: 1200, height: 800, alt: 'Sunil Tolani presenting a slide titled Why Map the Work to business owners at AI Boss Camp' },
  { originalAsset: 'sunil-boss-camp-mic.webp', width: 1200, height: 800, alt: 'Sunil Tolani laughing as he answers a question with a microphone at AI Boss Camp' },
  { originalAsset: 'boss-camp-room.webp', width: 1200, height: 800, alt: 'A full room of business owners working on laptops during an AI Boss Camp session led by Sunil Tolani' },
  { originalAsset: 'boss-camp-table.webp', width: 1200, height: 800, alt: 'Sunil Tolani pointing at a laptop screen as he works through an exercise with participants at their table' },
  { originalAsset: 'boss-camp-coaching.webp', width: 1200, height: 800, alt: 'Sunil Tolani laughing with participants at a table during an AI Boss Camp working session' },
]

/** Participants holding Udah, Gini Aja! after the session, beside the featured book. */
const BOOK_GROUP: Image = { originalAsset: 'boss-camp-book-group.webp', width: 667, height: 1000, alt: 'Sunil Tolani with AI Boss Camp participants, each holding a copy of Udah, Gini Aja!' }

/** The BigThinkersID studio, beside the conversations he hosts. */
export const STUDIO_PHOTO: Image = { originalAsset: 'bigthinkers-solo.jpg', width: 708, height: 941, alt: 'Sunil Tolani hosting a conversation in the BigThinkersID studio' }

export const photo = (image: Image, { alt = tr(image.alt), priority = false } = {}): Raw =>
  html`<img src="${source(image)}" alt="${alt}"${image.width && image.height ? raw(` width="${Number(image.width)}" height="${Number(image.height)}"`) : ''}${
    priority ? raw(' fetchpriority="high"') : raw(' loading="lazy"')
  } />`

const podcast = () => COLLABORATION.invitations.find((v) => v.dialog)

/** The hero photo without its background, made by hand from portrait.jpg. */
const PORTRAIT_CUT = '/assets/portrait-cut.webp'

/** One line per sentence, so each can come out of the fog in turn. A long sentence breaks at its comma. *words* stay wine. */
function heroTitle(title: string): Raw {
  const [first, accent = ''] = title.split('*')
  const rows = (text: string) => text.split(/(?<=[.?!,])\s+/).map((row) => row.trim()).filter(Boolean)
  const set = (text: string) => raw(rows(text).map((row) => html`<span class="f-line">${row}</span>`.__raw).join(' '))
  const long = rows(`${first} ${accent}`).some((row) => row.length > 15)
  return html`<h1${long && raw(' class="f-long"')}>${set(first)}${accent && html` <em>${set(accent)}</em>`}</h1>`
}

/** The portrait twice: black and white below, colour on top inside a circle of light that follows the pointer (home.js). */
function heroPortrait(image: Image): Raw {
  const cut = image.originalAsset === 'portrait.jpg'
  const src = cut ? PORTRAIT_CUT : source(image)
  const size = image.width && image.height ? raw(` width="${Number(image.width)}" height="${Number(image.height)}"`) : ''
  return html`<figure class="f-photo${cut ? '' : ' f-whole'}"><img class="f-bw" src="${src}" alt="${tr(image.alt)}"${size} fetchpriority="high" /><img class="f-colour" src="${src}" alt=""${size} /></figure>`
}

export function homeHero({ home }: SiteContent): Raw {
  const h = HOME.hero
  return html`<section class="v2-hero c-hero f-hero" id="top">
<div class="shell c-hero-grid">
<div class="c-hero-text">
<p class="v2-eyebrow">${h.eyebrow}</p>
${heroTitle(h.title)}
<p class="v2-hero-body">${h.body}</p>
<p class="v2-hero-actions"><a class="btn btn-wine" href="#situations">${h.primary}</a></p>
</div>
${home.portrait && html`<div class="f-visual">
<div class="c-breath" aria-hidden="true"></div>
${heroPortrait(home.portrait)}
<div class="f-fog" aria-hidden="true"></div>
</div>`}
</div>
</section>`
}

/** A small numbered label above a section's heading, like the label on a drawing. */
export const index = (n: number, name: string): Raw => html`<p class="v2-index" aria-hidden="true"><b>${String(n).padStart(2, '0')}</b>${name}</p>`

export function situations(): Raw {
  const s = HOME.situations
  return html`<section class="v2-situations" id="situations" aria-labelledby="situations-h">
<div class="shell">
<header class="v2-head">
${index(1, HOME.index.situations)}
<h2 id="situations-h">${emphasis(s.heading)}</h2>
<p>${s.intro}</p>
</header>
<ul class="v2-sit-grid">
${lines(s.items.map((item, i) => html`<li data-reveal style="--i:${i}"><a class="v2-sit" href="#consult" data-open="consult" data-situation="${item.text}"><span class="v2-sit-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><q>${item.text}</q><span class="v2-go">${item.go}</span></a></li>`))}
</ul>
</div>
</section>`
}

export function lenses({ fieldsPage }: SiteContent): Raw {
  const l = HOME.lenses
  return html`<section class="v2-lenses v2-grid-bg" id="experience" aria-labelledby="lenses-h">
<div class="shell">
<header class="v2-head">
${index(2, HOME.index.lenses)}
<h2 id="lenses-h">${emphasis(l.heading)}</h2>
<p>${l.intro}</p>
</header>
<div class="v2-diagram">
<div class="v2-lens-art lens-figure" data-reveal>${lensArt(HELP.help.lenses)}</div>
<div class="v2-lens-cards">
<div class="v2-lens v2-lens-person" data-reveal style="--i:0"><h3>${l.person.title}</h3><p>${l.person.text}</p></div>
<div class="v2-lens v2-lens-system" data-reveal style="--i:1"><h3>${l.system.title}</h3><p>${l.system.text}</p></div>
<p class="v2-question" data-reveal style="--i:2">${l.question}</p>
</div>
</div>
<div class="v2-services">
${lines(HELP.areas.map((a, i) => html`<div>
<h3>${l.paths[i]}</h3>
<ul>
${lines(a.services.map((svc) => html`<li><a href="${local(HELP_PATH)}#${svc.id}">${svc.title}</a></li>`))}
</ul>
</div>`))}
</div>
${fieldsPage.items.length > 0 && html`<p class="v2-fields"><b>${l.fieldsLabel}:</b> ${fieldsPage.items.map((item, i) => html`${i ? ' · ' : ''}<span title="${item.text}">${item.title}</span>`)}</p>`}
<p class="v2-center"><a class="btn btn-line v2-btn-arrow" href="${local(HELP_PATH)}">${l.cta}</a></p>
</div>
</section>`
}

const quote = (t: Testimonial, big = false): Raw =>
  html`<figure class="${big ? 'v2-quote v2-quote-big' : 'v2-quote'}">
${big && html`<p class="v2-tag">${HOME.proof.label}</p>`}
<blockquote><p>&ldquo;${t.quote}&rdquo;</p></blockquote>
<figcaption><strong>${t.name}</strong><span>${t.role}</span></figcaption>
</figure>`

export function proof({ testimonials, links }: SiteContent): Raw | null {
  if (!testimonials.length) return null
  const featured = testimonials.find((t) => t.name.includes(HOME.proof.featured)) ?? testimonials[0]
  const support = testimonials.filter((t) => t !== featured).slice(0, 2)
  return html`<section class="v2-proof" id="voices" aria-labelledby="proof-h">
<div class="shell">
${index(3, HOME.index.proof)}
<h2 id="proof-h">${emphasis(HOME.proof.heading)}</h2>
<div class="v2-proof-grid" data-reveal>
${quote(featured, true)}
${support.length > 0 && html`<div class="v2-proof-side">
${lines(support.map((t) => quote(t)))}
</div>`}
</div>
<p class="v2-more"><a class="v2-text-link" ${link(links.voices.url)}>${HOME.proof.more}</a></p>
</div>
</section>`
}

export function stage(): Raw {
  const s = HOME.stage
  const d = podcast()?.dialog
  return html`<section class="v2-stage" id="speaking" aria-labelledby="stage-h">
<div class="shell v2-stage-grid">
<figure class="v2-stage-photo" data-reveal>${photo(STAGE_PHOTO)}<figcaption>${s.caption}</figcaption></figure>
<div class="v2-stage-text" data-reveal style="--i:1">
${index(6, HOME.index.stage)}
<h2 id="stage-h">${emphasis(s.heading)}</h2>
<p>${s.body}</p>
<p><a class="btn btn-wine" href="#speak" data-open="speak">${s.speak}</a></p>
<ul class="v2-stage-links">
<li><a class="v2-text-link" href="#speak" data-open="speak" data-format="Podcast or media"${d ? html` data-dialog-title="${d.title}" data-dialog-subtitle="${d.subtitle}" data-message-header="${d.header}" data-message-opening="${d.opening}"` : ''}>${s.podcast}</a></li>
<li><a class="v2-text-link" href="#collaborate" data-open="collaborate" data-type="BigThinkersID brand partnership">${s.partner}</a></li>
</ul>
</div>
</div>
<div class="shell">
<ul class="v2-room">
${lines(ROOM_PHOTOS.slice(0, 3).map((img, i) => html`<li data-reveal style="--i:${i}"><figure>${photo(img)}</figure></li>`))}
</ul>
</div>
</section>`
}

const language = (book: Book) => book.lang === 'id' && raw(' lang="id"')

function smallBook(book: Book): Raw {
  const first = book.links[0]
  const inner = html`${book.cover && html`<span class="v2-cover">${picture(book.cover, { lazy: true })}</span>`}
<b>${book.title}</b>
<span${language(book)}>${book.description}</span>`
  return html`<li>${first ? html`<a ${link(first.url)}>${inner}</a>` : html`<div>${inner}</div>`}</li>`
}

/** Small line icons, drawn here so no logo needs a licence. */
const ICON_PATHS = {
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
  listen: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>',
  essay: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  press: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4"/>',
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
  out: '<path d="M8 16 16 8M9.5 8H16v6.5"/>',
} as const
export type IconName = keyof typeof ICON_PATHS
export const icon = (name: IconName, cls = 'v2-icon'): Raw =>
  raw(`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`)
/** One row in a list of links: an icon, the words, and an arrow that says it opens elsewhere. */
const OPENS_ELSEWHERE = { en: '(opens in a new tab)', id: '(terbuka di tab baru)' }
const linkRow = (url: string, kind: IconName, title: Raw | string, note?: string): Raw =>
  html`<li><a class="v2-row" ${link(url)}><span class="v2-chip">${icon(kind)}</span><span class="v2-row-text"><b>${title}</b>${note && html`<span>${note}</span>`}</span>${icon('out', 'v2-out')}<span class="sr-only"> ${OPENS_ELSEWHERE[lang()]}</span></a></li>`

const days = {
  en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  id: new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
}
const written = (date: string) => (Number.isNaN(Date.parse(date)) ? '' : days[lang()].format(new Date(date)))

/** The home page keeps one door into each kind of idea: a book, two essays, one conversation. The rest is on My Journey. */
export function shelf(content: SiteContent): Raw {
  const s = HOME.shelf
  const { books, essays, links } = content
  const featured = books.find((b) => b.featured) ?? books[0]
  const youtube = links.socials.find((l) => /youtube/i.test(l.url))?.url ?? links.media[0]?.url
  const writing = links.writing[0]
  // without books the menu drops its Books link, so the section takes another name
  return html`<section class="v2-shelf s-shelf" id="${books.length ? 'books' : 'shelf'}" aria-labelledby="shelf-h">
<div class="shell">
<header class="v2-head">
${index(4, HOME.index.shelf)}
<h2 id="shelf-h">${emphasis(s.heading)}</h2>
<p>${s.body}</p>
</header>
${featured && html`<article class="v2-feature" id="book-shelf" data-reveal>
${featured.cover && html`<figure>${picture(featured.cover, { lazy: true })}</figure>`}
<div>
<h3>${featured.title}</h3>
<p${language(featured)}>${featured.description}</p>
${featured.links.length > 0 && html`<p class="v2-links">${featured.links.map((l) => html`<a class="v2-text-link" ${link(l.url)}>${l.label}</a>`)}</p>`}
</div>
<figure class="v2-feature-moment">${photo(BOOK_GROUP)}<figcaption>${s.bookMoment}</figcaption></figure>
</article>`}
<div class="v2-secondary" data-reveal>
<div class="v2-essays" id="writing">
<h3>${s.essaysHeading}</h3>
${essays.length > 0 && html`<ul>
${lines(essays.slice(0, 2).map((e) => linkRow(e.url, 'essay', e.title, [e.category, written(e.date)].filter(Boolean).join(', '))))}
</ul>`}
${writing && html`<p class="v2-links"><a class="v2-text-link" ${link(writing.url)}>${writing.label}</a></p>`}
</div>
<div class="v2-media" id="media">
<h3>${s.mediaHeading}</h3>
<div class="s-talk">
<figure class="v2-media-photo">${photo(STUDIO_PHOTO)}</figure>
<ul>
${youtube && linkRow(youtube, 'play', s.mediaWatch.title, s.mediaWatch.text)}
</ul>
</div>
</div>
</div>
<p class="s-all"><a class="v2-text-link" href="${local(JOURNEY_PATH)}#more">${s.all}</a></p>
</div>
</section>`
}

/** Who he is, in his own words and in one screen. The road, the press and the ventures are on My Journey. */
export function along(content: SiteContent): Raw {
  const a = HOME.along
  const { profile: p } = content
  return html`<section class="c-along s-about" id="profile" aria-labelledby="along-h">
<div class="shell">
<div class="v2-about" data-reveal>
${p.photo && html`<figure class="v2-about-photo">${photo(p.photo)}</figure>`}
<div class="v2-about-text">
${index(5, HOME.index.along)}
<h2 id="along-h">${emphasis(a.heading)}</h2>
${lines(a.bio.map((text) => html`<p>${emphasis(text)}</p>`))}
<p class="v2-links"><a class="v2-text-link" href="${local(JOURNEY_PATH)}">${a.journey}</a><a class="v2-text-link" href="${local(GALLERY_PATH)}">${a.gallery}</a></p>
</div>
</div>
<ul class="s-facts" data-reveal>
${lines(a.stats.map((stat) => html`<li><b>${stat.n}</b><span>${emphasis(stat.text)}</span></li>`))}
</ul>
</div>
</section>`
}

/** Books, conversations, press and ventures in full. It sits on My Journey, after the road. */
export function everything(content: SiteContent, copy: { label: string; heading: string; intro: string }): Raw {
  const s = HOME.shelf
  const { books, links, press, ventures, mediaPage } = content
  const youtube = links.socials.find((l) => /youtube/i.test(l.url))?.url ?? links.media[0]?.url
  return html`<section class="j-more" id="more" aria-labelledby="more-h">
<div class="shell">
<header class="v2-head">
${index(3, copy.label)}
<h2 id="more-h">${emphasis(copy.heading)}</h2>
<p>${copy.intro}</p>
</header>
${books.length > 0 && html`<div class="v2-books j-books" data-reveal>
<h3>${s.moreBooks}</h3>
<ul>
${lines(books.map(smallBook))}
</ul>
<p class="v2-links"><a class="v2-text-link" ${link(links.booksFoot.url)}>${links.booksFoot.label}</a></p>
</div>`}
<div class="j-lists" data-reveal>
<div class="v2-ventures" id="ventures"${ventures.length ? '' : ' hidden'}>
<h3>${s.venturesHeading}</h3>
<ul>
${lines(ventures.map((v) => linkRow(v.url, 'site', v.name, v.role)))}
</ul>
</div>
<div class="v2-media">
<h3>${s.mediaHeading}</h3>
<ul>
${youtube && linkRow(youtube, 'play', s.mediaWatch.title, s.mediaWatch.text)}
${linkRow(showUrl(links.spotifyShowId), 'listen', s.mediaListen.title, s.mediaListen.text)}
${linkRow(playlistUrl(links.playlistId), 'mic', s.mediaInterviews.title, s.mediaInterviews.text)}
</ul>
</div>
${press.length > 0 && html`<div class="v2-press">
<h3>${mediaPage.pressHeading}</h3>
<ul>
${lines(press.map((item) => linkRow(item.url, 'press', item.title)))}
</ul>
</div>`}
</div>
</div>
</section>`
}

export function closing(): Raw {
  const c = HOME.close
  return html`<section class="v2-close" id="work" aria-labelledby="close-h">
<div class="shell">
<div class="v2-close-panel" data-reveal>
<h2 id="close-h">${emphasis(c.heading)}</h2>
<p>${c.body}</p>
<p><a class="btn btn-paper" href="#consult" data-open="consult">${c.primary}</a></p>
<p class="v2-close-links"><a href="#speak" data-open="speak">${c.speak}</a><span aria-hidden="true">·</span><a href="#collaborate" data-open="collaborate">${c.collaborate}</a></p>
</div>
</div>
</section>`
}

/** The photo gallery stays where it was in the Studio's control: hidden until the owner switches it on. */
export const gallery = (content: SiteContent): Raw => inAction(content)

export const HOME_SECTIONS = [homeHero, situations, lenses, proof, shelf, along, stage, gallery, closing] as const
