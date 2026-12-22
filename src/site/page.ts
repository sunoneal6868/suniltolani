import { html, lines, toString, type Raw } from './html'
import { HOME_SECTIONS } from './home'
import { engageDialog } from './sections/engage'
import { head } from './sections/head'
import { header } from './sections/header'
import { footer } from './sections/voice'
import { lang } from './lang'
import type { SiteContent } from './types'

/** The home page's own styles, loaded after the shared ones. */
export const HOME_STYLES = 'home.css?v=9'
/** The calm layer on top: light and quiet, used on the home page only. */
export const CALM_STYLES = 'calm.css?v=3'

/** The whole public page, built on the server so search engines and assistants read every word. */
export function renderHome(content: SiteContent): string {
  const main = HOME_SECTIONS.map((section) => section(content)).filter((s): s is Raw => Boolean(s))
  return `<!DOCTYPE html>
${toString(html`<html lang="${lang()}" data-whatsapp="${content.site.whatsapp}" class="home-v2 home-calm">
${head(content, undefined, [HOME_STYLES, CALM_STYLES])}
<body>
${header(content)}
<main id="main">
${lines(main)}
</main>
${footer(content)}
${engageDialog(content)}
<script src="script.js?v=22"></script>
<script src="home.js?v=1" defer></script>
</body>
</html>`)}
`
}
