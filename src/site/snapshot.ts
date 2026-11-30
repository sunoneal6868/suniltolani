import { seedContent } from '../seed/content'
import type { SiteContent } from './types'

/** Shown when the database cannot be reached: the website as it was when it moved into the Studio. */
export const snapshot: SiteContent = seedContent
