import { renderJourney } from '../../../../site/journey'
import { respond } from '../../../../site/respond'

export const dynamic = 'force-dynamic'

/** The My Journey page in Indonesian. */
export const GET = () => respond('text/html', renderJourney, 'id')
