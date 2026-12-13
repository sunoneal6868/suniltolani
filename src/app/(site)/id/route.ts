import { renderHome } from '../../../site/page'
import { respond } from '../../../site/respond'

export const dynamic = 'force-dynamic'

/** The home page in Indonesian. */
export const GET = () => respond('text/html', renderHome, 'id')
