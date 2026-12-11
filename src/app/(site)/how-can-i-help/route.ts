import { renderHelp } from '../../../site/help'
import { respond } from '../../../site/respond'

export const dynamic = 'force-dynamic'

export const GET = () => respond('text/html', renderHelp)
