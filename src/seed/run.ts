import path from 'node:path'
import type { Endpoint, Payload } from 'payload'

import { hasRole } from '../access/roles'
import type { Image } from '../site/types'
import { seedContent } from './content'

type Result = { created: number; skipped: number }
/** Each page in the Studio and the part of the website it was copied from. */
export const GLOBALS = [
    ['site', 'site'], ['navigation', 'navigation'], ['links', 'links'], ['home', 'home'], ['profile', 'profile'],
    ['page-fields', 'fieldsPage'], ['page-media', 'mediaPage'], ['page-writing', 'writingPage'], ['page-work', 'workPage'],
    ['page-know', 'knowPage'], ['headings', 'headings'], ['engage', 'engage'],
] as const

type Doc = Record<string, unknown>

const isImage = (value: unknown): value is Image => Boolean(value && typeof value === 'object' && 'originalAsset' in value && 'alt' in value)

/**
 * Copies the website into the Studio. It only adds what is missing, so it is safe to run again:
 * anything already there, edited or not, is left alone.
 */
export async function runSeed(payload: Payload): Promise<Result> {
  const result: Result = { created: 0, skipped: 0 }
  const photos = new Map<string, number>()

  const photoId = async (image: Image): Promise<number> => {
    const asset = image.originalAsset as string
    const known = photos.get(asset)
    if (known) return known
    const found = await payload.find({ collection: 'media', where: { originalAsset: { equals: asset } }, limit: 1, depth: 0 })
    let id = found.docs[0]?.id as number | undefined
    if (id) result.skipped++
    else {
      const doc = await payload.create({
        collection: 'media',
        data: { alt: image.alt, originalAsset: asset } as never,
        // Spelled out in full so the build ships only public/assets with the server code, not the whole project.
        filePath: path.join(process.cwd(), 'public', 'assets', asset),
        context: { keepOriginal: true },
      })
      id = doc.id as number
      result.created++
    }
    photos.set(asset, id)
    return id
  }

  /** Replaces every picture in a document with the id of its upload. */
  const withPhotos = async (value: unknown): Promise<unknown> => {
    if (isImage(value)) return photoId(value)
    if (Array.isArray(value)) return Promise.all(value.map(withPhotos))
    if (value && typeof value === 'object') {
      const out: Doc = {}
      for (const [key, inner] of Object.entries(value)) out[key] = await withPhotos(inner)
      return out
    }
    return value
  }

  // pictures first, one at a time, so a shared photo is uploaded once
  const collect = (value: unknown): Image[] =>
    isImage(value) ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(collect) : []
  for (const image of collect(seedContent)) await photoId(image)

  const collections = [
    ['testimonials', seedContent.testimonials, 'name'],
    ['books', seedContent.books, 'title'],
    ['ventures', seedContent.ventures, 'name'],
    ['press', seedContent.press, 'title'],
    ['essays', seedContent.essays, 'url'],
  ] as const

  for (const [slug, entries, key] of collections) {
    for (const entry of entries as unknown as Doc[]) {
      const found = await payload.find({ collection: slug as never, where: { [key]: { equals: entry[key] } }, limit: 1, depth: 0, draft: true })
      if (found.docs.length) {
        result.skipped++
        continue
      }
      await payload.create({ collection: slug as never, data: { ...((await withPhotos(entry)) as Doc), _status: 'published' } as never })
      result.created++
    }
  }

  for (const [slug, key] of GLOBALS) {
    const current = (await payload.findGlobal({ slug: slug as never, depth: 0, draft: true })) as unknown as Doc
    if (current.createdAt || current.updatedAt) {
      result.skipped++
      continue
    }
    const data = (await withPhotos(seedContent[key])) as Doc
    await payload.updateGlobal({ slug: slug as never, data: { ...data, _status: 'published' } as never })
    result.created++
  }
  return result
}

export const seedEndpoint: Endpoint = {
  path: '/seed',
  method: 'post',
  handler: async (req) => {
    if (!hasRole(req.user, 'admin')) return Response.json({ message: 'Only an admin can import.' }, { status: 403 })
    return Response.json(await runSeed(req.payload))
  },
}
