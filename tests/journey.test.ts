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
    expect(page.match(/\b(19|20)\d\d\b/g)?.filter((y) => y !== '2013' && y !== '2026')).toEqual([])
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
