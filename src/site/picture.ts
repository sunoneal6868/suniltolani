import type { Image } from './types'
import { html, raw, safeHref, type Raw } from './html'
import { tr } from './id/studio'

/** The website's own photos that have a hand-made cut-out mask in style.css. */
const CUT_OUTS: Record<string, string> = {
  'portrait.jpg': 'cut-portrait',
  'sunil-seated.webp': 'cut-seated',
  'book-udah-gini-aja.webp': 'cut-gini',
  'book-gue-ogah-ribet.jpg': 'cut-ribet',
  'bestie-framework.jpg': 'cut-bestie',
  'bigthinkers-solo.jpg': 'cut-host',
}

/** Photos that came with the website are served as the files they always were, from the root so pages under /id find them too; uploads come from the Studio. */
export const source = (image: Image): string => (image.originalAsset ? `/assets/${image.originalAsset}` : safeHref(image.url))

type Options = {
  /** a place designed for a cut-out: a replacement photo gets soft edges there */
  cutOut?: boolean
  alt?: string
  lazy?: boolean
  priority?: boolean
}

export function picture(image: Image, { cutOut, alt = tr(image.alt), lazy, priority }: Options = {}): Raw {
  const shape = image.originalAsset ? CUT_OUTS[image.originalAsset] : cutOut ? 'cut-soft' : undefined
  return html`<img ${shape && raw(`class="cut ${shape}" `)}src="${source(image)}" alt="${alt}"${
    image.width && image.height ? raw(` width="${Number(image.width)}" height="${Number(image.height)}"`) : ''
  }${priority && raw(' fetchpriority="high"')}${lazy && raw(' loading="lazy"')} />`
}
