import { loadContent } from './data'
import { snapshot } from './snapshot'
import type { SiteContent } from './types'

/** Answers from the Studio, kept by the network for a minute; from the snapshot if that fails. */
export async function respond(type: string, build: (content: SiteContent) => string): Promise<Response> {
  const reply = (body: string, keep: string) =>
    new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': `public, max-age=0, ${keep}` } })
  try {
    return reply(build(await loadContent()), 's-maxage=60, stale-while-revalidate=86400')
  } catch (error) {
    console.error('Showing the last known website', error)
    return reply(build(snapshot), 's-maxage=30')
  }
}
