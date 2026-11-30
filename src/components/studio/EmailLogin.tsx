import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'
import React from 'react'

import { Logo } from './Brand'
import { EmailLoginForm } from './EmailLoginForm'

export function EmailLogin({ initPageResult }: AdminViewServerProps) {
  if (initPageResult.req.user) redirect('/studio')
  return (
    <main className="studio-login">
      <div className="studio-login__card">
        <Logo />
        <h1>Masuk ke Studio</h1>
        <p>Tulis email lo, link masuk dikirim ke sana. Tanpa password.</p>
        <EmailLoginForm />
      </div>
    </main>
  )
}
