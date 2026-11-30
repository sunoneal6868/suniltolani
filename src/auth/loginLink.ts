import { createHash, randomBytes } from 'node:crypto'
import { sql } from '@payloadcms/db-postgres'
import { createLocalReq, getFieldsToSign, jwtSign, type Payload } from 'payload'
import { addSessionToUser, generatePayloadCookie } from 'payload/shared'

export const LINK_MINUTES = 15
export const LINKS_PER_WINDOW = 3
const LINKS = 'login-links' as never

/** The address put into emails. Taken from settings, never from the request, so a forged Host header cannot redirect a link. */
export const siteOrigin = (env: Record<string, string | undefined> = process.env): string => {
  if (env.VERCEL_ENV === 'production') return 'https://suniltolani.com'
  const preview = env.VERCEL_BRANCH_URL || env.VERCEL_URL
  if (env.VERCEL_ENV === 'preview' && preview) return `https://${preview}`
  return env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
}

export const hashToken = (token: string): string => createHash('sha256').update(token).digest('hex')

/** Creates the owner's account on an empty database. Nobody ever learns the random password. */
export async function ensureAdmin(payload: Payload): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!email) return
  const { totalDocs } = await payload.count({ collection: 'users', overrideAccess: true })
  if (totalDocs > 0) return
  const data = { name: 'Admin', email, password: randomBytes(48).toString('base64url') }
  await payload.create({ collection: 'users', data: data as never })
}

/** Emails a one-time link to an existing account. Says nothing about whether the address is known. */
export async function requestLoginLink(payload: Payload, rawEmail: string): Promise<void> {
  // without an email service Payload would print the link to the logs, so nothing is created
  if (!process.env.RESEND_API_KEY) {
    payload.logger.warn('Sign-in link not sent: no email service is set up.')
    return
  }
  const email = rawEmail.trim().toLowerCase()
  if (!email) return
  const user = (await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, depth: 0 })).docs[0]
  if (!user) return

  const now = Date.now()
  const windowStart = new Date(now - LINK_MINUTES * 60_000).toISOString()
  const recent = await payload.count({
    collection: LINKS,
    where: { and: [{ user: { equals: user.id } }, { createdAt: { greater_than: windowStart } }] },
  })
  if (recent.totalDocs >= LINKS_PER_WINDOW) return

  await payload.delete({ collection: LINKS, where: { createdAt: { less_than: new Date(now - 24 * 3600_000).toISOString() } } })
  const token = randomBytes(32).toString('base64url')
  const data = { tokenHash: hashToken(token), user: user.id, expiresAt: new Date(now + LINK_MINUTES * 60_000).toISOString() }
  await payload.create({ collection: LINKS, data: data as never })

  // the token travels after "#", which browsers never send to servers, so it stays out of access logs
  const link = `${siteOrigin()}/studio/login#token=${token}`
  const note = `Berlaku ${LINK_MINUTES} menit dan hanya bisa dipakai sekali. Kalau lo tidak memintanya, abaikan email ini.`
  await payload.sendEmail({
    to: user.email,
    subject: 'Link masuk Sunil Tolani Studio',
    text: `Klik link ini untuk masuk ke Studio:\n${link}\n\n${note}`,
    html: `<p><a href="${link}">Masuk ke Studio</a></p><p>${note}</p>`,
  })
}

/** Turns a valid link into a signed-in session. Each link works once. */
export async function consumeLoginLink(payload: Payload, token: string): Promise<{ cookie: string } | null> {
  if (!token) return null
  const { drizzle } = payload.db as unknown as { drizzle: { execute: (query: unknown) => Promise<{ rows: { user_id: number }[] }> } }
  // one statement, so two clicks at the same moment cannot both succeed
  const claimed = await drizzle.execute(
    sql`UPDATE "login_links" SET "used_at" = now() WHERE "token_hash" = ${hashToken(token)} AND "used_at" IS NULL AND "expires_at" > now() RETURNING "user_id"`,
  )
  const id = claimed.rows[0]?.user_id
  if (!id) return null

  const req = await createLocalReq({}, payload)
  const collectionConfig = payload.collections.users.config
  const user = (await payload.db.findOne({ collection: 'users', req, where: { id: { equals: id } } })) as any // eslint-disable-line @typescript-eslint/no-explicit-any
  if (!user) return null
  user.collection = 'users'

  const { sid } = await addSessionToUser({ collectionConfig, payload, req, user })
  const fieldsToSign = getFieldsToSign({ collectionConfig, email: user.email, sid, user })
  const signed = await jwtSign({ fieldsToSign, secret: payload.secret, tokenExpiration: collectionConfig.auth.tokenExpiration })
  const cookie = generatePayloadCookie({
    collectionAuthConfig: collectionConfig.auth,
    cookiePrefix: payload.config.cookiePrefix,
    token: signed.token,
  })
  return { cookie: cookie as string }
}
