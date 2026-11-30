'use client'

import { useRowLabel } from '@payloadcms/ui'
import React from 'react'

import { rowTitle } from '../../studio/rowTitle'

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>()
  return <span className="studio-row">{rowTitle(data, (rowNumber ?? 0) + 1)}</span>
}
