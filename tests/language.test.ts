import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderHelp } from '../src/site/help'
import { inLanguage } from '../src/site/id/studio'
import { renderJourney } from '../src/site/journey'
import { renderHome } from '../src/site/page'
import { sitemap } from '../src/site/seo'

const home = inLanguage('id', renderHome)(seedContent)
const help = inLanguage('id', renderHelp)(seedContent)
const journey = inLanguage('id', renderJourney)(seedContent)
const english = { home: renderHome(seedContent), help: renderHelp(seedContent), journey: renderJourney(seedContent) }

describe('the Indonesian pages', () => {
  it('say they are Indonesian and point search engines to both versions', () => {
    for (const [page, path] of [[home, '/id'], [help, '/id/how-can-i-help'], [journey, '/id/my-journey']]) {
      expect(page).toContain('<html lang="id"')
      expect(page).toContain(`<link rel="canonical" href="https://suniltolani.com${path}" />`)
      expect(page).toContain(`<link rel="alternate" hreflang="id" href="https://suniltolani.com${path}" />`)
      expect(page).toContain('<meta property="og:locale" content="id_ID" />')
    }
    expect(home).toContain('<link rel="alternate" hreflang="en" href="https://suniltolani.com/" />')
    expect(help).toContain('<link rel="alternate" hreflang="x-default" href="https://suniltolani.com/how-can-i-help" />')
  })

  it('are written in Indonesian, with Anda for the reader', () => {
    expect(home).toContain('<h1 class="f-long"><span class="f-line">Pelan dulu.</span> <em><span class="f-line">Lihat dengan jernih,</span> <span class="f-line">lalu putuskan.</span></em></h1>')
    expect(help).toContain('Apa yang bisa')
    expect(help).toContain('Fractional CEO')
    expect(journey).toContain('<span class="j-nowrap">Dua puluh lima</span>')
    expect(journey).toContain('2013')
  })

  it('keep their links inside the Indonesian site', () => {
    expect(home).toContain('href="/id/how-can-i-help#life-coaching"')
    expect(home).toContain('href="/id/my-journey">Baca perjalanan saya</a>')
    expect(help).toContain('href="/id#profile"')
    expect(help).toContain('<a href="/id/how-can-i-help" aria-current="page">Cara Saya Membantu</a>')
    expect(journey).toContain('<a href="/id/how-can-i-help">Lihat cara saya membantu</a>')
  })

  it('show photos from the root, so they load under /id too', () => {
    expect(journey).toContain('src="/assets/sunil-speaking.webp"')
    expect(journey).not.toMatch(/src="assets\//)
  })

  it('translate the Studio words they know, and show new ones as written', () => {
    expect(journey).toContain('Diliput oleh')
    expect(home).toContain('Mari bicara')
    const changed = structuredClone(seedContent)
    changed.mediaPage.pressHeading = 'Featured in'
    expect(inLanguage('id', renderJourney)(changed)).toContain('Featured in')
  })

  it('quote testimonials in their own words', () => {
    expect(home).toContain(seedContent.testimonials[0].quote)
  })

  it('keep the form working: English names and values, Indonesian labels for the WhatsApp message', () => {
    expect(home).toContain('name="Situation" data-label="Apa yang sedang terjadi saat ini?"')
    expect(home).toContain('<option value="Hypnotherapy">Hipnoterapi</option>')
    expect(home).toContain('data-header="PERMINTAAN KONSULTASI"')
    expect(help).toContain('data-area="Counseling"')
  })

  it('use no long dashes', () => {
    for (const file of ['src/site/id/home.ts', 'src/site/id/help.ts', 'src/site/id/journey.ts', 'src/site/id/studio.ts', 'src/site/sections/engage.ts'])
      expect(readFileSync(file, 'utf8')).not.toMatch(/[—–]/)
  })
})

describe('EN | ID', () => {
  it('sits in the top bar of every page, marking the language you are reading', () => {
    expect(english.home).toContain('<a href="/" hreflang="en" lang="en" data-lang="en" aria-current="true">EN</a>')
    expect(english.home).toContain('<a href="/id" hreflang="id" lang="id" data-lang="id">ID</a>')
    expect(home).toContain('<a href="/id" hreflang="id" lang="id" data-lang="id" aria-current="true">ID</a>')
    expect(english.help).toContain('<a href="/id/how-can-i-help" hreflang="id" lang="id" data-lang="id">ID</a>')
    expect(journey).toContain('<a href="/my-journey" hreflang="en" lang="en" data-lang="en">EN</a>')
  })

  it('leaves the English pages at their addresses', () => {
    expect(english.home).toContain('<html lang="en"')
    expect(english.help).toContain('<link rel="canonical" href="https://suniltolani.com/how-can-i-help" />')
  })

  it('is remembered by the script for the next visit', () => {
    const script = readFileSync('public/script.js', 'utf8')
    expect(script).toContain('localStorage.setItem(LANG_KEY')
    expect(script).toContain('dataset.label')
  })

  it('lists every page in both languages in the sitemap', () => {
    const map = sitemap(seedContent)
    for (const path of ['/', '/id', '/how-can-i-help', '/id/how-can-i-help', '/my-journey', '/id/my-journey', '/gallery', '/id/gallery', '/privacy-policy', '/id/privacy-policy'])
      expect(map).toContain(`<loc>https://suniltolani.com${path}</loc>`)
  })
})
