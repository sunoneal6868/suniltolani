import type { Access, CollectionConfig } from 'payload'

/** Only the server itself reads or writes sign-in links. */
const nobody: Access = () => false

export const LoginLinks: CollectionConfig = {
  slug: 'login-links',
  admin: { hidden: true },
  access: { read: nobody, create: nobody, update: nobody, delete: nobody },
  fields: [
    { name: 'tokenHash', type: 'text', required: true, unique: true, index: true },
    { name: 'user', type: 'relationship', relationTo: 'users' },
    { name: 'expiresAt', type: 'date', required: true },
    { name: 'usedAt', type: 'date' },
  ],
}
