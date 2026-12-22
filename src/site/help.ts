import { emphasis, html, lines, plain, raw, type Raw } from './html'
import { collaboration } from './sections/collaboration'
import { engageDialog } from './sections/engage'
import { head } from './sections/head'
import { header } from './sections/header'
import { footer } from './sections/voice'
import type { SiteContent } from './types'
import { HELP_ID } from './id/help'
import { lang, local, localized } from './lang'
import { HELP_PATH, SITE_URL } from './urls'

/**
 * The How Can I Help page. Its words live here, in code, as approved by Sunil on 11 December 2026.
 * *words* are italic and **words** are bold, as in the Studio.
 */
type Service = {
  id: string
  title: string
  opener: string
  text: string
  points: string[]
  /** a sentence or two about the result, or a list of areas */
  outcome?: string
  areas?: string[]
  note?: string
  /** which form the button opens, and what it fills in */
  form: { open: 'consult' | 'speak'; area?: string; format?: string }
}

/** The hero title is set in Boska Bold, a weight only this page needs. */
const BOLD_FONT = 'https://api.fontshare.com/v2/css?f[]=boska@700,701&display=swap'

type Area = { id: string; number: string; title: string; opener: string; guide?: string; services: Service[] }

const HELP_EN = {
  title: 'How Can I Help? Sunil Tolani',
  description:
    'Life coaching, counseling and hypnotherapy for individuals. Business coaching, consulting, advisory (Fractional CEO) and corporate training for companies. Invitations to speak or to be a podcast guest. And who you can introduce to Sunil Tolani.',
  heroTitle: ['How can I', '*help you?*'],
  heroLine: 'Some decisions are personal. Others affect an entire team. Start with what you’re dealing with, and I’ll help you find the right kind of support.',
  paths: [
    {
      href: '#individual',
      kicker: 'For yourself',
      title: 'I need clarity for myself',
      text: 'Life Coaching, Counseling and Hypnotherapy, one on one.',
      go: 'See the Individual Area',
    },
    {
      href: '#business',
      kicker: 'For your business',
      title: 'I need a thinking partner for my business',
      text: 'Business Coaching, Business Consulting, Advisory and Corporate Training.',
      go: 'See the Business Area',
    },
  ],
  stage: { lead: 'Want me on your stage or your podcast?', go: 'Speaking and podcast guesting', href: '#collaboration' },
  referLink: { lead: 'Know someone I could help?', go: 'How you can help me', href: '#refer' },
  refer: {
    heading: 'How can you *help me?*',
    opener: 'Most of my best work started with one warm introduction.',
    text: 'When someone they already trust introduces us, people skip weeks of searching and second-guessing, and I get to meet the people I can serve best. If someone comes to mind while you read this page, introducing us may be the most useful thing you do for them this week.',
    listTitle: 'Who can you refer me to?',
    listText: 'Here is who I help best.',
    groups: [
      {
        title: 'People who are ready for change',
        items: [
          ['Someone stuck in a loop.', 'They know what they want, and they keep not doing it.'],
          ['Someone carrying more than they show.', 'Stress, self-doubt or old patterns that keep showing up at work and at home.'],
          ['Someone at a crossroads.', 'A new role, a career change, a loss, or a big decision they keep putting off.'],
        ],
      },
      {
        title: 'Businesses that have outgrown how they run',
        items: [
          ['A founder or owner whose business grew faster than its systems.', 'Sales are up, but the team, processes and data didn’t keep pace.'],
          ['A CEO who needs a thinking partner.', 'Someone who reads both the numbers and the people, and tells the truth.'],
          ['A company that wants to use AI or digital marketing properly.', 'They know it matters, but don’t know where to start or what to trust.'],
        ],
      },
    ],
    phrasesTitle: 'Phrases I love to hear',
    phrasesText: 'If you hear someone say one of these, ask whether they’d like to meet me.',
    phrases: [
      'My team keeps coming and going…',
      'Revenue feels stuck, and I can’t tell why…',
      'Sales keep dropping, even though we’re working harder…',
      'The market’s slow, so we’re just waiting it out…',
      'Everything looks fine on paper, but I feel stuck…',
      'I keep putting off a decision I know I need to make…',
    ],
    howTitle: 'How to refer someone',
    howText: 'Ask them first whether they’d like to meet me. If they say yes, send me their name on WhatsApp, or simply share this page with them. You don’t need to tell me what they’re going through. They can share that themselves when we talk, with no pressure and no hard sell.',
    button: 'Make a warm introduction',
    message: 'Hi Sunil, I know someone who’d like to meet you, and they’ve said it’s okay to introduce you.\n\nTheir name:\nHow I know them:',
  },
  help: {
    heading: 'How can I *help you?*',
    opener: 'I look at every challenge through two lenses: the person and the system.',
    text: 'Some challenges sit inside you. Some sit inside your business. Most sit in both. Pick the area that fits where you are right now.',
    lenses: ['The person', 'The system', 'Most challenges live here'],
    /** the words in the middle of the drawing, one line each */
    lensMid: ['Most challenges', 'live here'],
  },
  areas: [
    {
      id: 'individual',
      number: '01',
      title: 'Individual Area',
      opener: 'For you, as a person.',
      guide: 'Wondering which one fits? **Coaching** suits you when you want to move toward a goal. **Counseling** suits you when you need room to sort through what you’re carrying. **Hypnotherapy** suits you when a pattern keeps coming back even though you understand it. All three are non-clinical.',
      services: [
        {
          id: 'life-coaching',
          title: 'Life Coaching',
          opener: 'For when you know something has to change, and “someday” has gone on long enough.',
          text: 'We get clear on what you actually want, find what keeps pulling you back, and turn it into steps you can keep.',
          points: ['**1-on-1 sessions** with a clear goal from the first meeting', '**Honest accountability** between sessions', '**Tools you keep** long after we finish'],
          outcome: 'You walk away with **clarity on your direction** and **habits that hold**, not just a good conversation.',
          form: { open: 'consult', area: 'Life coaching' },
        },
        {
          id: 'counseling',
          title: 'Counseling',
          opener: 'For when you need a safe space to think out loud and be heard without judgement.',
          text: 'Supportive, confidential conversations to help you sort through stress, relationships and life transitions, and decide your next step with a calmer mind.',
          points: ['**A space to be heard** without being judged or rushed', '**Practical perspective** grounded in coaching and NLP', '**A clear next step** at the end of every session'],
          note: 'This counseling is **non-clinical**. It is not a replacement for a psychologist or psychiatrist. If what you’re facing needs clinical care, I will help you find the right professional.',
          form: { open: 'consult', area: 'Counseling' },
        },
        {
          id: 'hypnotherapy',
          title: 'Hypnotherapy Session',
          opener: 'For patterns that logic alone hasn’t been able to change.',
          text: 'As a Certified Hypnotherapist (CHt), I guide you into a calm, focused state where we work on what sits underneath: limiting beliefs, unhelpful habits and emotional reactions you’re ready to let go of.',
          points: ['**You stay aware and in control** the whole time', '**Focused on one pattern** you want to change', '**Combined with NLP techniques** so the change carries into daily life'],
          outcome: 'We work toward **a calmer response** to an old trigger, at a pace that feels safe for you.',
          form: { open: 'consult', area: 'Hypnotherapy' },
        },
      ],
    },
    {
      id: 'business',
      number: '02',
      title: 'Business Area',
      opener: 'For your company, and the people who lead it.',
      guide: 'These are ways to work **with me directly**, as your coach, consultant or advisor. When your whole organisation needs a structured programme with a team behind it, we run it as an engagement with **Satori Triveka**, the firm I founded.',
      services: [
        {
          id: 'business-coaching',
          title: 'Business Coaching',
          opener: 'For founders, CEOs and leaders who want to change how they decide, lead and work.',
          text: '1-on-1 coaching built around your real decisions, your real team and your real numbers.',
          points: ['**8 to 16 sessions**, renewable', '**Measurable goals** agreed at the start', '**Accountability** that keeps you moving between sessions'],
          outcome: 'You walk away **leading with more clarity** and **deciding faster**, with less second-guessing.',
          form: { open: 'consult', area: 'Business coaching' },
        },
        {
          id: 'business-consulting',
          title: 'Business Consulting',
          opener: 'For teams that need clear answers in one specific area.',
          text: 'You choose the area. I bring 20+ years of systems architecture and software experience, plus a close read of how your people actually work.',
          points: [],
          areas: ['Software and system architecture', 'ERP', 'Software delivery and QA', 'Data and KPI dashboards', 'Team performance', 'AI enablement', 'Digital marketing', 'Content distribution'],
          outcome: 'You walk away with **decisions that are on track from the start** and **documents your team can use right away**.',
          form: { open: 'consult', area: 'Business consulting' },
        },
        {
          id: 'advisory',
          title: 'Advisory (Fractional CEO)',
          opener: 'For founders who want a C-level advisor at their side, without a full-time hire.',
          text: 'I sit beside the CEO as an advisor, the way a Fractional CEO does. I take a helicopter view across every department, then go deep into the data and the human behaviour behind it.',
          points: ['**About 4 hours a week**, plus online communication', '**A view across all departments**, not just one', '**Decisions backed by data** and a clear read of your people'],
          note: '**What to expect:** this is an advisory role. I don’t run the company or take over day-to-day operational decisions. I give about 4 hours a week, plus online communication, to look across your departments, read the data and the people, and challenge your thinking on the decisions that matter. You and your team keep the final call and the execution.',
          outcome: 'You walk away with **a sparring partner at the top** and **a business that runs with more clarity**.',
          form: { open: 'consult', area: 'Advisory (Fractional CEO)' },
        },
        {
          id: 'corporate-training',
          title: 'Corporate Training',
          opener: 'For teams that need to think and work better, together.',
          text: 'In-house, interactive workshops built around your company’s real cases, not generic slides.',
          points: ['**Five topics:** Productivity Hack, Growth Mindset, Problem Solving, Creativity Mindset and Leadership', '**Interactive**, built on your own cases', '**In person or online**, for the whole team'],
          outcome: 'Your team walks away with **a shared language** and **habits they actually use** the next working day.',
          form: { open: 'speak', format: 'Corporate training' },
        },
      ],
    },
  ] satisfies Area[],
  close: {
    heading: 'Not sure which *one fits?*',
    opener: 'Tell me where you’re stuck. We’ll find the right starting point together.',
    button: 'Let’s Talk',
    whatsapp: 'Share your challenge on WhatsApp',
    message: 'Hi Sunil, I found you through the How Can I Help page. Here is what I’m stuck on:',
  },
  /** small words around the page */
  ui: {
    eyebrow: 'Sunil Tolani',
    pathsLabel: 'Where to start',
    areasLabel: 'Areas I help with',
    startWith: 'Start with',
    breadcrumb: 'How Can I Help',
    servicesBy: 'Services by',
  },
}
export type HelpCopy = typeof HELP_EN
/** The How Can I Help copy in the language of the page being built. */
export const HELP = localized<HelpCopy>({ en: HELP_EN, id: HELP_ID })

