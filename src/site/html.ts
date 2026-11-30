/** Tiny, safe HTML templating for the public site. Every interpolated value is escaped unless wrapped in raw(). */
export type Raw = { readonly __raw: string }
export const raw = (s: string): Raw => ({ __raw: s })

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
export const esc = (v: unknown): string => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c])

const isRaw = (v: unknown): v is Raw => !!v && typeof v === 'object' && '__raw' in (v as object)

const out = (v: unknown): string => {
  if (v === null || v === undefined || v === false) return ''
  if (Array.isArray(v)) return v.map(out).join('')
  if (isRaw(v)) return v.__raw
  return esc(v)
}

export function html(strings: TemplateStringsArray, ...values: unknown[]): Raw {
  let s = strings[0]
  for (let i = 0; i < values.length; i++) s += out(values[i]) + strings[i + 1]
  return raw(s)
}

export const toString = (v: Raw | Raw[]): string => out(v)
/** One block per line. Inline elements must not be joined this way: a line break shows as a space. */
export const lines = (blocks: Raw[]): Raw => raw(blocks.map(out).join('\n'))

/** http(s), mailto, tel, site paths and anchors pass. A bare web address gets https://. Anything else becomes #. */
export const safeHref = (href: unknown): string => {
  const h = String(href ?? '').trim()
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(h)) return h
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(h)) return `https://${h}`
  return '#'
}

const isExternal = (href: string) => /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?suniltolani\.com/i.test(href)
/** href plus, for another website, opening in a new tab. */
export const link = (url: unknown): Raw => {
  const href = safeHref(url)
  return raw(`href="${esc(href)}"${isExternal(href) ? ' target="_blank" rel="noopener"' : ''}`)
}

/** *words* are italic and **words** are bold. */
export const emphasis = (text: unknown): Raw =>
  raw(esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>'))
export const plain = (text: unknown): string => String(text ?? '').replace(/\*/g, '')
