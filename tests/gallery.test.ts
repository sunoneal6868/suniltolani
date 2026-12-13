import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { GALLERY, galleryFiles, renderGallery } from '../src/site/gallery'
import { inLanguage } from '../src/site/id/studio'
import { renderJourney } from '../src/site/journey'
import { renderHome } from '../src/site/page'
import { llms, sitemap } from '../src/site/seo'

const page = renderGallery(seedContent)
const id = inLanguage('id', renderGallery)(seedContent)
const shots = GALLERY.flatMap((g) => g.shots)

describe('Gallery page', () => {
  it('has every local file it asks for, and every photo it lists', () => {
    const routes = ['llms.txt', 'how-can-i-help', 'my-journey', 'gallery', 'id', 'id/how-can-i-help', 'id/my-journey', 'id/gallery']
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

  it('goes from the newest year to the oldest, with the undated moments last', () => {
    const years = GALLERY.map((g) => g.year)
    expect(years.at(-1)).toBeNull()
    const dated = years.filter((y): y is string => y !== null)
    expect([...dated].sort().reverse()).toEqual(dated)
    expect(new Set(shots.map((s) => s.file)).size).toBe(shots.length)
    for (const y of dated) expect(page).toContain(`<a href="#year-${y}">${y}</a>`)
  })

  it('describes every photo, in English and in Indonesian', () => {
    for (const p of [page, id]) {
      expect(p).not.toMatch(/<img src="\/assets\/journey\/[^"]+" alt=""/)
      expect(p).toContain('href="/assets/journey/2018-payoneer-forum-jakarta.webp"')
      expect(p).not.toMatch(/—/)
    }
    expect(page).toContain('<h1>Moments <em>on the road</em></h1>')
    expect(id).toContain('<h1>Momen <em>di perjalanan</em></h1>')
    expect(id).toContain('Moderator, CEO dan Co-Founder iDAFF, 7 Juli 2018')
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
})