const wa = (number: string, text: string) => `https://wa.me/${encodeURIComponent(number)}?text=${encodeURIComponent(text)}`

/** What search engines read: the page, and each service as an offer by Sunil. */
function data(c: SiteContent): object {
  const url = `${SITE_URL}${local(HELP_PATH)}`
  const person = { '@id': `${SITE_URL}/#person` }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: HELP.title, description: HELP.description, inLanguage: lang(),
        isPartOf: { '@id': `${SITE_URL}/#website` }, about: person, dateModified: c.modified,
        breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.home.name, item: `${SITE_URL}${local('/')}` },
          { '@type': 'ListItem', position: 2, name: HELP.ui.breadcrumb, item: url },
        ] },
      },
      {
        '@type': 'OfferCatalog', '@id': `${url}#services`, name: `${HELP.ui.servicesBy} ${c.home.name}`,
        itemListElement: HELP.areas.map((area) => ({
          '@type': 'OfferCatalog', name: area.title,
          itemListElement: area.services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: plain(`${s.opener} ${s.text}`), url: `${url}#${s.id}`, provider: person },
          })),
        })),
      },
    ],
  }
}

/** Two circles that meet in the middle: the person, the system, and where most challenges live. */
export const lenses = (labels: string[]): Raw => html`<svg class="lens-art" viewBox="0 0 640 360" role="img" aria-label="${labels[0]} ${lang() === 'id' ? 'dan' : 'and'} ${labels[1].toLowerCase()} ${lang() === 'id' ? 'saling beririsan' : 'overlap'}. ${labels[2]}.">
<defs>
<clipPath id="lens-a"><circle cx="250" cy="180" r="150" /></clipPath>
<radialGradient id="lens-glow"><stop offset="0" stop-color="#BDA784" stop-opacity=".55" /><stop offset="1" stop-color="#BDA784" stop-opacity="0" /></radialGradient>
</defs>
<circle class="lens-fill" cx="390" cy="180" r="150" clip-path="url(#lens-a)" />
<circle class="lens-ring lens-1" cx="250" cy="180" r="150" pathLength="1" />
<circle class="lens-ring lens-2" cx="390" cy="180" r="150" pathLength="1" />
<circle class="lens-pulse" cx="320" cy="180" r="70" fill="url(#lens-glow)" />
<g class="lens-orbit"><circle cx="250" cy="30" r="5" /></g>
<g class="lens-orbit lens-orbit-2"><circle cx="390" cy="330" r="5" /></g>
<text class="lens-label" x="170" y="185" text-anchor="middle">${labels[0]}</text>
<text class="lens-label" x="470" y="185" text-anchor="middle">${labels[1]}</text>
<text class="lens-mid" x="320" y="176" text-anchor="middle">${HELP.help.lensMid[0]}</text>
<text class="lens-mid" x="320" y="198" text-anchor="middle">${HELP.help.lensMid[1]}</text>
</svg>`

