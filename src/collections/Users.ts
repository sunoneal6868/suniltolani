import type { Access, CollectionConfig } from 'payload'

import { admins, adminsField, hasRole, type Role } from '../access/roles'

/** Admins reach every account, others only their own, visitors none. */
const selfOrAdmin: Access = ({ req }) => {
  if (!req.user) return false
  return hasRole(req.user, 'admin') ? true : { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Pengguna', plural: 'Pengguna' },
  admin: { useAsTitle: 'name', hideAPIURL: true, defaultColumns: ['name', 'email', 'roles'], group: 'Pengaturan' },
  auth: {
    tokenExpiration: 60 * 60 * 24, // 1 day
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000, // 15 minutes
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  access: {
    read: selfOrAdmin,
    create: admins,
    update: selfOrAdmin,
    delete: admins,
    admin: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [
      // The very first account created becomes Admin.
      async ({ req, operation, data }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req })
        return totalDocs === 0 ? { ...data, roles: ['admin'] as Role[] } : data
      },
    ],
  },
  fields: [
    { name: 'name', label: 'Nama', type: 'text', required: true },
    {
      name: 'roles',
      label: 'Peran',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['editor'],
      saveToJWT: true,
      // No user yet means first-user registration; after that only admins set roles.
      access: { create: (args) => !args.req.user || Boolean(adminsField(args)), update: adminsField },
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      admin: {
        description: 'Admin: semua. Editor: mengubah dan mem-publish isi.',
        condition: (_data, _sibling, { user }) => Boolean(user),
      },
    },
  ],
}
