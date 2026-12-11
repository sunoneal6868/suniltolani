import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderHelp } from '../src/site/help'
import { renderHome } from '../src/site/page'
import { llms, sitemap } from '../src/site/seo'

describe('How Can I Help page', () => {
  const page = renderHelp(seedContent)

  it('has every local file it asks for', () => {
    const wanted = [...page.matchAll(/(?:src|href)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((u) => u.startsWith('/') && !u.startsWith('//'))
      .map((u) => u.split(/[?#]/)[0].replace(/^\//, ''))
      .filter((u) => u && !['llms.txt', 'how-can-i-help'].includes(u))
    expect(wanted.length).toBeGreaterThan(5)
    expect(wanted.filter((u) => !existsSync(`public/${u}`))).toEqual([])
  })

  it('opens with who to refer, then both areas and every service', () => {
    const order = ['Who can you', 'Individual Area', 'Life Coaching', 'Counseling', 'Hypnotherapy Session', 'Business Area', 'Business Coaching', 'Business Consulting', 'Advisory (Fractional CEO)', 'Corporate Training', 'Not sure which']
    // from the referral section on, leaving out the moving band of service names
    const body = page.slice(page.indexOf('id="refer"')).replace(/<div class="ticker"[\s\S]*?<\/div>/, '')
    const at = order.map((word) => body.indexOf(word))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('says counseling is non-clinical and shows no prices or long dashes', () => {
    expect(page).toContain('<strong>non-clinical</strong>')
    expect(page).not.toMatch(/Rp ?\d|IDR|\$\d|—/)
  })

  it('fills the form with the service a button is for', () => {
    expect(page).toContain('data-open="consult" data-area="Hypnotherapy"')
    expect(page).toContain('data-open="speak" data-format="Corporate training"')
    for (const area of [...page.matchAll(/data-area="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&')))
      expect(page).toContain(`<option>${area.replace(/&/g, '&amp;')}</option>`)
  })

  it('uses the WhatsApp number from the Studio and links back to the home page', () => {
    const content = structuredClone(seedContent)
    content.site.whatsapp = '628000000000'
    const own = renderHelp(content)
    expect(own).toContain('https://wa.me/628000000000?text=')
    expect(own).toContain('href="/#profile"')
    expect(own).toContain('<a href="/how-can-i-help" aria-current="page">')
    expect(own).toContain('<link rel="canonical" href="https://suniltolani.com/how-can-i-help" />')
  })

  it('is linked from the home page menu, the sitemap and the summary for AI assistants', () => {
    expect(renderHome(seedContent)).toContain('<a href="/how-can-i-help">How Can I Help</a>')
    expect(sitemap(seedContent)).toContain('<loc>https://suniltolani.com/how-can-i-help</loc>')
    expect(llms(seedContent)).toContain('https://suniltolani.com/how-can-i-help')
  })
})
