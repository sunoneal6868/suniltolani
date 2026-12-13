import { renderGallery } from '../../../site/gallery'
import { respond } from '../../../site/respond'

export const dynamic = 'force-dynamic'

export const GET = () => respond('text/html', renderGallery)
