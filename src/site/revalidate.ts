import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig, GlobalAfterChangeHook, GlobalConfig } from 'payload'

export const CMS_TAG = 'cms'

/** Clear the website's stored copy. Works only inside the Next.js server; ignored in migrations. */
async function clear() {
  try {
    const { revalidateTag } = await import('next/cache')
    // expire now: the next visitor gets the fresh content
    revalidateTag(CMS_TAG, { expire: 0 })
  } catch {
    /* not running inside Next.js */
  }
}

const afterChange: CollectionAfterChangeHook = async ({ doc }) => {
  await clear()
  return doc
}
const afterDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  await clear()
  return doc
}
const afterGlobal: GlobalAfterChangeHook = async ({ doc }) => {
  await clear()
  return doc
}

export const withRevalidate = (c: CollectionConfig): CollectionConfig => ({
  ...c,
  hooks: { ...c.hooks, afterChange: [...(c.hooks?.afterChange ?? []), afterChange], afterDelete: [...(c.hooks?.afterDelete ?? []), afterDelete] },
})
export const withRevalidateGlobal = (g: GlobalConfig): GlobalConfig => ({ ...g, hooks: { ...g.hooks, afterChange: [...(g.hooks?.afterChange ?? []), afterGlobal] } })
