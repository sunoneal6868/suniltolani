import React from 'react'

const FONTS = 'https://api.fontshare.com/v2/css?f[]=boska@300,400,500&f[]=switzer@400,500,600&display=swap'

/** The website's two typefaces, loaded once however often this is rendered. */
export function StudioFonts() {
  return <link rel="stylesheet" href={FONTS} precedence="default" />
}

export function Mark() {
  return (
    <>
      <StudioFonts />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="studio-mark" src="/favicon.svg" width={24} height={24} alt="Sunil Tolani Studio" />
    </>
  )
}

export function Logo() {
  return (
    <div className="studio-logo">
      <Mark />
      <span>Sunil Tolani Studio</span>
    </div>
  )
}
