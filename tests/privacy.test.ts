import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderGallery } from '../src/site/gallery'
import { renderHelp } from '../src/site/help'
import { inLanguage } from '../src/site/id/studio'
import { renderJourney } from '../src/site/journey'
import { renderHome } from '../src/site/page'
import { renderPrivacy } from '../src/site/privacy'
import { llms, sitemap } from '../src/site/seo'

const page = renderPrivacy(seedContent)
const id = inLanguage('id', renderPrivacy)(seedContent)
const renders = [renderHome, renderHelp, renderJourney, renderGallery, renderPrivacy]

describe('Privacy Policy page', () => {
  it('has its own address in both languages, for search engines too', () => {
    expect(page).toContain('<link rel="canonical" href="https://suniltolani.com/privacy-policy" />')
    expect(id).toContain('<link rel="canonical" href="https://suniltolani.com/id/privacy-policy" />')
    expect(id).toContain('<html lang="id"')
    expect(page).toContain('<title>Privacy Policy | Sunil Tolani</title>')
    expect(id).toContain('<title>Kebijakan Privasi | Sunil Tolani</title>')
    const map = sitemap(seedContent)
    expect(map).toContain('<loc>https://suniltolani.com/privacy-policy</loc>')
    expect(map).toContain('<loc>https://suniltolani.com/id/privacy-policy</loc>')
    expect(llms(seedContent)).toContain('https://suniltolani.com/privacy-policy')
  })

  it('says what the site really does, and how to reach Sunil', () => {
    expect(page).toContain('no tracking or visitor statistics tools')
    expect(page).toContain('within 90 days after your program ends')
    expect(page).toContain('href="https://wa.me/6281218182841"')
    expect(page).toContain('+62 812 1818 2841')
    expect(id).toContain('UU No. 27 Tahun 2022')
    expect(readFileSync('src/assessment/agreement.ts', 'utf8')).toContain('dalam waktu 90 hari setelah program berakhir')
  })

  it('loads only files that exist', () => {
    const wanted = [...page.matchAll(/(?:src|href)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((u) => u.startsWith('/') && !u.startsWith('//'))
      .map((u) => u.split(/[?#]/)[0].replace(/^\//, ''))
      .filter((u) => u && !['llms.txt', 'how-can-i-help', 'my-journey', 'gallery', 'privacy-policy', 'id', 'id/how-can-i-help', 'id/my-journey', 'id/gallery', 'id/privacy-policy'].includes(u))
    expect(wanted).toContain('privacy.css')
    expect(wanted.filter((u) => !existsSync(`public/${u}`))).toEqual([])
  })

  it('uses no long dashes', () => {
    for (const file of ['src/site/privacy.ts', 'src/site/sections/legal.ts']) expect(readFileSync(file, 'utf8')).not.toMatch(/[—–]/)
  })
})

describe('the bottom of every page', () => {
  it('carries the copyright, the privacy policy and the cookie settings, in the page language', () => {
    for (const render of renders) {
      const en = render(seedContent)
      const ind = inLanguage('id', render)(seedContent)
      expect(en).toContain('&copy; <span id="year">2026</span> Sunil Tolani. All rights reserved.')
      expect(en).toContain('<a href="/privacy-policy">Privacy Policy</a>')
      expect(en).toContain('data-consent-open>Cookie settings</button>')
      expect(ind).toContain('Sunil Tolani. Hak cipta dilindungi.')
      expect(ind).toContain('<a href="/id/privacy-policy">Kebijakan Privasi</a>')
      expect(ind).toContain('data-consent-open>Pengaturan cookie</button>')
    }
  })

  it('asks about cookies once, from a hidden banner the script shows', () => {
    for (const render of renders) {
      const en = render(seedContent)
      expect(en.match(/id="consent"/g)).toHaveLength(1)
      expect(en).toContain('aria-label="Cookie choice" hidden>')
      expect(en).toContain('data-consent="essential">Essentials only</button>')
      expect(en).toContain('data-consent="all">Accept</button>')
    }
    const script = readFileSync('public/script.js', 'utf8')
    expect(script).toContain('const CONSENT_KEY = "suniltolani-consent"')
    expect(script).toContain('else consentBanner.hidden = false')
  })
})

describe('search engines', () => {
  it('can be given a Google verification code without a code change', () => {
    expect(renderHome(seedContent)).not.toContain('google-site-verification')
    process.env.GOOGLE_SITE_VERIFICATION = 'abc123'
    try {
      expect(renderHome(seedContent)).toContain('<meta name="google-site-verification" content="abc123" />')
    } finally {
      delete process.env.GOOGLE_SITE_VERIFICATION
    }
  })

  it('get a lastmod that follows the newest change to each page', () => {
    const later = { ...seedContent, modified: '2027-01-05' }
    expect(sitemap(seedContent)).toContain('<lastmod>2026-12-13</lastmod>')
    expect(sitemap(later)).not.toContain('<lastmod>2026-12-13</lastmod>')
  })
})
