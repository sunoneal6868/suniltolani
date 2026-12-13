import { renderHelp } from '../../../../site/help'
import { respond } from '../../../../site/respond'

export const dynamic = 'force-dynamic'

/** The How Can I Help page in Indonesian. */
export const GET = () => respond('text/html', renderHelp, 'id')
