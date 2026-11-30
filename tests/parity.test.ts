import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderHome } from '../src/site/page'
import { llms, sitemap } from '../src/site/seo'
import { outline } from './outline'

const read = (file: string) => readFileSync(file, 'utf8')

describe('the website built from Studio content', () => {
  it('is the same page visitors see today', () => {
    expect(outline(renderHome(seedContent))).toEqual(outline(read('tests/fixtures/live-index.html')))
  })

  it('keeps the same sitemap', () => {
    const squash = (xml: string) => xml.replace(/>\s+</g, '><').trim()
    expect(squash(sitemap(seedContent))).toBe(squash(read('tests/fixtures/live-sitemap.xml')))
  })

  it('describes the site for AI assistants from the content', () => {
    const content = structuredClone(seedContent)
    content.books[1].title = 'A Renamed Book'
    const text = llms(content)
    for (const part of ['# Sunil Tolani', 'https://suniltolani.com/#consult', 'https://suniltolani.com/#speak', 'https://suniltolani.com/#collaborate', 'A Renamed Book', 'Satori Triveka', 'Profil Semesta', 'Certified Hypnotherapist (CHt)', 'https://instagram.com/nealtolani'])
      expect(text).toContain(part)
  })

  it('lets the forms read the number and titles from the page', () => {
    const content = structuredClone(seedContent)
    content.site.whatsapp = '628000000000'
    content.engage.speak.dialogTitle = 'Book a talk'
    const page = renderHome(content)
    expect(page).toContain('data-whatsapp="628000000000"')
    expect(page).toContain('data-title="Book a talk"')
    const script = read('public/script.js')
    expect(script).toContain('document.documentElement.dataset.whatsapp || "6281218182841"')
    expect(script).toContain('dataset.title')
    expect(script).not.toContain('"Invite me to speak"')
  })
})
