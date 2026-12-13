import { AsyncLocalStorage } from 'node:async_hooks'

/**
 * The site in two languages. English stays at its own addresses; the Indonesian version of each page
 * sits under /id. A page is built inside inLang(), and everything it reads (the copy objects, links,
 * labels) follows that language without being handed it.
 */
export type Lang = 'en' | 'id'
export const LANGS: Lang[] = ['en', 'id']

const current = new AsyncLocalStorage<Lang>()

/** The language of the page being built. English outside a page. */
export const lang = (): Lang => current.getStore() ?? 'en'

export const inLang = <T>(language: Lang, build: () => T): T => current.run(language, build)

/** A path on this site in a language: /how-can-i-help becomes /id/how-can-i-help, / becomes /id. */
export const local = (path: string, language: Lang = lang()): string =>
  language === 'en' ? path : path === '/' ? '/id' : `/id${path}`

/** One copy object per language, read as one: HOME.hero is the hero in the page's language. */
export function localized<T extends object>(versions: Record<Lang, T>): T {
  return new Proxy(versions.en, { get: (_target, key) => Reflect.get(versions[lang()], key) })
}

/** The Indonesian words for a piece of English text, on an Indonesian page; the text itself otherwise. */
export function translator(dictionary: Record<string, string>) {
  return (text: string): string => (lang() === 'id' && Object.hasOwn(dictionary, text) ? dictionary[text] : text)
}
