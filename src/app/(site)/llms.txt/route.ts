import { llms } from '../../../site/seo'
import { respond } from '../../../site/respond'

export const dynamic = 'force-dynamic'

export const GET = () => respond('text/plain', llms)
