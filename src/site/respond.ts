import { loadContent } from './data'
import { snapshot } from './snapshot'
import type { SiteContent } from './types'

/**
 * Answers from the Studio; from the snapshot if that fails. The network keeps a copy for 30 seconds and
 * may hand it out for 30 more while making the next one, so a publish shows within a minute even on
 * the first visit. The database is not asked each time: the content itself is stored until a publish.
 */
export async function respond(type: string, build: (content: SiteContent) => string): Promise<Response> {
  const reply = (body: string, keep: string) =>
    new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': `public, max-age=0, ${keep}` } })
  try {
    return reply(build(await loadContent()), 's-maxage=30, stale-while-revalidate=30')
  } catch (error) {
    console.error('Showing the last known website', error)
    return reply(build(snapshot), 's-maxage=30')
  }
}