const service = (s: Service, i: number): Raw => html`<li class="svc" id="${s.id}" data-reveal style="--i:${i}">
<article>
<p class="svc-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
<h3>${s.title}</h3>
<p class="svc-opener"><em>${s.opener}</em></p>
<p class="svc-text">${s.text}</p>
${s.points.length > 0 && html`<ul class="svc-points">
${lines(s.points.map((p) => html`<li>${emphasis(p)}</li>`))}
</ul>`}
${s.areas && html`<p class="svc-label">${HELP.ui.areasLabel}</p>
<ul class="svc-areas">
${lines(s.areas.map((a) => html`<li>${a}</li>`))}
</ul>`}
${s.note && html`<p class="svc-note">${emphasis(s.note)}</p>`}
${s.outcome && html`<p class="svc-outcome">${emphasis(s.outcome)}</p>`}
<a class="svc-go" href="#${s.form.open}" data-open="${s.form.open}"${s.form.area ? html` data-area="${s.form.area}"` : ''}${s.form.format ? html` data-format="${s.form.format}"` : ''}>${HELP.ui.startWith} ${s.title.replace(/ \(.*\)$/, '')}</a>
</article>
</li>`

const area = (a: Area): Raw => html`<section class="area area-${a.id}" id="${a.id}" aria-labelledby="${a.id}-h">
<div class="shell">
<header class="area-head" data-reveal>
<p class="area-num" aria-hidden="true">${a.number}</p>
<h2 id="${a.id}-h">${a.title}</h2>
<p class="area-opener"><em>${a.opener}</em></p>
</header>
${a.guide && html`<p class="area-guide">${emphasis(a.guide)}</p>`}
<ul class="svc-grid svc-${a.services.length}">
${lines(a.services.map(service))}
</ul>
</div>
</section>`

