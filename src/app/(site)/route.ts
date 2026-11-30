import { renderHome } from '../../site/page'
import { respond } from '../../site/respond'

export const dynamic = 'force-dynamic'

export const GET = () => respond('text/html', renderHome)
