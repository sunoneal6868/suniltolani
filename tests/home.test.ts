import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderHome } from '../src/site/page'

const page = renderHome(seedContent)
const section = (id: string) => {
  const at = page.indexOf(`id="${id}"`)
  return page.slice(at, page.indexOf('</section>', at))
}

describe('the redesigned home page', () => {
  it('reads in the order of the brief', () => {
    const order = ['id="top"', 'id="situations"', 'id="experience"', 'id="voices"', 'id="speaking"', 'id="books"', 'id="work"']
    const at = order.map((id) => page.indexOf(id))
    for (const i of at) expect(i).toBeGreaterThan(0)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('opens with why to talk to Sunil, his proof line and two ways in, without the speaking badge', () => {
    const hero = section('top')
    expect(hero).toContain('Sunil Tolani · The Clarity Architect')
    expect(hero).toContain('<h1>See what’s keeping you stuck. <em>Decide what to do next.</em></h1>')
    expect(hero).toContain('<span>25+ years of experience</span>')
    expect(hero).toContain('<span>Author of four books</span>')
    expect(hero).toContain('<span>Co-founder and host of BigThinkersID</span>')
    expect(hero).toContain('href="#situations">Find the right support</a>')
    expect(hero).toContain('data-open="speak">Invite me to speak</a>')
    expect(hero).toContain('assets/portrait.jpg')
    expect(hero).not.toContain('class="badge"')
    expect(hero.indexOf('<h1>')).toBeLessThan(hero.indexOf('v2-hero-photo'))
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

  it('separates speaking, podcast guesting and BigThinkersID partnerships', () => {
    const stage = section('speaking')
    expect(stage).toContain('class="btn btn-wine" href="#speak" data-open="speak">Invite Sunil to speak</a>')
    expect(stage).toContain('data-format="Podcast or media" data-dialog-title="Invite me as a podcast guest"')
    expect(stage).toContain('data-open="collaborate" data-type="BigThinkersID brand partnership">Partner with BigThinkersID</a>')
    expect(stage).toContain('assets/sunil-speaking.webp')
    expect(section('books')).toContain('assets/bigthinkers-solo.jpg')
    expect(page).toContain('<option>Podcast or media</option>')
    expect(page).toContain('<option>BigThinkersID brand partnership</option>')
  })

  it('puts Udah, Gini Aja! first and keeps the profile, certifications, press and ventures under the shelf', () => {
    const shelf = section('books')
    expect(shelf.indexOf('Udah, Gini Aja!')).toBeLessThan(shelf.indexOf('Udah, Tenang Aja!'))
    for (const id of ['book-shelf', 'writing', 'media', 'profile', 'ventures']) expect(shelf).toContain(`id="${id}"`)
    expect(shelf).toContain(seedContent.profile.certifications)
    for (const name of ['Satori Triveka', 'Sukha Tumuwuh', 'KinerjaTim', 'Media Indonesia']) expect(shelf).toContain(name)
    for (const label of ['Explore the books', 'Read the essays', 'Watch BigThinkersID', 'Listen to Mindset Merdeka']) expect(shelf).toContain(label)
  })

  it('closes with one main button and two quiet links', () => {
    const close = section('work')
    expect(close.match(/class="btn /g)).toHaveLength(1)
    expect(close).toContain('data-open="consult">Tell me what’s going on</a>')
    expect(close).toContain('data-open="speak">Invite me to speak</a>')
    expect(close).toContain('data-open="collaborate">Propose a collaboration</a>')
  })

  it('keeps every menu link pointing at something on the page', () => {
    for (const item of seedContent.navigation.items.filter((i) => i.href.startsWith('#')))
      expect(page, item.href).toContain(`id="${item.href.slice(1)}"`)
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
    const own = readFileSync('src/site/home.ts', 'utf8') + readFileSync('public/home.css', 'utf8')
    expect(own).not.toContain('—')
    const css = readFileSync('public/home.css', 'utf8')
    expect(css).toContain('prefers-reduced-motion: reduce')
    expect(css).not.toMatch(/parallax|scroll-snap|position: sticky/)
  })

  it('shows the media, essay, press and venture links as rows with an icon and an arrow', () => {
    const shelf = section('books')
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

  it('carries The Clarity Architect and his roles in a moving band that stops for reduced motion', () => {
    const at = page.indexOf('class="v2-kinetic"')
    expect(at).toBeGreaterThan(page.indexOf('id="top"'))
    expect(at).toBeLessThan(page.indexOf('id="situations"'))
    const band = page.slice(at, page.indexOf('</section>', at))
    expect(band).toContain('The Clarity Architect')
    for (const role of ['Life Coach', 'Business Coach', 'AI Enabler', 'Podcast Host']) expect(band).toContain(role)
    expect(band).toContain('class="sr-only"')
    const css = readFileSync('public/home.css', 'utf8')
    const calm = css.slice(css.indexOf('prefers-reduced-motion: reduce'))
    expect(calm).toContain('.v2-ribbon p')
    expect(calm).toContain('.v2-ticker p')
    expect(calm).toContain('.v2-badge')
  })
})
