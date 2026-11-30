import type { Field } from 'payload'

import { contentGlobal, group, link, links, list, long, photo, text, titled, withEmphasis } from '../content/fields'

export const SiteSettings = contentGlobal('site', 'Site settings', [
  text('seoTitle', 'Title in Google', 70),
  long('seoDescription', 'Description in Google', 160),
  text('shareTitle', 'Title when shared', 70),
  long('shareDescription', 'Description when shared', 160),
  text('shareImageAlt', 'What the share image shows', 160),
  photo('shareImage', 'Share image (1200 x 630)'),
  { ...(text('whatsapp', 'WhatsApp number for the forms', 20) as object), validate: (v: unknown) => /^[0-9]{8,20}$/.test(String(v ?? '')) || 'Digits only, with country code, for example 6281234567890' } as Field,
  withEmphasis(text('footerLine', 'Closing line', 80)),
  links('socials', 'Social media'),
])

export const Navigation = contentGlobal('navigation', 'Menu', [
  list('items', 'Menu items', [text('label', 'Words shown', 18), text('href', 'Goes to', 300)]),
  text('ctaLabel', 'Button', 18),
])

export const Home = contentGlobal('home', 'Home page', [
  text('name', 'Name', 40),
  text('tagline', 'Tagline', 40),
  list('headline', 'Headline (three lines)', [withEmphasis(text('text', 'Line', 24))], { min: 3, max: 3 }),
  long('intro', 'Introduction', 220),
  long('proof', 'Proof line', 160),
  text('heroWord', 'Large background words', 20),
  photo('portrait', 'Portrait (a replacement shows with a soft edge)'),
  text('badge', 'Round badge text', 60),
  list('actions', 'Three buttons: consult, speak, collaborate', [text('label', 'Button', 28), text('detail', 'Detail', 80)], { min: 3, max: 3 }),
  group('roles', 'What you do', [
    withEmphasis(text('heading', 'Heading', 40)),
    long('intro', 'Introduction', 260),
    list('items', 'Roles', [text('title', 'Role', 40), long('text', 'Text', 240), text('linkLabel', 'Link words', 40), text('area', 'Consultation topic this opens', 60, false), text('url', 'Or an address', 300, false)]),
  ]),
  group('mirror', 'Which one sounds like you?', [
    text('heading', 'Heading', 60),
    long('intro', 'Introduction', 200),
    list('items', 'Sentences', [text('text', 'Sentence', 90), text('label', 'Label', 20), text('area', 'Consultation topic', 60)]),
  ]),
  list('band', 'Moving band (two lines)', [text('text', 'Line', 160)], { min: 2, max: 2 }),
])

export const Profile = contentGlobal('profile', 'Profile', [
  text('heading', 'Heading', 60),
  long('lede', 'Opening paragraph', 400),
  list('paragraphs', 'Paragraphs', [withEmphasis(long('text', 'Paragraph', 500))]),
  long('quote', 'Quote', 240),
  titled('values', 'Three values', { min: 3, max: 3 }),
  text('signoff', 'Sign-off line', 120),
  text('certifications', 'Certifications', 200),
  photo('photo', 'Photo (a replacement shows with a soft edge)'),
])

const heading = (name = 'heading') => withEmphasis(text(name, 'Heading', 60))

export const SectionsContent = contentGlobal('sections', 'Sections', [
  group('areas', 'Fields', [heading(), text('intro', 'Introduction', 160), titled('items', 'Fields')]),
  group('voices', 'Testimonials', [heading(), text('intro', 'Introduction', 160), link('link', 'Link below')]),
  group('inAction', 'In Action', [
    { name: 'show', label: 'Show this section on the website', type: 'checkbox', defaultValue: false },
    heading(), text('intro', 'Introduction', 160), text('buttonLabel', 'Button', 40),
  ]),
  group('books', 'Books', [heading(), long('intro', 'Introduction', 200), link('footLink', 'Link below')]),
  group('services', 'Services', [heading(), text('intro', 'Introduction', 160)]),
  group('products', 'Digital products', [heading(), text('intro', 'Introduction', 160)]),
  group('media', 'Media', [heading(), withEmphasis(long('lede', 'Introduction (**bold** allowed)', 240)), links('links', 'Links'), text('buttonLabel', 'Button', 40), photo('photo', 'Photo'), text('pressHeading', 'Press heading', 40)]),
  group('writing', 'Writing', [heading(), list('beliefs', 'Beliefs', [text('text', 'Line', 80)]), links('links', 'Links')]),
  group('work', 'Work with me', [heading(), list('panels', 'Three panels', [text('title', 'Title', 40), long('text', 'Text', 220), long('topics', 'Topics', 220), text('buttonLabel', 'Button', 40)], { min: 3, max: 3 })]),
  group('know', 'Get to know me', [
    heading(), text('intro', 'Introduction', 160), text('posterLabel', 'Video label', 40), withEmphasis(text('posterTitle', 'Video title', 40)),
    text('playlistId', 'YouTube playlist ID', 60), text('spotifyShowId', 'Spotify show ID', 40), text('spotifyHeading', 'Spotify heading', 80), photo('photo', 'Video picture'),
    text('followLabel', 'Spotify button', 40), text('watchLabel', 'YouTube button', 40), text('consultLabel', 'Consult button', 40),
  ]),
])

const form = (name: string, label: string) =>
  group(name, label, [
    text('dialogTitle', 'Form title', 60), long('dialogSubtitle', 'Line under the title', 200),
    text('header', 'First line of the WhatsApp message', 60), text('opening', 'Opening sentence after "Halo Sunil,"', 160),
  ])

export const EngageForms = contentGlobal('engage', 'Forms', [form('consult', 'Consultation'), form('speak', 'Speaking'), form('collaborate', 'Collaboration')])