export function renderHelp(content: SiteContent): string {
  const { refer, help, close } = HELP
  const number = content.site.whatsapp
  const marquee = HELP.areas.flatMap((a) => a.services.map((s) => s.title))
  return `<!DOCTYPE html>
${html`<html lang="${lang()}" data-whatsapp="${number}" class="help-page">
${head(content, { title: HELP.title, description: HELP.description, path: HELP_PATH, data: data(content), styles: [BOLD_FONT, '/help.css?v=6'] })}
<body>
${header(content, HELP_PATH)}
<main id="main">
<section class="hh" id="top">
<div class="hh-art" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="shell hh-inner">
<p class="hh-eyebrow">${HELP.ui.eyebrow}</p>
<h1 class="hh-title">${raw(HELP.heroTitle.map((line) => `<span class="line"><span>${emphasis(line).__raw}</span></span>`).join(' '))}</h1>
<p class="hh-line"><em>${HELP.heroLine}</em></p>
<nav class="hh-paths" aria-label="${HELP.ui.pathsLabel}">
${lines(HELP.paths.map((p, i) => html`<a class="hh-path" href="${p.href}"><span class="hh-path-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="hh-path-kicker">${p.kicker}</span><b>${p.title}</b><span class="hh-path-text">${p.text}</span><span class="hh-path-go">${p.go}</span></a>`))}
</nav>
<p class="hh-more">${HELP.stage.lead} <a href="${HELP.stage.href}">${HELP.stage.go}</a><span aria-hidden="true">·</span>${HELP.referLink.lead} <a href="${HELP.referLink.href}">${HELP.referLink.go}</a></p>
</div>
<div class="hh-scroll" aria-hidden="true"><span></span></div>
</section>

<div class="ticker" aria-hidden="true"><p>${raw(Array.from({ length: 2 }, () => marquee.map((t) => `<span>${t}</span><i>✦</i>`).join('')).join(''))}</p></div>

<section class="lens shell" id="help" aria-labelledby="help-h">
<header class="lens-head" data-reveal>
<h2 id="help-h">${emphasis(help.heading)}</h2>
<p class="lens-opener"><em>${help.opener}</em></p>
<p>${help.text}</p>
</header>
<div class="lens-figure" data-reveal>${lenses(help.lenses)}</div>
</section>

${lines(HELP.areas.map(area))}

${collaboration()}

<section class="refer" id="refer" aria-labelledby="refer-h">
<div class="shell">
<header class="refer-head" data-reveal>
<h2 id="refer-h">${emphasis(refer.heading)}</h2>
<div>
<p class="refer-opener"><em>${refer.opener}</em></p>
<p>${refer.text}</p>
</div>
</header>
<div class="refer-list" data-reveal>
<h3>${refer.listTitle}</h3>
<p>${refer.listText}</p>
</div>
<div class="refer-groups">
${lines(refer.groups.map((g, gi) => html`<div class="refer-group" data-reveal>
<h3>${g.title}</h3>
<ol>
${lines(g.items.map(([lead, rest], i) => html`<li><span class="refer-n" aria-hidden="true">${String(gi * 3 + i + 1).padStart(2, '0')}</span><p><strong>${lead}</strong> ${rest}</p></li>`))}
</ol>
</div>`))}
</div>
<div class="refer-phrases" data-reveal>
<div class="refer-phrases-head">
<h3>${refer.phrasesTitle}</h3>
<p>${refer.phrasesText}</p>
</div>
<ul>
${lines(refer.phrases.map((p, i) => html`<li style="--i:${i}"><svg class="refer-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><q>${p}</q></li>`))}
</ul>
</div>
<div class="refer-how" data-reveal>
<div>
<h3>${refer.howTitle}</h3>
<p>${refer.howText}</p>
</div>
<a class="btn btn-wine" href="${wa(number, refer.message)}" target="_blank" rel="noopener">${refer.button}</a>
</div>
</div>
</section>

<section class="finale" aria-labelledby="close-h">
<div class="shell finale-inner" data-reveal>
<h2 id="close-h">${emphasis(close.heading)}</h2>
<p class="finale-opener"><em>${close.opener}</em></p>
<div class="finale-actions">
<a class="btn btn-wine" href="#consult" data-open="consult">${close.button}</a>
<a class="btn btn-line" href="${wa(number, close.message)}" target="_blank" rel="noopener">${close.whatsapp}</a>
</div>
</div>
</section>
</main>
${footer(content, HELP_PATH)}
${engageDialog(content)}
<script src="/script.js?v=22"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" integrity="sha384-B2WBjDzEjJpYvhmi2UyEn7rektqkf5suS6sNoyyrf0EBAwBHdkiXxIlU0V5Ru2ed" crossorigin="anonymous"></script>
<script src="/smooth.js?v=4"></script>
<script src="/help.js?v=3"></script>
</body>
</html>`.__raw}
`
}
