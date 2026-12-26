/** The content of the public page, as the Studio holds it. */
export type Image = { alt: string; originalAsset?: string | null; url?: string | null; width?: number | null; height?: number | null }
export type Link = { label: string; url: string }
export type Titled = { title: string; text: string }
export type Line = { text: string }
export type Form = { dialogTitle: string; dialogSubtitle: string; header: string; opening: string }

export type Site = {
  seoTitle: string
  seoDescription: string
  shareTitle: string
  shareDescription: string
  shareImageAlt: string
  shareImage: Image | null
  whatsapp: string
}
export type Links = {
  socials: Link[]
  voices: Link
  booksFoot: Link
  media: Link[]
  writing: Link[]
  playlistId: string
  spotifyShowId: string
}
export type Navigation = { items: { label: string; href: string }[]; ctaLabel: string }
/** One text per language, written by the owner. */
export type InBoth<T> = { english: T; indonesian: T }
export type Home = {
  opening?: InBoth<{ title: string; body: string }>
  name: string
  tagline: string
  headline: Line[]
  intro: string
  proof: string
  heroWord: string
  portrait: Image | null
  badge: string
  actions: { label: string; detail: string }[]
  roles: { heading: string; intro: string; items: (Titled & { linkLabel: string; area?: string | null; url?: string | null })[] }
  mirror: { heading: string; intro: string; items: { text: string; label: string; area: string }[] }
  band: Line[]
}
export type Profile = {
  about?: InBoth<{ heading: string; bio: string }>
  heading: string
  lede: string
  paragraphs: Line[]
  quote: string
  values: Titled[]
  signoff: string
  certifications: string
  photo: Image | null
}
type Headed = { heading: string; intro: string }
export type FieldsPage = Headed & { items: Titled[] }
export type MediaPage = { heading: string; lede: string; buttonLabel: string; photo: Image | null; pressHeading: string }
export type WritingPage = { heading: string; beliefs: Line[] }
export type WorkPage = { heading: string; panels: { title: string; text: string; topics: string; buttonLabel: string }[] }
export type KnowPage = Headed & {
  posterLabel: string
  posterTitle: string
  spotifyHeading: string
  photo: Image | null
  followLabel: string
  watchLabel: string
  consultLabel: string
}
export type Headings = {
  voices: Headed
  inAction: Headed & { show: boolean; buttonLabel: string }
  books: Headed
  services: Headed
  products: Headed
  footerLine: string
}
export type Engage = { consult: Form; speak: Form; collaborate: Form }

export type Testimonial = { quote: string; name: string; role: string; relation: string; order: number }
export type Book = { title: string; description: string; lang: 'id' | 'en'; cover: Image | null; featured: boolean; links: Link[]; order: number }
export type Venture = {
  kind: 'service' | 'product'
  name: string
  role: string
  description: string
  url: string
  look: 'logo' | 'sukha' | 'photo' | 'kinerja' | 'word'
  logo: Image | null
  wordmarkTagline?: string | null
  order: number
}
export type Press = { title: string; url: string; order: number }
export type Essay = { title: string; url: string; category: string; date: string; order: number }
export type GalleryItem = { photo: Image | null; title: string; type: string; place: string; order: number }

export type SiteContent = {
  /** day of the latest edit, yyyy-mm-dd */
  modified: string
  site: Site
  navigation: Navigation
  home: Home
  links: Links
  profile: Profile
  fieldsPage: FieldsPage
  mediaPage: MediaPage
  writingPage: WritingPage
  workPage: WorkPage
  knowPage: KnowPage
  headings: Headings
  engage: Engage
  testimonials: Testimonial[]
  books: Book[]
  ventures: Venture[]
  press: Press[]
  essays: Essay[]
  gallery: GalleryItem[]
}
