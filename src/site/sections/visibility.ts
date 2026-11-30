import type { SiteContent } from '../types'

/** Which optional parts have something to show. An empty part is left out together with its menu link. */
export const shown = (c: Pick<SiteContent, 'books' | 'ventures' | 'gallery' | 'headings'>) => ({
  books: c.books.length > 0,
  ventures: c.ventures.length > 0,
  inAction: Boolean(c.headings.inAction.show) && c.gallery.some((item) => item.photo),
})
