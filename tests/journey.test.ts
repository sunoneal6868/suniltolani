import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { JOURNEY, renderJourney } from '../src/site/journey'
import { renderHelp } from '../src/site/help'
import { renderHome } from '../src/site/page'
import { llms, sitemap } from '../src/site/seo'

describe('My Journey page', () => {
  const page = renderJourney(seedContent)

  it('has every local file it asks for', () => {
    const wanted = [...page.matchAll(/(?:src|href)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((u) => u.startsWith('/') && !u.startsWith('//'))
      .map((u) => u.split(/[?#]/)[0].replace(/^\//, ''))
      .filter((u) => u && !['llms.txt', 'how-can-i-help', 'my-journey', 'id', 'id/how-can-i-help', 'id/my-journey', 'gallery', 'id/gallery', 'privacy-policy', 'id/privacy-policy'].includes(u))
    expect(wanted).toContain('journey.css')
    expect(wanted).toContain('home.css')
    expect(wanted.filter((u) => !existsSync(`public/${u}`))).toEqual([])
  })

  it('tells the road in order, with the 2013 turning point between the technology leader and the coach', () => {
    const order = ['The builder', 'The technology leader', 'The turning point', 'The coach', 'The author and speaker', 'The host', 'The founder', 'Today', 'What I', 'Certifications', 'Where are you on']
    const road = page.slice(page.indexOf('id="road"'))
    const at = order.map((w) => road.indexOf(w))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    // the books below the road carry their own dates from the Studio
    expect(page.slice(0, page.indexOf('id="more"')).match(/\b(19|20)\d\d\b/g)?.filter((y) => y !== '2013' && y !== '2026')).toEqual([])
  })

  it('holds everything the home page leaves out: all books, ventures, conversations and press', () => {
    const more = page.slice(page.indexOf('id="more"'), page.indexOf('id="certifications"'))
    for (const book of seedContent.books) expect(more).toContain(book.title)
    for (const v of seedContent.ventures) expect(more).toContain(`<b>${v.name}</b>`)
    for (const p of seedContent.press) expect(more).toContain(p.title)
    for (const text of ['id="ventures"', 'BigThinkersID', 'Mindset Merdeka', 'Interviews', 'As covered in']) expect(more).toContain(text)
  })

  it('shares the calm look and lets a tap bring its photos to colour', () => {
    expect(page).toContain('class="home-v2 home-calm journey-page"')
    expect(page).toContain('home.js?v=4')
    expect(readFileSync('public/home.js', 'utf8')).toContain('.j-photo')
    for (const busy of ['v2-ticker', 'v2-orbits', 'j-seal']) expect(page).not.toContain(busy)
  })

  it('names the stages without a count, keeps counseling non-clinical, and shows no prices or long dashes', () => {
    expect(page).toContain('I have spoken on many stages, from Xpreneur Summit and IDMC to AI Boss Camp.')
    expect(page).toContain('Profilsemesta, based on Vedic astrology')
    expect(page).toContain('Non-clinical counseling')
    expect(page).toContain('Advisory as a Fractional CEO')
    for (const c of JOURNEY.certs.items) expect(page).toContain(c)
    expect(page).not.toMatch(/Rp ?\d|IDR|\$\d|—/)
  })

  it('marks itself in the menu and opens the form or How Can I Help from the closing panel', () => {
    expect(page).toContain('<a href="/my-journey" aria-current="page">My Journey</a>')
    expect(page).toContain('<a class="btn btn-paper" href="#consult" data-open="consult">Tell me what’s going on</a>')
    expect(page).toContain('<a href="/how-can-i-help">See how I can help</a>')
  })

  it('fills the road on scroll only for people who allow motion', () => {
    const css = readFileSync('public/journey.css', 'utf8')
    const at = css.indexOf('prefers-reduced-motion: no-preference')
    expect(css.slice(0, at)).not.toContain('animation:')
    expect(css.match(/animation: /g)).toHaveLength(1)
    expect(css.slice(at)).toContain('.j-steps::after { animation: j-fill')
  })
})

describe('Links to My Journey', () => {
  it('sits in the menu on every page and closes the home page\'s along-the-way block', () => {
    const home = renderHome(seedContent)
    expect(home).toContain('<a href="/my-journey">My Journey</a>')
    expect(renderHelp(seedContent)).toContain('<a href="/my-journey">My Journey</a>')
    expect(home).toContain('<a class="v2-text-link" href="/my-journey">Read my journey</a>')
  })

  it('is in the sitemap and the summary for assistants', () => {
    expect(sitemap(seedContent)).toContain('<loc>https://suniltolani.com/my-journey</loc>')
    expect(llms(seedContent)).toContain('[My Journey](https://suniltolani.com/my-journey)')
  })
})
