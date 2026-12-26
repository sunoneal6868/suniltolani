import { describe, expect, it } from 'vitest'

import { seedContent } from '../src/seed/content'
import { renderJourney } from '../src/site/journey'
import { renderHome } from '../src/site/page'
import type { Image, SiteContent } from '../src/site/types'

const render = (change: (content: SiteContent) => void) => {
  const content = structuredClone(seedContent)
  change(content)
  return renderHome(content)
}
/** All books, the ventures and the press are on My Journey. */
const journey = (change: (content: SiteContent) => void) => {
  const content = structuredClone(seedContent)
  change(content)
  return renderJourney(content)
}
const section = (page: string, id: string) => page.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? ''
const uploaded: Image = { alt: 'New photo', url: '/api/media/file/new-photo.webp', width: 900, height: 1200 }

describe('whatever the owner types is shown safely', () => {
  it('shows markup as text', () => {
    const page = render((c) => (c.fieldsPage.items[0].title = '<script>x</script> "&"'))
    expect(page).toContain('&lt;script&gt;x&lt;/script&gt; &quot;&amp;&quot;')
    expect(page).not.toContain('<script>x')
  })

  it('cannot break out of the data for search engines', () => {
    const page = render((c) => (c.books[0].title = '</script><script>alert(1)</script>'))
    expect(page).not.toContain('<script>alert(1)')
  })

  it('turns unsafe links into # and completes a bare web address', () => {
    const page = render((c) => {
      c.links.socials = [{ label: 'Bad', url: 'javascript:alert(1)' }, { label: 'Bare', url: 'example.com' }]
    })
    expect(page).toMatch(/<a href="#"[^>]*>Bad<\/a>/)
    expect(page).toContain('href="https://example.com"')
    expect(page).not.toContain('javascript:')
  })

  it('turns *words* into italics and **words** into bold', () => {
    const page = render((c) => (c.headings.footerLine = '**Bold** and *soft*'))
    expect(page).toContain('<strong>Bold</strong> and <em>soft</em>')
  })
})

describe('an empty part is left out', () => {
  it('drops testimonials and their heading', () => {
    const page = render((c) => (c.testimonials = []))
    expect(page).not.toContain('id="voices"')
    expect(page).not.toContain('In their words')
  })

  it('drops books and the menu link to them', () => {
    const page = render((c) => (c.books = []))
    expect(page).not.toContain('id="books"')
    expect(page).not.toContain('href="#books"')
  })

  it('drops the book list on My Journey when there are none', () => {
    expect(journey((c) => (c.books = []))).not.toContain('v2-books')
  })

  it('shows no picture for a book without a cover', () => {
    const bare = (c: SiteContent) => c.books.forEach((b) => (b.cover = null))
    for (const part of [section(render(bare), 'books'), section(journey(bare), 'more')]) {
      expect(part).toContain('Udah, Gini Aja!')
      expect(part).not.toContain('assets/book-')
      expect(part).not.toContain('v2-cover')
    }
  })

  it('lists only the ventures the Studio has', () => {
    const page = journey((c) => (c.ventures = c.ventures.filter((v) => v.kind === 'service')))
    expect(page).toContain('<b>Satori Triveka</b>')
    expect(page).not.toContain('<b>KinerjaTim</b>')
  })

  it('drops the ventures link when there is nothing to show', () => {
    const none = (c: SiteContent) => (c.ventures = [])
    expect(render(none)).not.toContain('#ventures"')
    expect(journey(none)).not.toContain('href="#ventures"')
    expect(journey(none)).toContain('<div class="v2-ventures" id="ventures" hidden>')
  })

  it('drops the press list', () => {
    expect(journey(() => {})).toContain('As covered in')
    expect(journey((c) => (c.press = []))).not.toContain('As covered in')
  })
})

describe('In Action', () => {
  const photos = (c: SiteContent) => (c.gallery = [{ photo: uploaded, title: 'Leaders Summit', type: 'Speaking', place: 'Jakarta', order: 1 }])

  it('stays hidden while switched off, even with photos', () => {
    const page = render(photos)
    expect(page).toContain('<a href="#in-action" data-in-action hidden>In Action</a>')
    expect(section(page, 'in-action')).toContain('hidden')
    expect(page).not.toContain('Leaders Summit')
  })

  it('stays hidden when switched on without photos', () => {
    const page = render((c) => (c.headings.inAction.show = true))
    expect(page).toContain('<a href="#in-action" data-in-action hidden>In Action</a>')
  })

  it('appears with its menu link when switched on', () => {
    const page = render((c) => {
      photos(c)
      c.headings.inAction.show = true
    })
    expect(page).toContain('<a href="#in-action" data-in-action>In Action</a>')
    expect(section(page, 'in-action')).not.toMatch(/<section[^>]*hidden/)
    expect(section(page, 'in-action')).toContain('Leaders Summit')
    expect(section(page, 'in-action')).toContain('Speaking · Jakarta')
    expect(section(page, 'in-action')).toContain('<li data-reveal>')
  })
})

describe('replacement photos', () => {
  it('shows a replacement portrait as it is', () => {
    const page = render((c) => (c.home.portrait = uploaded))
    expect(page).toContain('src="/api/media/file/new-photo.webp"')
    expect(page).not.toContain('cut-portrait')
  })
})
