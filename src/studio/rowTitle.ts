/** The line shown on a closed row: what is in it, so the owner never opens "Headline 01" to find out. */
export function rowTitle(data: Record<string, unknown> | undefined, position: number): string {
  const value = ['title', 'label', 'text', 'name'].map((key) => data?.[key]).find((v): v is string => typeof v === 'string' && v.trim() !== '')
  if (!value) return `Baris ${position}`
  const plain = value.replace(/\*/g, '').trim()
  return plain.length > 60 ? `${plain.slice(0, 59)}…` : plain
}
