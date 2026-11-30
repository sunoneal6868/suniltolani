import { parse, type DefaultTreeAdapterMap } from 'parse5'

type Node = DefaultTreeAdapterMap['node']
type Element = DefaultTreeAdapterMap['element']

/** Attributes the Studio adds so the scripts can read editable text. The live page had it hard coded. */
const added = ['data-whatsapp', 'data-title', 'data-subtitle']

const tidy = (text: string) => {
  const flat = text.replace(/\s+/g, ' ')
  if (!/\n/.test(text)) return flat
  let out = flat
  if (/^\s*\n/.test(text)) out = out.trimStart()
  if (/\n\s*$/.test(text)) out = out.trimEnd()
  return out
}

/** A page as a list of lines that ignores indentation, attribute order and cache-busting numbers. */
export function outline(page: string): string[] {
  const lines: string[] = []
  const walk = (node: Node, depth: number) => {
    const pad = ' '.repeat(depth)
    if (node.nodeName === '#text') {
      const text = tidy((node as DefaultTreeAdapterMap['textNode']).value)
      if (text) lines.push(`${pad}"${text}"`)
      return
    }
    if (node.nodeName === '#comment' || node.nodeName === '#documentType') return
    const element = node as Element
    const attrs = Object.fromEntries((element.attrs ?? []).map((a) => [a.name, a.value]))
    // replaced by the server-rendered gallery
    if (element.tagName === 'script' && attrs.src?.startsWith('in-action.js')) return
    if (element.tagName === 'script' && attrs.type === 'application/ld+json') {
      const data = JSON.parse((element.childNodes[0] as DefaultTreeAdapterMap['textNode']).value)
      for (const item of data['@graph']) if (item.sameAs) item.sameAs = [...item.sameAs].sort()
      lines.push(`${pad}<json-ld>`, ...JSON.stringify(data, Object.keys(flatten(data)).sort(), 1).split('\n'))
      return
    }
    if (element.tagName) {
      const shown = Object.entries(attrs)
        .filter(([name]) => !added.includes(name))
        .map(([name, value]) => `${name}="${value.replace(/\?v=\d+/, '')}"`)
        .sort()
      lines.push(`${pad}<${element.tagName} ${shown.join(' ')}>`)
    }
    for (const child of (element.childNodes ?? []) as Node[]) walk(child, element.tagName ? depth + 1 : depth)
  }
  walk(parse(page), 0)
  return lines
}

/** Every key used anywhere in a value, so JSON.stringify can print keys in one order. */
function flatten(value: unknown, keys: Record<string, true> = {}): Record<string, true> {
  if (value && typeof value === 'object')
    for (const [key, inner] of Object.entries(value)) {
      if (!Array.isArray(value)) keys[key] = true
      flatten(inner, keys)
    }
  return keys
}
