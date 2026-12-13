import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { JOURNEY, renderJourney } from '../src/site/journey'
import { GALLERY, galleryFiles } from '../src/site/gallery'
import { inLanguage } from '../src/site/id/studio'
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
      .filter((u) => u && !['llms.txt', 'how-can-i-help', 'my-journey', 'id', 'id/how-can-i-help', 'id/my-journey'].includes(u))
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
    // the road itself names no year but 2013; the gallery after it is set out by year
    const told = road.slice(0, road.indexOf('id="gallery"'))
    expect(told.match(/\b(19|20)\d\d\b/g)?.filter((y) => y !== '2013' && y !== '2026')).toEqual([])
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

  it('stops its motion for people who ask for less', () => {
    const css = readFileSync('public/journey.css', 'utf8')
    const reduced = css.slice(css.indexOf('prefers-reduced-motion'))
    for (const rule of ['.j-steps::after', '.j-years::before', '.j-seal', '.j-turn-panel::before']) expect(reduced).toContain(rule)
  })
})

describe('The gallery on My Journey', () => {
  const page = renderJourney(seedContent)
  const id = inLanguage('id', renderJourney)(seedContent)
  const shots = GALLERY.flatMap((g) => g.shots)

  it('sits between the road and what I bring, with every photo it lists', () => {
    expect(page.indexOf('id="road"')).toBeLessThan(page.indexOf('id="gallery"'))
    expect(page.indexOf('id="gallery"')).toBeLessThan(page.indexOf('id="bring"'))
    expect(galleryFiles().filter((f) => !existsSync(`public/${f}`))).toEqual([])
    expect(page.match(/data-shot /g)).toHaveLength(shots.length)
    expect(page).toContain('<script src="/journey.js?v=1"></script>')
  })

  it('goes from the newest year to the oldest, with the undated moments last', () => {
    const years = GALLERY.map((g) => g.year)
    expect(years.at(-1)).toBeNull()
    const dated = years.filter((y): y is string => y !== null)
    expect([...dated].sort().reverse()).toEqual(dated)
    expect(new Set(shots.map((s) => s.file)).size).toBe(shots.length)
  })

  it('gives every photo a description and opens it from the root, in both languages', () => {
    for (const p of [page, id]) {
      expect(p).not.toMatch(/<img src="\/assets\/journey\/[^"]+" alt=""/)
      expect(p).toContain('href="/assets/journey/2018-payoneer-forum-jakarta.webp"')
      expect(p).not.toMatch(/—/)
    }
    expect(page).toContain('Moments <em>on the road</em>')
    expect(id).toContain('Momen <em>di perjalanan</em>')
    expect(id).toContain('Moderator, CEO dan Co-Founder iDAFF, 7 Juli 2018')
    expect(id).toContain('aria-label="Tutup"')
  })
})

describe('Links to My Journey', () => {
  it('sits in the menu on every page and under the home page hero', () => {
    const home = renderHome(seedContent)
    expect(home).toContain('<a href="/my-journey">My Journey</a>')
    expect(renderHelp(seedContent)).toContain('<a href="/my-journey">My Journey</a>')
    expect(home).toContain('<p class="v2-hero-journey">25+ years, from software architecture to the coaching room. <a class="v2-text-link" href="/my-journey">Read my journey</a></p>')
  })

  it('is in the sitemap and the summary for assistants', () => {
    expect(sitemap(seedContent)).toContain('<loc>https://suniltolani.com/my-journey</loc>')
    expect(llms(seedContent)).toContain('[My Journey](https://suniltolani.com/my-journey)')
  })
})
