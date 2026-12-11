import { renderJourney } from '../../../site/journey'
import { respond } from '../../../site/respond'

export const dynamic = 'force-dynamic'

export const GET = () => respond('text/html', renderJourney)
