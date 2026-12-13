import { renderGallery } from '../../../../site/gallery'
import { respond } from '../../../../site/respond'

export const dynamic = 'force-dynamic'

/** The Gallery page in Indonesian. */
export const GET = () => respond('text/html', renderGallery, 'id')
