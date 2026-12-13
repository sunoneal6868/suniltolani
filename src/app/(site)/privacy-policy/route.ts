import { renderPrivacy } from '../../../site/privacy'
import { respond } from '../../../site/respond'

export const dynamic = 'force-dynamic'

export const GET = () => respond('text/html', renderPrivacy)
