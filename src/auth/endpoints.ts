import type { Endpoint, PayloadRequest } from 'payload'

import { consumeLoginLink, requestLoginLink } from './loginLink'

/** JSON only, so another website cannot post here with a plain form. */
const body = async (req: PayloadRequest): Promise<Record<string, unknown> | null> => {
  if (!req.headers.get('content-type')?.includes('application/json') || !req.json) return null
  try {
    return (await req.json()) as Record<string, unknown>
  } catch {
    return null
  }
}

export const loginLinkEndpoints: Endpoint[] = [
  {
    path: '/auth/request-link',
    method: 'post',
    handler: async (req) => {
      const data = await body(req)
      if (typeof data?.email === 'string') {
        try {
          await requestLoginLink(req.payload, data.email)
        } catch (err) {
          req.payload.logger.error({ err, msg: 'Sign-in link failed' })
        }
      }
      // the same answer for every address
      return Response.json({ ok: true })
    },
  },
  {
    path: '/auth/verify-link',
    method: 'post',
    handler: async (req) => {
      const data = await body(req)
      const result = typeof data?.token === 'string' ? await consumeLoginLink(req.payload, data.token) : null
      if (!result) return Response.json({ ok: false }, { status: 401 })
      return Response.json({ ok: true }, { headers: { 'Set-Cookie': result.cookie, 'Cache-Control': 'no-store' } })
    },
  },
]
