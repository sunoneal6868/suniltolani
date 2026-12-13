import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { SHOTS, galleryFiles, renderGallery } from '../src/site/gallery'
import { inLanguage } from '../src/site/id/studio'
import { renderJourney } from '../src/site/journey'
import { renderHome } from '../src/site/page'
import { llms, sitemap } from '../src/site/seo'

const page = renderGallery(seedContent)
const id = inLanguage('id', renderGallery)(seedContent)
const shots = SHOTS

describe('Gallery page', () => {
  it('has every local file it asks for, and every photo it lists', () => {
    const routes = ['llms.txt', 'how-can-i-help', 'my-journey', 'gallery', 'id', 'id/how-can-i-help', 'id/my-journey', 'id/gallery', 'privacy-policy', 'id/privacy-policy']
    const wanted = [...page.matchAll(/(?:src|href)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((u) => u.startsWith('/') && !u.startsWith('//'))
      .map((u) => u.split(/[?#]/)[0].replace(/^\//, ''))
      .filter((u) => u && !routes.includes(u))
    expect(wanted).toContain('gallery.css')
    expect(wanted.filter((u) => !existsSync(`public/${u}`))).toEqual([])
    expect(galleryFiles().filter((f) => !existsSync(`public/${f}`))).toEqual([])
    expect(page.match(/data-shot /g)).toHaveLength(shots.length)
  })

  it('shows one grid with no years, as Sunil asked', () => {
    expect(new Set(shots.map((s) => s.file)).size).toBe(shots.length)
    expect(page.match(/class="g-grid"/g)).toHaveLength(1)
    const grid = page.slice(page.indexOf('class="g-body"'), page.indexOf('id="work"'))
    const shown = grid.replace(/(href|src)="[^"]*"/g, '').replace(/(data-w|data-h|width|height)="\d+"/g, '').replace(/style="[^"]*"/g, '')
    expect(shown.match(/\b(19|20)\d\d\b/g)).toBeNull()
    expect(page).not.toContain('year-')
  })

  it('describes every photo, in English and in Indonesian', () => {
    for (const p of [page, id]) {
      expect(p).not.toMatch(/<img src="\/assets\/journey\/[^"]+" alt=""/)
      expect(p).toContain('href="/assets/journey/2018-payoneer-forum-jakarta.webp?v=2"')
      expect(p).not.toMatch(/—/)
    }
    expect(page).toContain('<h1>Moments <em>on the road</em></h1>')
    expect(id).toContain('<h1>Momen <em>di perjalanan</em></h1>')
    expect(id).toContain('data-detail="Moderator, CEO dan Co-Founder iDAFF"')
    expect(id).toContain('<link rel="canonical" href="https://suniltolani.com/id/gallery" />')
  })

  it('marks itself in the menu, which every page carries', () => {
    expect(page).toContain('<a href="/gallery" aria-current="page">Gallery</a>')
    expect(id).toContain('<a href="/id/gallery" aria-current="page">Galeri</a>')
    expect(renderHome(seedContent)).toContain('<a href="/gallery">Gallery</a>')
    expect(renderJourney(seedContent)).toContain('<a href="/gallery">Gallery</a>')
  })

  it('leaves My Journey as it was', () => {
    const journey = renderJourney(seedContent)
    expect(journey).not.toContain('data-shot')
    expect(journey).not.toContain('gallery.js')
  })

  it('is in the sitemap and the summary for assistants', () => {
    expect(sitemap(seedContent)).toContain('<loc>https://suniltolani.com/gallery</loc>')
    expect(sitemap(seedContent)).toContain('<loc>https://suniltolani.com/id/gallery</loc>')
    expect(llms(seedContent)).toContain('[Gallery](https://suniltolani.com/gallery)')
  })

  it('opens the viewer with the keyboard and stops its motion for people who ask for less', () => {
    const script = readFileSync('public/gallery.js', 'utf8')
    for (const key of ['ArrowLeft', 'ArrowRight', 'showModal']) expect(script).toContain(key)
    const css = readFileSync('public/gallery.css', 'utf8')
    expect(css.slice(css.indexOf('prefers-reduced-motion'))).toContain('.g-viewer[open]')
  })

  it('blocks right-click, drag and long-press saving on the photos only', () => {
    const script = readFileSync('public/gallery.js', 'utf8')
    for (const type of ['contextmenu', 'dragstart']) expect(script).toContain(type)
    expect(script).toContain('[data-shot], .g-viewer-frame img')
    const css = readFileSync('public/gallery.css', 'utf8')
    expect(css).toMatch(/\.g-shot, \.g-shot img, \.g-viewer-frame img \{[^}]*-webkit-touch-callout: none/)
  })
})

describe('gallery order', () => {
  it('puts Sunil alone or with one or two others first and every flyer last', () => {
    expect(SHOTS[0].file).toBe('gue-ogah-ribet-with-raffi')
    const firstFlyer = SHOTS.findIndex((s) => s.kind === 'flyer')
    expect(firstFlyer).toBeGreaterThan(0)
    expect(SHOTS.slice(firstFlyer).every((s) => s.kind === 'flyer')).toBe(true)
    expect(SHOTS.slice(0, 30).every((s) => s.kind === 'photo')).toBe(true)
  })
})
