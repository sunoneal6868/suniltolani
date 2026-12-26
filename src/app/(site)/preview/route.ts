import { getPayload } from 'payload'

import config from '../../../payload.config'
import { loadContent } from '../../../site/data'
import { inLanguage } from '../../../site/id/studio'
import { renderJourney } from '../../../site/journey'
import { renderHome } from '../../../site/page'

export const dynamic = 'force-dynamic'

const private_ = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' }

/** The website with the latest drafts, for the Studio's Live Preview. Signed-in team members only, never cached or indexed. */
export async function GET(req: Request): Promise<Response> {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user)
    return new Response('Masuk ke Studio dulu untuk melihat preview.', { status: 401, headers: { ...private_, 'Content-Type': 'text/plain; charset=utf-8' } })
  const asked = new URL(req.url).searchParams
  const render = asked.get('page') === 'my-journey' ? renderJourney : renderHome
  const page = inLanguage(asked.get('lang') === 'id' ? 'id' : 'en', render)(await loadContent({ draft: true, user }))
  return new Response(page.replace('</body>', '<script src="preview.js?v=4"></script>\n</body>'), {
    headers: { ...private_, 'Content-Type': 'text/html; charset=utf-8' },
  })
}
