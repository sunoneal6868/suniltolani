import { getPayload, type Payload } from 'payload'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  process.env.RESEND_API_KEY = 'test-only-key'
  process.env.ADMIN_EMAIL = 'owner@example.test'
})

import { consumeLoginLink, ensureAdmin, hashToken, requestLoginLink, siteOrigin } from '../src/auth/loginLink'
import config from '../src/payload.config'

describe('where the link points', () => {
  it('uses the public domain in production and the branch address on previews', () => {
    expect(siteOrigin({ VERCEL_ENV: 'production', VERCEL_URL: 'x.vercel.app' })).toBe('https://suniltolani.com')
    expect(siteOrigin({ VERCEL_ENV: 'preview', VERCEL_URL: 'one.vercel.app', VERCEL_BRANCH_URL: 'branch.vercel.app' })).toBe('https://branch.vercel.app')
    expect(siteOrigin({})).toBe('http://localhost:3000')
  })
})

describe.skipIf(!process.env.DATABASE_URL)('sign-in by emailed link', () => {
  let payload: Payload
  const sent: { to: string; text: string }[] = []

  const clean = async () => {
    await payload.delete({ collection: 'login-links' as never, where: { id: { exists: true } } })
    await payload.delete({ collection: 'users', where: { id: { exists: true } } })
    sent.length = 0
  }
  const tokenFrom = (text: string) => text.match(/#token=([A-Za-z0-9_-]+)/)![1]

  beforeAll(async () => {
    payload = await getPayload({ config })
    vi.spyOn(payload, 'sendEmail').mockImplementation(async (m) => {
      sent.push(m as never)
      return {}
    })
  }, 120_000)

  afterEach(clean)

  const owner = async () => {
    await clean()
    await ensureAdmin(payload)
  }

  it('creates the owner as admin once, without anyone choosing a password', async () => {
    await clean()
    await ensureAdmin(payload)
    await ensureAdmin(payload)
    const users = await payload.find({ collection: 'users' })
    expect(users.docs.map((u) => [u.email, (u as { roles?: string[] }).roles])).toEqual([['owner@example.test', ['admin']]])
  })

  it('emails one link to the owner and stores only a fingerprint of it', async () => {
    await owner()
    await requestLoginLink(payload, '  Owner@Example.test ')
    expect(sent).toHaveLength(1)
    expect(sent[0].to).toBe('owner@example.test')
    expect(sent[0].text).toContain('http://localhost:3000/studio/login#token=')
    const token = tokenFrom(sent[0].text)
    const stored = await payload.find({ collection: 'login-links' as never })
    expect((stored.docs[0] as unknown as { tokenHash: string }).tokenHash).toBe(hashToken(token))
    expect(JSON.stringify(stored.docs)).not.toContain(token)
  })

  it('sends nothing to an address that has no account', async () => {
    await owner()
    await requestLoginLink(payload, 'stranger@example.test')
    expect(sent).toHaveLength(0)
  })

  it('stops after three links in fifteen minutes', async () => {
    await owner()
    for (let i = 0; i < 5; i++) await requestLoginLink(payload, 'owner@example.test')
    expect(sent).toHaveLength(3)
  })

  it('sends nothing when no email service is set up', async () => {
    await owner()
    const key = process.env.RESEND_API_KEY
    delete process.env.RESEND_API_KEY
    await requestLoginLink(payload, 'owner@example.test')
    process.env.RESEND_API_KEY = key
    expect(sent).toHaveLength(0)
  })

  it('signs the owner in, one time only', async () => {
    await owner()
    await requestLoginLink(payload, 'owner@example.test')
    const token = tokenFrom(sent[0].text)
    const first = await consumeLoginLink(payload, token)
    expect(first?.cookie).toMatch(/^payload-token=.+HttpOnly/)
    const { user } = await payload.auth({ headers: new Headers({ cookie: first!.cookie.split(';')[0] }) })
    expect(user?.email).toBe('owner@example.test')
    expect(await consumeLoginLink(payload, token)).toBeNull()
  })

  it('lets only one of two simultaneous clicks in', async () => {
    await owner()
    await requestLoginLink(payload, 'owner@example.test')
    const token = tokenFrom(sent[0].text)
    const results = await Promise.all([consumeLoginLink(payload, token), consumeLoginLink(payload, token)])
    expect(results.filter(Boolean)).toHaveLength(1)
  })

  it('refuses an expired or made-up link', async () => {
    await owner()
    const user = (await payload.find({ collection: 'users' })).docs[0]
    await payload.create({ collection: 'login-links' as never, data: { tokenHash: hashToken('old-token'), user: user.id, expiresAt: new Date(Date.now() - 1000).toISOString() } as never })
    expect(await consumeLoginLink(payload, 'old-token')).toBeNull()
    expect(await consumeLoginLink(payload, 'never-issued')).toBeNull()
    expect(await consumeLoginLink(payload, '')).toBeNull()
  })

  it('hides stored links from everyone using the API', async () => {
    await expect(payload.find({ collection: 'login-links' as never, overrideAccess: false })).rejects.toThrow()
  })
})
