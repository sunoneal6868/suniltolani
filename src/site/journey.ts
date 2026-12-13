import { emphasis, esc, html, lines, raw, toString, type Raw } from './html'
import { index, photo, STAGE_PHOTO, STUDIO_PHOTO } from './home'
import { HOME_STYLES } from './page'
import { engageDialog } from './sections/engage'
import { head } from './sections/head'
import { header } from './sections/header'
import { footer } from './sections/voice'
import type { Image, SiteContent } from './types'
import { JOURNEY_ID } from './id/journey'
import { gallery } from './gallery'
import { lang, local, localized } from './lang'
import { HELP_PATH, JOURNEY_PATH, SITE_URL } from './urls'

/**
 * The My Journey page: twenty-five years in one road, without dates but the one turning point,
 * then a gallery of events and photos by year (gallery.ts).
 * Its words live here, in code, as reviewed by Sunil on 11 December 2026. *words* are italic.
 */
type Step = { title: string; text: string; photo?: Image; caption?: string }

const JOURNEY_EN = {
  title: 'My Journey | Sunil Tolani, The Clarity Architect',
  description:
    'Twenty-five years of building systems, and the people inside them: Sunil Tolani’s road from systems architecture and technology leadership to coaching, books, the stage, podcasts and Satori Triveka.',
  eyebrow: 'My Journey',
  heading: 'Twenty-five years of building systems, *and the people inside them.*',
  intro:
    'I started out designing software and systems for businesses. Over 25 years, the questions I worked on moved from how a system runs to why the people inside it decide the way they do. This is the short version of that road.',
  roles: ['Author', 'Public Speaker', 'Trainer', 'Vedic Astrology', 'Active in communities and organisations'],
  years: { n: '25+', label: 'years' },
  road: { label: 'The road', heading: 'The *road*' },
  before: [
    {
      title: 'The builder',
      text: 'Systems architecture and software development. For more than twenty years I designed software and the systems around it, and learned how work actually moves through a company: who decides, where it waits, and where the same problem keeps coming back.',
    },
    {
      title: 'The technology leader',
      text: 'CTO and strategic mentor at Lumino Digital Kreativ, a digital creative agency, working beside its CEO and COO. Commissioner of PT Yelooo Integra Datanet Tbk, a publicly listed telecom company.',
    },
  ] as Step[],
  turn: {
    label: 'The turning point',
    year: '2013',
    text: 'In 2013 my journey of self-development began. Over time it grew into a practice of self-consciousness, and it is still growing. That inner work is what later led me to coaching.',
  },
  after: [
    {
      title: 'The coach',
      text: 'I trained as a hypnotherapist, NLP coach, life coach and business coach, and founded Sukha Tumuwuh for life coaching, hypnotherapy and NLP in a non-clinical space with clear boundaries.',
    },
    {
      title: 'The author and speaker',
      text: 'My first book, *Gue Ogah Ribet*, was published by Aksoro.id. *Udah, Gini Aja!* followed, with a meet and greet and book signing covered by Media Indonesia, then the ebooks *Udah, Tenang Aja!* and *Semesta Bukan ATM!*. As a public speaker and trainer, I have spoken on many stages, from Xpreneur Summit and IDMC to AI Boss Camp. I also train teams in-house and stay active in communities and organisations.',
      photo: STAGE_PHOTO,
      caption: 'AI Boss Camp, December 2026',
    },
    {
      title: 'The host',
      text: 'I co-founded BigThinkersID, a media and podcast brand, and host its conversations about the decisions behind the success story. I also share shorter thoughts on my podcast, Mindset Merdeka, and essays on Substack.',
      photo: STUDIO_PHOTO,
      caption: 'BigThinkersID studio',
    },
    {
      title: 'The founder',
      text: 'I founded Satori Triveka for consulting, coaching and AI enablement for leaders and teams. I created the B.E.S.T.I.E Framework, a clarity-first system for entrepreneurs and leaders, and KinerjaTim, a team performance assessment for Indonesian businesses, and Profilsemesta, based on Vedic astrology.',
    },
    {
      title: 'Today',
      text: 'It all comes together in one kind of work: helping people at a crossroads and founders facing tough calls see what is shaping the decision, and decide what to do next.',
    },
  ] as Step[],
  bring: {
    label: 'What I bring',
    heading: 'What I *bring*',
    items: [
      { icon: 'tech', title: 'Technology', items: ['Systems architecture', 'Software development and delivery', 'Data and KPI dashboards', 'AI enablement'] },
      { icon: 'business', title: 'Business', items: ['Consulting', 'Advisory as a Fractional CEO', 'Team performance', 'Digital marketing and content distribution'] },
      { icon: 'mind', title: 'Leadership and mindset', items: ['Life and business coaching', 'Non-clinical counseling', 'Hypnotherapy', 'Corporate training'] },
      { icon: 'media', title: 'Media and authorship', items: ['Four books', 'BigThinkersID', 'Mindset Merdeka', 'Essays on Substack and Medium'] },
    ],
  },
  certs: {
    label: 'Certifications',
    heading: '*Certifications*',
    items: ['Certified Hypnotherapist (CHt)', 'NLP Associate Coach', 'Certified Life Coach', 'Certified Business Coach'],
  },
  close: {
    heading: 'Where are you on *your own road?*',
    body: 'A few lines are enough. Tell me what’s changing, what keeps coming back, or what you’re trying to decide.',
    primary: 'Tell me what’s going on',
    secondary: 'See how I can help',
  },
  /** the page's name in the breadcrumb, and the words in the heading that never break over two lines */
  ui: { breadcrumb: 'My Journey', nowrap: 'Twenty-five' },
}
export type JourneyCopy = typeof JOURNEY_EN
/** The My Journey copy in the language of the page being built. */
export const JOURNEY = localized<JourneyCopy>({ en: JOURNEY_EN, id: JOURNEY_ID })

