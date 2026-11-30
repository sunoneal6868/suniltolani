import type { Access, FieldAccess } from 'payload'

export type Role = 'admin' | 'editor'

export const hasRole = (user: unknown, ...roles: Role[]): boolean =>
  Boolean((user as { roles?: Role[] | null } | null | undefined)?.roles?.some((r) => roles.includes(r)))

/** Anyone, including visitors. Only for published, public content. */
export const anyone: Access = () => true

/** Only admins: users and deletes. */
export const admins: Access = ({ req }) => hasRole(req.user, 'admin')
export const adminsField: FieldAccess = ({ req }) => hasRole(req.user, 'admin')

/** Admins and editors may write content. */
export const editors: Access = ({ req }) => hasRole(req.user, 'admin', 'editor')

/** Visitors read published documents only; signed-in people also see drafts. */
export const publishedOrTeam: Access = ({ req }) => (req.user ? true : { _status: { equals: 'published' } })
