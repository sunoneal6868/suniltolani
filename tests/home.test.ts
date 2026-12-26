import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderJourney } from '../src/site/journey'
import { inLanguage } from '../src/site/id/studio'
import { renderHome } from '../src/site/page'

const page = renderHome(seedContent)
const section = (id: string) => {
  const at = page.indexOf(`id="${id}"`)
  return page.slice(at, page.indexOf('</section>', at))
}

describe('the calm home page', () => {
  it('reads in the order of the brief', () => {
    const order = ['id="top"', 'id="situations"', 'id="experience"', 'id="voices"', 'id="books"', 'id="profile"', 'id="speaking"', 'id="work"']
    const at = order.map((id) => page.indexOf(id))
    for (const i of at) expect(i).toBeGreaterThan(0)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('opens calmly: one line, his portrait and one button, with no achievements on the first screen', () => {
    const hero = section('top')
    expect(hero).toContain('Sunil Tolani · The Clarity Architect')
    expect(hero).toContain('<h1><span class="f-line">Slow down.</span> <em><span class="f-line">See clearly.</span> <span class="f-line">Then decide.</span></em></h1>')
    expect(hero).toContain('href="#situations">Find the right support</a>')
    expect(hero.match(/<a /g)).toHaveLength(1)
    expect(hero.match(/assets\/portrait-cut\.webp/g)).toHaveLength(2)
    for (const loud of ['25+', 'four books', 'BigThinkersID', 'v2-orbits', 'v2-badge']) expect(hero).not.toContain(loud)
    expect(hero.indexOf('<h1>')).toBeLessThan(hero.indexOf('f-photo'))
  })

  it('keeps the top bar to four links and one way to talk, and lists everything else in the footer', () => {
    const bar = page.slice(page.indexOf('<nav id="menu"'), page.indexOf('</nav>', page.indexOf('<nav id="menu"')))
    expect(bar.match(/<a /g)).toHaveLength(5)
    for (const link of ['href="#profile">About</a>', 'href="/how-can-i-help">How I Help</a>', 'href="#books">Ideas</a>', 'href="/my-journey">Journey</a>', 'class="nav-cta">'])
      expect(bar).toContain(link)
    const foot = page.slice(page.indexOf('class="footer-menu"'), page.indexOf('</nav>', page.indexOf('class="footer-menu"')))
    for (const link of ['<a href="#experience">Fields</a>', '<a href="#writing">Writing</a>', '<a href="/gallery">Gallery</a>']) expect(foot).toContain(link)
    // one page, one name: the footer opens with the same four links as the top bar
    const links = (part: string) => part.match(/<a href="[^"]*">[^<]*<\/a>/g)!.slice(0, 4)
    expect(links(foot)).toEqual(links(bar))
  })

  it('lets each situation card fill the form with its sentence and leave the service unchosen', () => {
    const cards = [...section('situations').matchAll(/<a class="v2-sit"([^>]*)>/g)].map((m) => m[1])
    expect(cards).toHaveLength(4)
    for (const card of cards) {
      expect(card).toContain('data-open="consult"')
      expect(card).toMatch(/data-situation="[^"]+"/)
      expect(card).not.toContain('data-area')
    }
    expect(section('situations')).toContain('<q>My team is talented, but we keep revisiting the same decisions.</q>')
  })

  it('shows the person and the system meeting at one question, and links every service on How Can I Help', () => {
    const lenses = section('experience')
    for (const text of ['The person', 'The system', 'What can you change next?', 'See how I can help']) expect(lenses).toContain(text)
    for (const id of ['life-coaching', 'counseling', 'hypnotherapy', 'business-coaching', 'business-consulting', 'advisory', 'corporate-training'])
      expect(lenses).toContain(`href="/how-can-i-help#${id}"`)
  })

  it('quotes Johny Gunawan word for word from the Studio, large, with two more and the LinkedIn link', () => {
    const proof = section('voices')
    const johny = seedContent.testimonials.find((t) => t.name === 'Johny Gunawan')!
    expect(proof).toContain(`<p>&ldquo;${johny.quote}&rdquo;</p>`)
    expect(proof.indexOf('Johny Gunawan')).toBeLessThan(proof.indexOf('v2-proof-side'))
    expect(proof).toContain('Consulting client')
    expect(proof.match(/<figure class="v2-quote/g)).toHaveLength(3)
    expect(proof).toContain(seedContent.links.voices.url)
  })

  it('separates speaking, podcast guesting and BigThinkersID partnerships, with three moments from the room', () => {
    const stage = section('speaking')
    expect(stage).toContain('class="btn btn-wine" href="#speak" data-open="speak">Invite Sunil to speak</a>')
    expect(stage).toContain('data-format="Podcast or media" data-dialog-title="Invite me as a podcast guest"')
    expect(stage).toContain('data-open="collaborate" data-type="BigThinkersID brand partnership">Partner with BigThinkersID</a>')
    expect(stage).toContain('assets/sunil-speaking.webp')
    expect(stage.match(/<li data-reveal/g)).toHaveLength(3)
    expect(section('books')).toContain('assets/bigthinkers-solo.jpg')
    expect(page).toContain('<option>Podcast or media</option>')
    expect(page).toContain('<option>BigThinkersID brand partnership</option>')
  })

  it('keeps the shelf to one book, two essays and one conversation, and sends the rest to My Journey', () => {
    const shelf = section('books')
    expect(shelf).toContain('Udah, Gini Aja!')
    expect(shelf).not.toContain('Udah, Tenang Aja!')
    for (const id of ['book-shelf', 'writing', 'media']) expect(shelf).toContain(`id="${id}"`)
    expect(shelf.slice(shelf.indexOf('id="writing"'), shelf.indexOf('id="media"')).match(/class="v2-row"/g)).toHaveLength(2)
    expect(shelf.slice(shelf.indexOf('id="media"')).match(/class="v2-row"/g)).toHaveLength(1)
    expect(shelf).toContain('href="/my-journey#more">All books, conversations and ventures</a>')
  })

  it('introduces him in the first person, with three facts and the way to the full story', () => {
    const along = section('profile')
    expect(along).toContain('<p>I’ve spent over 25 years building software, systems and businesses.')
    expect(along).toContain('Satori Triveka, the firm I founded.')
    for (const fact of ['<b>25+</b>', '<b>4</b>', '<b>2013</b>']) expect(along).toContain(fact)
    expect(along).toContain('href="/my-journey">Read my journey</a>')
    expect(along).toContain('href="/gallery">See the gallery</a>')
    for (const moved of ['id="ventures"', 'As covered in', seedContent.profile.certifications]) expect(page).not.toContain(moved)
  })

  it('closes with one main button and two quiet links', () => {
    const close = section('work')
    expect(close.match(/class="btn /g)).toHaveLength(1)
    expect(close).toContain('data-open="consult">Tell me what’s going on</a>')
    expect(close).toContain('data-open="speak">Invite me to speak</a>')
    expect(close).toContain('data-open="collaborate">Propose a collaboration</a>')
  })

  it('keeps every menu link pointing at something, with the ventures on My Journey', () => {
    for (const item of seedContent.navigation.items.filter((i) => i.href.startsWith('#') && i.href !== '#ventures'))
      expect(page, item.href).toContain(`id="${item.href.slice(1)}"`)
    expect(page).toContain('<a href="/my-journey#ventures">Ventures</a>')
    expect(renderJourney(seedContent)).toContain('id="ventures"')
  })

  it('asks what is happening first and says WhatsApp opens a draft to review', () => {
    const consult = page.slice(page.indexOf('id="form-consult"'), page.indexOf('</form>', page.indexOf('id="form-consult"')))
    expect(consult.indexOf('What’s happening right now?')).toBeLessThan(consult.indexOf('Your name'))
    expect(page).toContain('This opens WhatsApp with your message as a draft. You can read and edit it there before you send it.')
  })

  it('has no scroll-driven motion, word-by-word headlines or long dashes', () => {
    expect(page).not.toContain('lenis')
    expect(page).not.toContain('motion.js')
    expect(page).not.toContain('smooth.js')
    expect(page).not.toContain('data-scramble')
    expect(page).not.toContain('class="line"')
    const own = readFileSync('src/site/home.ts', 'utf8') + readFileSync('public/home.css', 'utf8') + readFileSync('public/calm.css', 'utf8')
    expect(own).not.toContain('—')
    const css = readFileSync('public/home.css', 'utf8')
    expect(css).toContain('prefers-reduced-motion: reduce')
    expect(css).not.toMatch(/parallax|scroll-snap|position: sticky/)
  })

  it('shows the media, essay, press and venture links, here and on My Journey, as rows with an icon and an arrow', () => {
    const journey = renderJourney(seedContent)
    const shelf = section('books') + journey.slice(journey.indexOf('id="more"'))
    for (const id of ['media', 'writing', 'ventures']) {
      const part = shelf.slice(shelf.indexOf(`id="${id}"`))
      expect(part.slice(0, part.indexOf('</ul>'))).toContain('class="v2-row"')
    }
    const rows = shelf.match(/<a class="v2-row"[\s\S]*?<\/a>/g) ?? []
    expect(rows.length).toBeGreaterThan(5)
    for (const row of rows) {
      expect(row).toContain('class="v2-chip"')
      expect(row).toContain('class="v2-out"')
      expect(row).toContain('target="_blank"')
      expect(row).toContain('(opens in a new tab)')
    }
  })

  it('moves nothing on its own except one slow breath, which stops for reduced motion', () => {
    for (const busy of ['v2-kinetic', 'v2-ribbon', 'v2-ticker', 'v2-orbits', 'v2-badge']) expect(page).not.toContain(busy)
    expect(page.match(/class="c-breath"/g)).toHaveLength(1)
    const css = readFileSync('public/calm.css', 'utf8')
    expect(css.match(/animation: c-/g)).toHaveLength(1)
    expect(css).toContain('.home-calm .lens-pulse, .home-calm .lens-orbit { animation: none; }')
    const calm = css.slice(css.indexOf('prefers-reduced-motion: reduce'))
    expect(calm).toContain('.c-breath { animation: none;')
    expect(page).toContain('class="home-v2 home-calm"')
    expect(page).toContain('calm.css?v=6')
  })

  it('shows every photo of Sunil in studio black and white that turns to colour on hover, focus or tap, and leaves book covers alone', () => {
    const css = readFileSync('public/calm.css', 'utf8')
    const bw = css.slice(css.indexOf('/* Studio black and white'))
    expect(bw).toContain('--bw: grayscale(1)')
    for (const frame of ['.v2-hero-photo', '.v2-stage-photo', '.v2-room figure', '.v2-feature-moment', '.v2-media-photo', '.v2-about-photo']) expect(bw).toContain(frame)
    expect(bw).not.toContain('v2-cover')
    expect(bw).toContain(':hover img { filter: none; }')
    expect(bw).toContain('.in-colour')
    expect(bw.slice(bw.indexOf('prefers-reduced-motion: reduce'))).toContain('--bw-ease: 0ms')
    expect(readFileSync('public/home.js', 'utf8')).toContain('classList.toggle("in-colour")')
    expect(page).toContain('home.js?v=4')
  })

  it('shows a photo uploaded in the Studio as it is, without the cut-out', () => {
    const content = structuredClone(seedContent)
    content.home.portrait = { url: '/media/new.jpg', width: 800, height: 900, alt: 'New photo' }
    const own = renderHome(content)
    expect(own).toContain('<figure class="f-photo f-whole"><img class="f-bw" src="/media/new.jpg" alt="New photo"')
    expect(own).not.toContain('portrait-cut.webp')
  })

  it('clears the fog only for people who allow motion', () => {
    const css = readFileSync('public/clear.css', 'utf8')
    const at = css.indexOf('@media (prefers-reduced-motion: no-preference)')
    expect(css.slice(0, at)).not.toContain('animation:')
    expect(css.slice(at)).toContain('.f-photo { animation: f-focus')
    expect(page).toContain('clear.css?v=1')
  })

  it('shows the headline, opening line and bio the owner wrote, in each language', () => {
    const content = structuredClone(seedContent)
    content.home.opening = { english: { title: 'One. *Two, three.* Four <b>', body: 'Body EN' }, indonesian: { title: 'Satu. *Dua.*', body: 'Isi ID' } }
    content.profile.about = { english: { heading: 'About *me*', bio: 'First.\n\nSecond.' }, indonesian: { heading: 'Tentang *saya*', bio: 'Pertama.' } }
    const en = renderHome(content)
    expect(en).toContain('<span class="f-line">One.</span> <em><span class="f-line">Two,</span> <span class="f-line">three.</span></em> <span class="f-line">Four &lt;b&gt;</span></h1>')
    for (const text of ['Body EN', 'About <em>me</em>', '<p>First.</p>', '<p>Second.</p>']) expect(en).toContain(text)
    const id = inLanguage('id', renderHome)(content)
    for (const text of ['<span class="f-line">Satu.</span> <em>', 'Isi ID', 'Tentang <em>saya</em>', '<p>Pertama.</p>']) expect(id).toContain(text)
    expect(id).not.toContain('Body EN')
  })

  it('falls back to the known words when a field is empty', () => {
    const content = structuredClone(seedContent)
    content.home.opening = { english: { title: '', body: '' }, indonesian: { title: '', body: '' } }
    content.profile.about = { english: { heading: '', bio: '' }, indonesian: { heading: '', bio: '' } }
    expect(renderHome(content)).toBe(renderHome(seedContent))
  })
})