/** Line icons for the four kinds of experience, drawn on a 24 by 24 grid. */
const ICONS: Record<string, string> = {
  tech: 'M8 3v3M16 3v3M8 18v3M16 18v3M3 8h3M3 16h3M18 8h3M18 16h3M6 6h12v12H6zM10 10h4v4h-4z',
  business: 'M4 20V10M10 20V4M16 20v-7M22 20H2M4 10l6-6 6 9 5-5',
  mind: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM15.5 8.5l-2 5-5 2 2-5z',
  media: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8',
}
const svgIcon = (name: string): Raw =>
  raw(`<svg class="j-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICONS[name]}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`)

const step = (s: Step, n: number): Raw => html`<li class="j-step${s.photo ? ' j-step-photo' : ''}" data-reveal>
<span class="j-node" aria-hidden="true"></span>
<p class="j-n" aria-hidden="true">${String(n).padStart(2, '0')}</p>
<div class="j-body">
<h3><span class="sr-only">${String(n).padStart(2, '0')}. </span>${s.title}</h3>
<p>${emphasis(s.text)}</p>
</div>
${s.photo && html`<figure class="j-photo">${photo(s.photo)}${s.caption && html`<figcaption>${s.caption}</figcaption>`}</figure>`}
</li>`

function data(c: SiteContent): object {
  const url = `${SITE_URL}${local(JOURNEY_PATH)}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage', '@id': `${url}#webpage`, url, name: JOURNEY.title, description: JOURNEY.description, inLanguage: lang(),
        isPartOf: { '@id': `${SITE_URL}/#website` }, mainEntity: { '@id': `${SITE_URL}/#person` }, dateModified: c.modified,
        breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.home.name, item: `${SITE_URL}${local('/')}` },
          { '@type': 'ListItem', position: 2, name: JOURNEY.ui.breadcrumb, item: url },
        ] },
      },
    ],
  }
}

