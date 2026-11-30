import { postgresAdapter } from '@payloadcms/db-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Users } from './collections/Users'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const blobToken = process.env.BLOB_READ_WRITE_TOKEN || ''

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  routes: { admin: '/studio' },
  admin: {
    user: Users.slug,
    avatar: 'default',
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' | Sunil Tolani Studio', icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }] },
  },
  collections: [Media, Users],
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { autoGenerate: false },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '', max: 5 },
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
