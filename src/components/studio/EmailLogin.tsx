import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'
import React from 'react'

import { EmailLoginForm } from './EmailLoginForm'

export function EmailLogin({ initPageResult }: AdminViewServerProps) {
  if (initPageResult.req.user) redirect('/studio')
  return <EmailLoginForm />
}
