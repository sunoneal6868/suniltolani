import { html, lines, toString, type Raw } from './html'
import { fields, inAction, profile, voices } from './sections/about'
import { collaboration } from './sections/collaboration'
import { engageDialog } from './sections/engage'
import { head } from './sections/head'
import { helpTeaser } from './sections/help-teaser'
import { header } from './sections/header'
import { band, hero, mirror, roles } from './sections/hero'
import { footer, know, media, work, writing } from './sections/voice'
import { books, ventures } from './sections/works'
import type { SiteContent } from './types'

/** The whole public page, built on the server so search engines and assistants read every word. */
export function renderHome(content: SiteContent): string {
  const sections = [hero, roles, mirror, band, profile, fields, voices, inAction, books, ventures, media, writing, helpTeaser, collaboration, work, know]
  const main = sections.map((section) => section(content)).filter((s): s is Raw => Boolean(s))
  return `<!DOCTYPE html>
${toString(html`<html lang="en" data-whatsapp="${content.site.whatsapp}">
${head(content)}
<body>
${header(content)}
<main id="main">
${lines(main)}
</main>
${footer(content)}
${engageDialog(content)}
<script src="script.js?v=19"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" integrity="sha384-B2WBjDzEjJpYvhmi2UyEn7rektqkf5suS6sNoyyrf0EBAwBHdkiXxIlU0V5Ru2ed" crossorigin="anonymous"></script>
<script src="smooth.js?v=3"></script>
<script src="motion.js?v=33"></script>
</body>
</html>`)}
`
}
