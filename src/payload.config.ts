import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { id } from '@payloadcms/translations/languages/id'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { PreAssessmentTemplates } from './assessment/templates'
import { loginLinkEndpoints } from './auth/endpoints'
import { ensureAdmin } from './auth/loginLink'
import { BillingProfile } from './billing/profile'
import { BillingClients } from './collections/BillingClients'
import { LoginLinks } from './collections/LoginLinks'
import { Books, Essays, Gallery, Press, Testimonials, Ventures } from './collections/content'
import { Documents } from './collections/Documents'
import { Media } from './collections/Media'
import { PreAssessments } from './collections/PreAssessments'
import { Users } from './collections/Users'
import { withStrictSsl } from './db/connectionString'
import { EngageForms, FieldsPage, Headings, Home, KnowPage, LinksPage, MediaPage, Navigation, Profile, SiteSettings, WorkPage, WritingPage } from './globals'
import { seedEndpoint } from './seed/run'
import { withRevalidate, withRevalidateGlobal } from './site/revalidate'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const blobToken = process.env.BLOB_READ_WRITE_TOKEN || ''
const resendKey = process.env.RESEND_API_KEY || ''

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  routes: { admin: '/studio' },
  admin: {
    user: Users.slug,
    avatar: 'default',
    // light like the website, or dark for the evening: the button in the top bar switches
    theme: 'all',
    // sign-in is by emailed link, so the password form is replaced
    components: {
      actions: ['/components/studio/ThemeToggle#ThemeToggle'],
      beforeNavLinks: ['/components/studio/NavHome#NavHome'],
      graphics: { Icon: '/components/studio/Brand#Mark', Logo: '/components/studio/Brand#Logo' },
      views: {
        dashboard: { Component: '/components/studio/Welcome#Welcome' },
        login: { Component: '/components/studio/EmailLogin#EmailLogin', path: '/login' },
      },
    },
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' | Sunil Tolani Studio', icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }] },
  },
  i18n: { supportedLanguages: { id }, fallbackLanguage: 'id' },
  // publishing any of these refreshes the website
  // billing and pre-assessments are private, so saving them does not refresh the website
  collections: [...[Testimonials, Books, Ventures, Gallery, Press, Essays, Media].map(withRevalidate), Documents, BillingClients, PreAssessments, Users, LoginLinks],
  globals: [
    ...[Home, Profile, FieldsPage, MediaPage, WritingPage, WorkPage, KnowPage, Headings, EngageForms, Navigation, LinksPage, SiteSettings].map(withRevalidateGlobal),
    BillingProfile,
    PreAssessmentTemplates,
  ],
  endpoints: [...loginLinkEndpoints, seedEndpoint],
  email: resendKey
    ? resendAdapter({ apiKey: resendKey, defaultFromAddress: 'studio@suniltolani.com', defaultFromName: 'Sunil Tolani Studio' })
    : undefined,
  onInit: async (payload) => {
    try {
      await ensureAdmin(payload)
    } catch (err) {
      // the tables do not exist yet while the first migration runs
      payload.logger.warn({ err, msg: 'Owner account not checked yet' })
    }
  },
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { autoGenerate: false },
  db: postgresAdapter({
    pool: { connectionString: withStrictSsl(process.env.DATABASE_URL || ''), max: 5 },
    migrationDir: path.resolve(dirname, 'migrations'),
    push: false,
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      // keeps the database layout the same with and without a storage token
      alwaysInsertFields: true,
      collections: { media: true },
      token: blobToken,
    }),
  ],
})
