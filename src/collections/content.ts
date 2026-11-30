import { contentCollection, links, long, photo, text } from '../content/fields'

export const Testimonials = contentCollection('testimonials', { singular: 'Testimonial', plural: 'Testimonials' }, 'name', [
  long('quote', 'What they said', 600),
  text('name', 'Name', 60),
  text('role', 'Role and company', 80),
  text('relation', 'How you know them', 40),
])

export const Books = contentCollection('books', { singular: 'Book', plural: 'Books' }, 'title', [
  text('title', 'Title', 60),
  long('description', 'Description', 220),
  { name: 'lang', label: 'Language of the description', type: 'select', required: true, defaultValue: 'id', options: [{ label: 'Indonesian', value: 'id' }, { label: 'English', value: 'en' }] },
  photo('cover', 'Cover'),
  { name: 'featured', label: 'Show large at the top', type: 'checkbox', defaultValue: false },
  links('links', 'Buy or read links (leave empty if not for sale)'),
])

export const Ventures = contentCollection('ventures', { singular: 'Venture', plural: 'Services & products' }, 'name', [
  { name: 'kind', type: 'select', required: true, defaultValue: 'product', options: [{ label: 'Service', value: 'service' }, { label: 'Digital product', value: 'product' }] },
  text('name', 'Name', 40),
  text('role', 'Your role', 40),
  long('description', 'Description', 260),
  text('url', 'Website', 300),
  { name: 'look', label: 'Picture style', type: 'select', required: true, defaultValue: 'logo', options: [
    { label: 'Logo', value: 'logo' }, { label: 'Logo (Sukha Tumuwuh spacing)', value: 'sukha' }, { label: 'Logo (KinerjaTim spacing)', value: 'kinerja' }, { label: 'Product photo', value: 'photo' }, { label: 'Name as words', value: 'word' },
  ] },
  photo('logo', 'Logo or photo', false),
  text('wordmarkTagline', 'Line under the name (for "Name as words")', 80, false),
])

export const Press = contentCollection('press', { singular: 'Press item', plural: 'Press' }, 'title', [
  text('title', 'Outlet name', 60),
  text('url', 'Article address', 600),
])

export const Essays = contentCollection('essays', { singular: 'Essay', plural: 'Essays' }, 'title', [
  text('title', 'Title', 140),
  text('url', 'Address', 600),
  text('category', 'Topic', 40),
  { name: 'date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
])

export const Gallery = contentCollection('gallery', { singular: 'In Action photo', plural: 'In Action photos' }, 'title', [
  photo('photo', 'Photo'),
  text('title', 'Event name', 60),
  text('type', 'Kind (Speaking, Workshop...)', 30, false),
  text('place', 'City', 40, false),
])
