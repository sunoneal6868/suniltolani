import { renderPrivacy } from '../../../../site/privacy'
import { respond } from '../../../../site/respond'

export const dynamic = 'force-dynamic'

/** The Privacy Policy in Indonesian. */
export const GET = () => respond('text/html', renderPrivacy, 'id')
