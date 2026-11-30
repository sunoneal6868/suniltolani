import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import { admins, editors, publishedOrTeam } from '../src/access/roles'
import { Media } from '../src/collections/Media'
import config from '../src/payload.config'

const as = (user: unknown) => ({ req: { user } }) as never

describe('roles', () => {
  it('keeps visitors and editors in their place', () => {
    expect(admins(as(null))).toBe(false)
    expect(editors(as(null))).toBe(false)
    expect(editors(as({ roles: ['editor'] }))).toBe(true)
    expect(admins(as({ roles: ['editor'] }))).toBe(false)
    expect(admins(as({ roles: ['admin'] }))).toBe(true)
  })

  it('shows visitors published content only', () => {
    expect(publishedOrTeam(as(null))).toEqual({ _status: { equals: 'published' } })
    expect(publishedOrTeam(as({ id: 1 }))).toBe(true)
  })
})

describe('image library', () => {
  const upload = Media.upload as Exclude<typeof Media.upload, boolean | undefined>

  it('accepts photos but never SVG', () => {
    expect(upload.mimeTypes).toContain('image/webp')
    expect(upload.mimeTypes).not.toContain('image/svg+xml')
  })

  it('makes the sizes the site uses', () => {
    expect(upload.imageSizes?.map((s) => [s.name, s.width])).toEqual([
      ['thumb', 320], ['sm', 640], ['md', 1024], ['lg', 1600], ['og', 1200],
    ])
  })

  it('lets the CDN keep images for a year, so storage limits are not reached', () => {
    const headers = upload.modifyResponseHeaders!({ headers: new Headers({ 'Cache-Control': 'public, max-age=10' }) }) as Headers
    expect(headers.get('Cache-Control')).toContain('s-maxage=31536000')
  })
})

describe.skipIf(!process.env.DATABASE_URL)('accounts', () => {
  let payload: Payload
  beforeAll(async () => {
    payload = await getPayload({ config })
    // other test files share this throwaway database
    await payload.delete({ collection: 'users', where: { id: { exists: true } } })
  }, 120_000)

  const person = (email: string) => ({ name: 'Test person', email, password: 'test-only-password-1' })

  it('makes the first account an admin', async () => {
    const user = await payload.create({ collection: 'users', data: person('first@example.test') as never })
    expect((user as { roles?: string[] }).roles).toEqual(['admin'])
  })

  it('refuses a second registration without a signed-in admin', async () => {
    await expect(payload.create({ collection: 'users', overrideAccess: false, data: person('second@example.test') as never })).rejects.toThrow()
  })

  it('does not let a visitor read or delete accounts or images', async () => {
    await expect(payload.find({ collection: 'users', overrideAccess: false })).rejects.toThrow()
    await expect(payload.delete({ collection: 'users', where: { id: { exists: true } }, overrideAccess: false })).rejects.toThrow()
    await expect(payload.delete({ collection: 'media', where: { id: { exists: true } }, overrideAccess: false })).rejects.toThrow()
    await expect(payload.update({ collection: 'media', where: { id: { exists: true } }, data: {}, overrideAccess: false })).rejects.toThrow()
  })
})
