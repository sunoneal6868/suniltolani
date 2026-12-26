import { existsSync, readFileSync } from 'node:fs'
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
      .filter((u) => u && !['llms.txt', 'how-can-i-help', 'my-journey', 'id', 'id/how-can-i-help', 'id/my-journey', 'gallery', 'id/gallery', 'privacy-policy', 'id/privacy-policy'].includes(u))
    expect(wanted.length).toBeGreaterThan(5)
    expect(wanted.filter((u) => !existsSync(`public/${u}`))).toEqual([])
  })

  it('opens with two paths, then both areas, every service, collaboration, and how you can help me last', () => {
    const hero = page.slice(page.indexOf('<section class="hh"'), page.indexOf('</section>', page.indexOf('<section class="hh"')))
    expect(hero).toContain('<a class="hh-path" href="#individual">')
    expect(hero).toContain('<b>I need clarity for myself</b>')
    expect(hero).toContain('<a class="hh-path" href="#business">')
    expect(hero).toContain('<b>I need a thinking partner for my business</b>')
    expect(hero).toContain('<a href="#collaboration">Speaking and podcast guesting</a>')
    expect(hero).not.toContain('small ask')
    const order = ['Individual Area', 'Life Coaching', 'Counseling', 'Hypnotherapy Session', 'Business Area', 'Business Coaching', 'Business Consulting', 'Advisory (Fractional CEO)', 'Corporate Training', 'Invite as a Speaker', 'Invite as a Podcast Guest', 'How can you', 'Who can you refer me to?', 'Not sure which']
    // from the two lenses on, after the hero
    const body = page.slice(page.indexOf('id="help"'))
    // a service is found by its card title, since the guide above the cards names them too
    const services = ['Life Coaching', 'Counseling', 'Hypnotherapy Session', 'Business Coaching', 'Business Consulting', 'Advisory (Fractional CEO)', 'Corporate Training']
    const at = order.map((word) => body.indexOf(services.includes(word) ? `>${word}</h3>` : word))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('asks only for permission to introduce someone, not about their problems', () => {
    const link = decodeURIComponent(page.match(/https:\/\/wa\.me\/\d+\?text=([^"]+)"[^>]*>Make a warm introduction/)![1])
    expect(link).toContain('they’ve said it’s okay to introduce you')
    expect(link).not.toMatch(/dealing with|problem|struggl/i)
  })

  it('lists phrases that signal someone to introduce, between who to refer and how to refer', () => {
    const refer = page.slice(page.indexOf('id="refer"'))
    const at = ['Who can you refer me to?', 'Phrases I love to hear', 'How to refer someone'].map((w) => refer.indexOf(w))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    const block = refer.slice(refer.indexOf('class="refer-phrases"'), refer.indexOf('class="refer-how"'))
    expect(block.match(/<q>/g)).toHaveLength(6)
    expect(block).toContain('<q>My team keeps coming and going…</q>')
    expect(block).toContain('ask whether they’d like to meet me')
  })

  it('says counseling is non-clinical and shows no prices or long dashes', () => {
    expect(page).toContain('<strong>non-clinical</strong>')
    expect(page).not.toMatch(/Rp ?\d|IDR|\$\d|—/)
  })

  it('sets expectations for the Fractional CEO advisory role', () => {
    const card = page.slice(page.indexOf('id="advisory"'), page.indexOf('id="corporate-training"'))
    expect(card).toContain('Advisory (Fractional CEO)')
    expect(card).toContain('this is an advisory role')
    expect(card).toContain('take over day-to-day operational decisions')
    expect(card).toContain('keep the final call and the execution')
  })

  it('fills the form with the service a button is for', () => {
    expect(page).toContain('data-open="consult" data-area="Hypnotherapy"')
    expect(page).toContain('data-open="speak" data-format="Corporate training"')
    for (const area of [...page.matchAll(/data-area="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&')))
      expect(page).toContain(`<option>${area.replace(/&/g, '&amp;')}</option>`)
  })

  it('shares the calm look of the home page and keeps the page light', () => {
    expect(page).toContain('<h1 class="hh-title"><span class="line"><span>How can I</span></span> <span class="line"><span><em>help you?</em></span></span></h1>')
    expect(page).toContain('class="help-page home-calm help-calm"')
    for (const file of ['/home.css', '/calm.css', '/help.css', '/help-calm.css']) expect(page).toContain(`href="${file}?v=`)
    for (const busy of ['boska@700', 'class="ticker"', 'hh-art']) expect(page).not.toContain(busy)
    // the question is asked once, at the top
    expect(page.match(/<em>help you\?<\/em>/g)).toHaveLength(1)
    const css = readFileSync('public/help.css', 'utf8')
    expect(readFileSync('public/help-calm.css', 'utf8')).toContain('.help-calm h1, .help-calm h2, .help-calm h3 { font-weight: 300 !important; }')
    expect(css).toMatch(/\.help-page body \{ background: var\(--paper\)/)
    expect(css).not.toMatch(/\.(hh|refer|refer-how|ticker|area-individual|area-business|svc article|finale) \{[^}]*background: var\(--(ink|ink-2|wine)\)/)
  })

  it('invites Sunil to speak or to be a podcast guest', () => {
    expect(page).toContain('<section class="collab" id="collaboration"')
    expect(page).toContain('data-open="speak" data-format="Keynote">Invite me to speak</a>')
    expect(page).toContain('data-open="speak" data-format="Podcast or media" data-dialog-title="Invite me as a podcast guest"')
    expect(page).toContain('data-message-header="PODCAST GUEST INVITATION"')
    expect(page).toMatch(/data-message-opening="[^"]+">Invite me as a guest<\/a>/)
    const section = page.slice(page.indexOf('id="collaboration"'), page.indexOf('</section>', page.indexOf('id="collaboration"')))
    expect(section).not.toMatch(/host/i)
    for (const format of ['Keynote', 'Podcast or media']) expect(page).toContain(`<option>${format}</option>`)
    const script = readFileSync('public/script.js', 'utf8')
    expect(script).toContain('if (dialogTitle) $("#engage-title").textContent = dialogTitle;')
    expect(script).toContain('defaults.forEach((d, form) => Object.assign(form.dataset, d));')
  })

  it('explains when each personal service fits, keeps them non-clinical and promises no therapy result', () => {
    expect(page).toContain('Some decisions are personal. Others affect an entire team.')
    const individual = page.slice(page.indexOf('id="individual"'), page.indexOf('id="business"'))
    expect(individual).toContain('Wondering which one fits?')
    expect(individual).toContain('All three are non-clinical.')
    expect(individual).not.toMatch(/walk away \*\*lighter|cure|guarantee/i)
  })

  it('tells working with Sunil directly apart from an organisation engagement with Satori Triveka', () => {
    const business = page.slice(page.indexOf('id="business"'), page.indexOf('id="collaboration"'))
    expect(business).toContain('<strong>with me directly</strong>')
    expect(business).toContain('<strong>Satori Triveka</strong>')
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
