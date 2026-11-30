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
  footerLine: string
  socials: Link[]
}
export type Navigation = { items: { label: string; href: string }[]; ctaLabel: string }
export type Home = {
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
  heading: string
  lede: string
  paragraphs: Line[]
  quote: string
  values: Titled[]
  signoff: string
  certifications: string
  photo: Image | null
}
export type Sections = {
  areas: { heading: string; intro: string; items: Titled[] }
  voices: { heading: string; intro: string; link: Link }
  inAction: { show: boolean; heading: string; intro: string; buttonLabel: string }
  books: { heading: string; intro: string; footLink: Link }
  services: { heading: string; intro: string }
  products: { heading: string; intro: string }
  media: { heading: string; lede: string; links: Link[]; buttonLabel: string; photo: Image | null; pressHeading: string }
  writing: { heading: string; beliefs: Line[]; links: Link[] }
  work: { heading: string; panels: { title: string; text: string; topics: string; buttonLabel: string }[] }
  know: {
    heading: string
    intro: string
    posterLabel: string
    posterTitle: string
    playlistId: string
    spotifyShowId: string
    spotifyHeading: string
    photo: Image | null
    followLabel: string
    watchLabel: string
    consultLabel: string
  }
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
  site: Site
  navigation: Navigation
  home: Home
  profile: Profile
  sections: Sections
  engage: Engage
  testimonials: Testimonial[]
  books: Book[]
  ventures: Venture[]
  press: Press[]
  essays: Essay[]
  gallery: GalleryItem[]
}
