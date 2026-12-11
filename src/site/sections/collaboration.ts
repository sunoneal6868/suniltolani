import { emphasis, html, lines, type Raw } from '../html'

/**
 * Collaboration: invitations to speak, or to be a guest on someone's podcast.
 * Shown on the home page and on the How Can I Help page. Its words live here, in code,
 * as asked for by Sunil on 11 December 2026. *words* are italic and **words** are bold.
 */
export const COLLABORATION = {
  eyebrow: 'Collaboration',
  heading: 'Let’s make *something together.*',
  opener: 'Bring me to your stage, or to your microphone.',
  invitations: [
    {
      id: 'invite-speaker',
      kind: 'On your stage',
      title: 'Invite as a Speaker',
      text: 'Keynotes, workshops and panels for companies, schools and communities. I speak about what I practise every week: how people think, how teams grow, and how to use AI at work without losing the human side.',
      topics: ['Mindset and self-leadership', 'Leadership and team growth', 'Problem solving', 'AI at work'],
      formats: '**Keynote, workshop, panel or corporate training**, in person or online.',
      button: 'Invite me to speak',
      format: 'Keynote',
      art: 'stage',
      dialog: undefined,
    },
    {
      id: 'invite-guest',
      kind: 'On your show',
      title: 'Invite as a Podcast Guest',
      text: 'Have me as a guest on your podcast, YouTube channel or live interview. I bring real stories from coaching rooms and boardrooms, and ideas your listeners can use the same day.',
      topics: ['Mindset and clarity', 'Entrepreneurship', 'Conscious living', 'Leadership in the age of AI'],
      formats: '**Podcast, YouTube, live or radio interview**, recorded in person or online.',
      button: 'Invite me as a guest',
      format: 'Podcast or media',
      art: 'mic',
      dialog: {
        title: 'Invite me as a podcast guest',
        subtitle: 'Share your show, the date and what your listeners care about.',
        header: 'PODCAST GUEST INVITATION',
        opening: 'saya ingin mengundang Anda menjadi tamu di podcast kami. Berikut detailnya:',
      },
    },
  ],
} as const

/** A spotlight falling on a stage. */
const stage = html`<svg class="collab-art" viewBox="0 0 120 120" aria-hidden="true">
<path class="collab-beam" d="M60 8 L28 92 L92 92 Z" />
<path class="collab-stroke" d="M60 8 L28 92 M60 8 L92 92" pathLength="1" />
<ellipse class="collab-stroke" cx="60" cy="92" rx="32" ry="8" pathLength="1" />
<path class="collab-stroke" d="M14 106 H106" pathLength="1" />
<circle class="collab-dot" cx="60" cy="8" r="4" />
</svg>`

/** A microphone with sound moving out from it. */
const mic = html`<svg class="collab-art" viewBox="0 0 120 120" aria-hidden="true">
<rect class="collab-stroke" x="47" y="14" width="26" height="46" rx="13" pathLength="1" />
<path class="collab-stroke" d="M36 50 a24 24 0 0 0 48 0 M60 74 V96 M44 100 H76" pathLength="1" />
<path class="collab-wave" d="M92 30 q10 18 0 36" />
<path class="collab-wave collab-wave-2" d="M100 22 q16 26 0 52" />
<path class="collab-wave" d="M28 30 q-10 18 0 36" />
<path class="collab-wave collab-wave-2" d="M20 22 q-16 26 0 52" />
</svg>`

export function collaboration(): Raw {
  const c = COLLABORATION
  return html`<section class="collab" id="collaboration" aria-labelledby="collab-h">
<div class="shell">
<header class="collab-head" data-reveal>
<p class="collab-eyebrow">${c.eyebrow}</p>
<h2 id="collab-h">${emphasis(c.heading)}</h2>
<p class="collab-opener"><em>${c.opener}</em></p>
</header>
<ul class="collab-grid">
${lines(c.invitations.map((v, i) => html`<li class="collab-card" id="${v.id}" data-reveal style="--i:${i}">
<article>
${v.art === 'stage' ? stage : mic}
<p class="collab-kind">${v.kind}</p>
<h3>${v.title}</h3>
<p class="collab-text">${v.text}</p>
<p class="collab-label">Topics I often bring</p>
<ul class="collab-topics">
${lines(v.topics.map((t) => html`<li>${t}</li>`))}
</ul>
<p class="collab-formats">${emphasis(v.formats)}</p>
<a class="btn btn-wine" href="#speak" data-open="speak" data-format="${v.format}"${v.dialog ? html` data-dialog-title="${v.dialog.title}" data-dialog-subtitle="${v.dialog.subtitle}" data-message-header="${v.dialog.header}" data-message-opening="${v.dialog.opening}"` : ''}>${v.button}</a>
</article>
</li>`))}
</ul>
</div>
</section>`
}
