import type { CollectionConfig } from 'payload'

import { admins, anyone, editors } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Gambar', plural: 'Pustaka gambar' },
  admin: {
    hideAPIURL: true,
    group: 'Gambar',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
    description: 'Upload foto di sini. Tiap foto otomatis dibuat ringan dalam beberapa ukuran.',
  },
  access: { read: anyone, create: editors, update: editors, delete: admins },
  upload: {
    // SVG is left out on purpose: an SVG can carry script.
    mimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif'],
    pasteURL: false,
    focalPoint: true,
    crop: true,
    formatOptions: { format: 'webp', options: { quality: 82 } },
    imageSizes: [
      { name: 'thumb', width: 320, formatOptions: { format: 'webp', options: { quality: 72 } } },
      { name: 'sm', width: 640, formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'md', width: 1024, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'lg', width: 1600, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'og', width: 1200, height: 630, formatOptions: { format: 'jpeg', options: { quality: 82 } } },
    ],
    adminThumbnail: 'thumb',
    // Images are served from our own domain and kept by the CDN, so storage is rarely touched.
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable')
      return headers
    },
  },
  hooks: {
    beforeChange: [
      // a replaced photo is no longer the original file, so it loses the special treatment
      ({ context, data, operation, req }) => (operation === 'update' && req.file && !context.keepOriginal ? { ...data, originalAsset: null } : data),
    ],
  },
  fields: [
    { name: 'originalAsset', type: 'text', index: true, admin: { readOnly: true, position: 'sidebar', description: 'Terisi untuk foto bawaan website.' } },
    {
      name: 'alt',
      label: 'Isi gambar',
      type: 'text',
      required: true,
      maxLength: 160,
      admin: { description: 'Satu kalimat pendek, dibaca Google dan pembaca layar.' },
    },
  ],
}
