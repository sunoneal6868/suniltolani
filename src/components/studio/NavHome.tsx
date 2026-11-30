import Link from 'next/link'
import React from 'react'

import { navIconCss } from '../../studio/icons'
import { StudioFonts } from './Brand'

export function NavHome() {
  return (
    <>
      <StudioFonts />
      <style dangerouslySetInnerHTML={{ __html: navIconCss() }} />
      <Link href="/studio" className="studio-home">
        Selamat datang
      </Link>
    </>
  )
}
