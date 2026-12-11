/** One line icon per menu item, used by the menu and the welcome screen. Drawn on a 24 x 24 grid. */
export const ICONS: Record<string, string> = {
  'globals/home': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  'globals/profile': '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  'globals/page-fields': '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  'globals/page-media': '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0"/><path d="M12 18v3"/>',
  'globals/page-writing': '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
  'globals/page-work': '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
  'globals/page-know': '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
  'globals/headings': '<path d="M5 6V4h14v2"/><path d="M12 4v16"/><path d="M9 20h6"/>',
  'globals/engage': '<path d="M4 5h16v12H9l-5 4z"/><path d="M8 9h8"/><path d="M8 13h5"/>',
  'collections/testimonials': '<path d="M10 7H5v6h4c0 2-1 3.5-3 4"/><path d="M19 7h-5v6h4c0 2-1 3.5-3 4"/>',
  'collections/books': '<path d="M5 4h13v16H7a2 2 0 01-2-2z"/><path d="M5 18a2 2 0 012-2h11"/>',
  'collections/ventures': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3"/><path d="M3 13h18"/>',
  'collections/gallery': '<path d="M4 8h4l1.5-3h5L16 8h4v12H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
  'collections/press': '<path d="M4 5h13v15H6a2 2 0 01-2-2z"/><path d="M17 9h3v9a2 2 0 01-2 2"/><path d="M8 9h5"/><path d="M8 13h5"/><path d="M8 17h5"/>',
  'collections/essays': '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 12h7"/><path d="M9 16h7"/>',
  'collections/media': '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  'globals/navigation': '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/>',
  'globals/links': '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  'globals/site': '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2"/>',
  'collections/documents': '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7"/><path d="M9 17h4"/><path d="M12.5 8.5h-2a1 1 0 000 2h1a1 1 0 010 2h-2"/>',
  'collections/pre-assessments': '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 10.5l1.5 1.5 3-3"/><path d="M8.5 16h7"/>',
  'collections/billing-clients': '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5"/>',
  'globals/billing-profile': '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M7 15h4"/>',
  'globals/pre-assessment-templates': '<path d="M4 6h10"/><path d="M4 12h10"/><path d="M4 18h6"/><path d="M17 15l2 2 3-4"/><circle cx="18" cy="7" r="2"/>',
  'collections/users': '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c1-3.5 3.5-5 6-5s5 1.5 6 5"/><path d="M16 5a3.5 3.5 0 010 7"/><path d="M18 15c1.7.8 2.7 2.4 3 5"/>',
}

export const EXTRA_ICONS = {
  welcome: '<path d="M12 3l2.4 5.4L20 9l-4.2 3.9L17 19l-5-3-5 3 1.2-6.1L4 9l5.6-.6z"/>',
  upload: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M19 14v6H4V5h6"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
}

export const iconSvg = (paths: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`

const mask = (paths: string) => `url("data:image/svg+xml,${encodeURIComponent(iconSvg(paths))}")`

/** Gives each of Payload's menu entries its icon; custom.css draws it. */
export function navIconCss(): string {
  const rules = Object.entries(ICONS).map(([path, paths]) => {
    const [kind, slug] = path.split('/')
    return `#nav-${kind === 'globals' ? 'global-' : ''}${slug}{--icon:${mask(paths)}}`
  })
  return [...rules, `.studio-home{--icon:${mask(EXTRA_ICONS.welcome)}}`].join('')
}
