import { emphasis, esc, html, lines, link, raw, type Raw } from './html'
import { picture, source } from './picture'
import { COLLABORATION } from './sections/collaboration'
import { inAction } from './sections/about'
import type { Book, Image, SiteContent, Testimonial } from './types'
import { HELP, lenses as lensArt } from './help'
import { HELP_PATH, JOURNEY_PATH, playlistUrl, showUrl } from './urls'
import { HOME_ID } from './id/home'
import { tr } from './id/studio'
import { lang, local, localized } from './lang'

/**
 * The home page copy, in the order a new visitor reads it: why talk to Sunil, which situation sounds
 * like theirs, how he looks at it, who vouches for him, the stage, his books and media, then one way to start.
 * The words live here, as on the How Can I Help page. Photos, testimonials, books, essays, press,
 * ventures, links and the WhatsApp number still come from the Studio.
 */
const HOME_EN = {
  hero: {
    eyebrow: 'Sunil Tolani · The Clarity Architect',
    title: 'See what’s keeping you stuck. *Decide what to do next.*',
    body: 'I work with people facing a crossroads and founders facing tough calls. Together, we look at what’s shaping the decision and what you can change next.',
    proof: ['25+ years of experience', 'Author of four books', 'Co-founder and host of BigThinkersID'],
    primary: 'Find the right support',
    secondary: 'Invite me to speak',
    journey: '25+ years, from software architecture to the coaching room.',
    journeyLink: 'Read my journey',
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
    books: 'Explore the books',
    essays: 'Read the essays',
    watch: 'Watch BigThinkersID',
    listen: 'Listen to Mindset Merdeka',
    moreBooks: 'More books',
    bookMoment: 'With readers at AI Boss Camp, December 2026',
    essaysHeading: 'Recent essays',
    mediaHeading: 'Conversations',
    mediaWatch: { title: 'BigThinkersID', text: 'Co-founded and hosted by Sunil. Real conversations about the decisions behind the success story.' },
    mediaListen: { title: 'Mindset Merdeka', text: 'Sunil’s podcast on Spotify.' },
    mediaInterviews: { title: 'Interviews', text: 'Sunil as a guest on other shows.' },
    venturesHeading: 'Ventures and products',
  },
  kinetic: {
    title: 'The Clarity Architect',
    // more roles from the Studio's role list are added after these
    roles: ['Author', 'Speaker'],
    // what the site should stand for, in his words: technology, creativity, wisdom, leadership, simplicity
    badge: 'Technology · Creativity · Wisdom · Leadership · Simplicity · ',
  },
  index: {
    situations: 'Start here',
    lenses: 'The method',
    proof: 'Proof',
    stage: 'On stage',
    shelf: 'Ideas',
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
/** Three more moments from AI Boss Camp, December 2026, in a strip under the speaking invitation. */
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

export function homeHero({ home }: SiteContent): Raw {
  const h = HOME.hero
  return html`<section class="v2-hero v2-grid-bg" id="top">
<div class="shell v2-hero-grid">
<div class="v2-hero-text">
<p class="v2-eyebrow">${h.eyebrow}</p>
<h1>${emphasis(h.title)}</h1>
<p class="v2-hero-body">${h.body}</p>
<p class="v2-hero-proof">${lines(h.proof.map((item) => html`<span>${item}</span>`))}</p>
<p class="v2-hero-journey">${h.journey} <a class="v2-text-link" href="${local(JOURNEY_PATH)}">${h.journeyLink}</a></p>
<p class="v2-hero-actions">
<a class="btn btn-wine" href="#situations">${h.primary}</a>
<a class="v2-text-link" href="#speak" data-open="speak">${h.secondary}</a>
</p>
</div>
${home.portrait && html`<div class="v2-hero-visual">
<div class="v2-orbits" aria-hidden="true"><i></i><i></i><i></i></div>
<figure class="v2-hero-photo">${photo(home.portrait, { priority: true })}</figure>
${badge()}
</div>`}
</div>
</section>`
}

/** A small numbered label above a section's heading, like the label on a drawing. */
export const index = (n: number, name: string): Raw => html`<p class="v2-index" aria-hidden="true"><b>${String(n).padStart(2, '0')}</b>${name}</p>`

/** A slowly turning ring of words in the portrait's corner. */
const badge = (): Raw => html`<svg class="v2-badge" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
<defs><path id="v2-badge-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
<circle cx="100" cy="100" r="99" />
<text><textPath href="#v2-badge-ring" textLength="462" lengthAdjust="spacing">${HOME.kinetic.badge}</textPath></text>
<path class="v2-badge-mark" d="M100 80 L104 96 L120 100 L104 104 L100 120 L96 104 L80 100 L96 96 Z" />
</svg>`

/** The Clarity Architect and the roles it holds, in two ribbons that cross and drift in opposite directions. */
export function kinetic({ home }: SiteContent): Raw {
  const k = HOME.kinetic
  const roles = [...home.roles.items.map((r) => r.title), ...k.roles].filter((t, i, all) => t && all.indexOf(t) === i)
  const run = (words: string[], times: number) =>
    raw(Array.from({ length: times }, () => words.map((w, i) => `<span${i % 2 ? ' class="v2-hollow"' : ''}>${esc(w)}</span><i>✦</i>`).join('')).join(''))
  return html`<section class="v2-kinetic" aria-label="${k.title}">
<p class="sr-only">${k.title}: ${roles.join(', ')}.</p>
<div class="v2-ribbon v2-ribbon-a" aria-hidden="true"><p>${run([k.title, k.title], 4)}</p></div>
<div class="v2-ribbon v2-ribbon-b" aria-hidden="true"><p>${run(roles, 3)}</p></div>
</section>`
}

/** Every service, running past in one line, between the two lenses and the proof. */
export function ribbon(): Raw {
  const services = HELP.areas.flatMap((a) => a.services.map((s) => s.title))
  return html`<div class="v2-ticker" aria-hidden="true"><p>${raw(Array.from({ length: 2 }, () => services.map((t) => `<span>${esc(t)}</span><i>✦</i>`).join('')).join(''))}</p></div>`
}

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
${index(4, HOME.index.stage)}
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
${lines(ROOM_PHOTOS.map((img, i) => html`<li data-reveal style="--i:${i}"><figure>${photo(img)}</figure></li>`))}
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

export function shelf(content: SiteContent): Raw {
  const s = HOME.shelf
  const { books, essays, links, profile: p, press, ventures, mediaPage } = content
  const featured = books.find((b) => b.featured) ?? books[0]
  const rest = books.filter((b) => b !== featured)
  const youtube = links.socials.find((l) => /youtube/i.test(l.url))?.url ?? links.media[0]?.url
  const essaysUrl = links.writing[0]?.url
  // without books the menu drops its Books link, so the section takes another name
  return html`<section class="v2-shelf" id="${books.length ? 'books' : 'shelf'}" aria-labelledby="shelf-h">
<div class="shell">
<header class="v2-head">
${index(5, HOME.index.shelf)}
<h2 id="shelf-h">${emphasis(s.heading)}</h2>
<p>${s.body}</p>
<p class="v2-shelf-nav">
${featured && html`<a class="v2-text-link" href="#book-shelf">${s.books}</a>`}
${essaysUrl && html`<a class="v2-text-link" ${link(essaysUrl)}>${s.essays}</a>`}
${youtube && html`<a class="v2-text-link" ${link(youtube)}>${s.watch}</a>`}
<a class="v2-text-link" ${link(showUrl(links.spotifyShowId))}>${s.listen}</a>
</p>
</header>
${featured && html`<article class="v2-feature" id="book-shelf" data-reveal>
${featured.cover && html`<figure>${picture(featured.cover, { lazy: true })}</figure>`}
<div>
<h3>${featured.title}</h3>
<p${language(featured)}>${featured.description}</p>
${featured.links.length > 0 && html`<p class="v2-links">${featured.links.map((l) => html`<a class="v2-text-link" ${link(l.url)}>${l.label}</a>`)}</p>`}
</div>
<figure class="v2-feature-moment">${photo(BOOK_GROUP)}<figcaption>${HOME.shelf.bookMoment}</figcaption></figure>
</article>`}
<div class="v2-secondary" data-reveal>
${rest.length > 0 && html`<div class="v2-books">
<h3>${s.moreBooks}</h3>
<ul>
${lines(rest.map(smallBook))}
</ul>
<p class="v2-links"><a class="v2-text-link" ${link(links.booksFoot.url)}>${links.booksFoot.label}</a></p>
</div>`}
<div class="v2-essays" id="writing">
<h3>${s.essaysHeading}</h3>
${essays.length > 0 && html`<ul>
${lines(essays.slice(0, 4).map((e) => linkRow(e.url, 'essay', e.title, [e.category, written(e.date)].filter(Boolean).join(', '))))}
</ul>`}
<p class="v2-links">${links.writing.map((l) => html`<a class="v2-text-link" ${link(l.url)}>${l.label}</a>`)}</p>
</div>
<div class="v2-media" id="media">
<h3>${s.mediaHeading}</h3>
<figure class="v2-media-photo">${photo(STUDIO_PHOTO)}</figure>
<ul>
${youtube && linkRow(youtube, 'play', s.mediaWatch.title, s.mediaWatch.text)}
${linkRow(showUrl(links.spotifyShowId), 'listen', s.mediaListen.title, s.mediaListen.text)}
${linkRow(playlistUrl(links.playlistId), 'mic', s.mediaInterviews.title, s.mediaInterviews.text)}
</ul>
</div>
</div>
<div class="v2-about" id="profile" data-reveal>
${p.photo && html`<figure class="v2-about-photo">${photo(p.photo)}</figure>`}
<div class="v2-about-text">
<h3>${emphasis(p.heading)}</h3>
<p class="v2-about-lede">${p.lede}</p>
${lines(p.paragraphs.map((line) => html`<p>${emphasis(line.text)}</p>`))}
<p class="v2-certs">${p.certifications}</p>
</div>
</div>
<div class="v2-foot">
${press.length > 0 && html`<div class="v2-press">
<h3>${mediaPage.pressHeading}</h3>
<ul>
${lines(press.map((item) => linkRow(item.url, 'press', item.title)))}
</ul>
</div>`}
<div class="v2-ventures" id="ventures"${ventures.length ? '' : ' hidden'}>
<h3>${HOME.shelf.venturesHeading}</h3>
<ul>
${lines(ventures.map((v) => linkRow(v.url, 'site', v.name, v.role)))}
</ul>
</div>
</div>
</div>
</section>`
}

export function closing(): Raw {
  const c = HOME.close
  return html`<section class="v2-close" id="work" aria-labelledby="close-h">
<div class="shell">
<div class="v2-close-panel" data-reveal>
<div class="v2-orbits v2-orbits-close" aria-hidden="true"><i></i><i></i><i></i></div>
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

export const HOME_SECTIONS = [homeHero, kinetic, situations, lenses, ribbon, proof, stage, gallery, shelf, closing] as const