export function renderJourney(content: SiteContent): string {
  const j = JOURNEY
  const portrait = content.profile.photo ?? content.home.portrait
  const titles = [...j.before, ...j.after].map((s) => s.title)
  const before = j.before.length
  return `<!DOCTYPE html>
${toString(html`<html lang="${lang()}" data-whatsapp="${content.site.whatsapp}" class="home-v2 journey-page">
${head(content, { title: j.title, description: j.description, path: JOURNEY_PATH, data: data(content), styles: [`/${HOME_STYLES}`, '/journey.css?v=2'] })}
<body>
${header(content, JOURNEY_PATH)}
<main id="main">
<section class="v2-hero v2-grid-bg j-hero" id="top">
<div class="shell v2-hero-grid">
<div class="v2-hero-text">
<p class="v2-eyebrow">${j.eyebrow}</p>
<h1>${raw(emphasis(j.heading).__raw.replace(j.ui.nowrap, `<span class="j-nowrap">${esc(j.ui.nowrap)}</span>`))}</h1>
<p class="v2-hero-body">${j.intro}</p>
<p class="v2-hero-proof">${lines(j.roles.map((r) => html`<span>${r}</span>`))}</p>
</div>
${portrait && html`<div class="v2-hero-visual">
<div class="v2-orbits" aria-hidden="true"><i></i><i></i><i></i></div>
<figure class="v2-hero-photo">${photo(portrait, { priority: true })}</figure>
<p class="j-years" aria-hidden="true"><b>${j.years.n}</b><span>${j.years.label}</span></p>
</div>`}
</div>
</section>

<div class="v2-ticker" aria-hidden="true"><p>${raw(Array.from({ length: 2 }, () => titles.map((t) => `<span>${esc(t)}</span><i>✦</i>`).join('')).join(''))}</p></div>

<section class="j-road" id="road" aria-labelledby="road-h">
<div class="shell">
<header class="v2-head">
${index(1, j.road.label)}
<h2 id="road-h">${emphasis(j.road.heading)}</h2>
</header>
<ol class="j-steps">
${lines(j.before.map((s, i) => step(s, i + 1)))}
<li class="j-turn" data-reveal>
<span class="j-node j-node-turn" aria-hidden="true"></span>
<div class="j-turn-panel">
<p class="j-turn-year" aria-hidden="true">${j.turn.year}</p>
<div>
<h3>${j.turn.label}<span class="sr-only">, ${j.turn.year}</span></h3>
<p>${j.turn.text}</p>
</div>
</div>
</li>
${lines(j.after.map((s, i) => step(s, before + i + 1)))}
</ol>
</div>
</section>

${gallery(2)}

<section class="j-bring v2-grid-bg" id="bring" aria-labelledby="bring-h">
<div class="shell">
<header class="v2-head">
${index(3, j.bring.label)}
<h2 id="bring-h">${emphasis(j.bring.heading)}</h2>
</header>
<ul class="j-bring-grid">
${lines(j.bring.items.map((b, i) => html`<li class="j-card" data-reveal style="--i:${i}">
<span class="j-card-icon">${svgIcon(b.icon)}</span>
<h3>${b.title}</h3>
<ul class="j-tags">${lines(b.items.map((t) => html`<li>${t}</li>`))}</ul>
</li>`))}
</ul>
</div>
</section>

<section class="j-certs" id="certifications" aria-labelledby="certs-h">
<div class="shell">
${index(4, j.certs.label)}
<h2 id="certs-h">${emphasis(j.certs.heading)}</h2>
<ul class="j-cert-grid">
${lines(j.certs.items.map((c, i) => html`<li class="j-cert" data-reveal style="--i:${i}"><span class="j-seal" aria-hidden="true">✦</span>${c}</li>`))}
</ul>
</div>
</section>

<section class="v2-close" id="work" aria-labelledby="close-h">
<div class="shell">
<div class="v2-close-panel" data-reveal>
<div class="v2-orbits v2-orbits-close" aria-hidden="true"><i></i><i></i><i></i></div>
<h2 id="close-h">${emphasis(j.close.heading)}</h2>
<p>${j.close.body}</p>
<p><a class="btn btn-paper" href="#consult" data-open="consult">${j.close.primary}</a></p>
<p class="v2-close-links"><a href="${local(HELP_PATH)}">${j.close.secondary}</a></p>
</div>
</div>
</section>
</main>
${footer(content)}
${engageDialog(content)}
<script src="/script.js?v=20"></script>
<script src="/journey.js?v=1"></script>
</body>
</html>`)}
`
}

