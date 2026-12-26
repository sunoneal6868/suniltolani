'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import { ICONS } from '../../studio/icons'
import { SITE_MAP } from '../../studio/siteMap'
import { Icon } from './Icon'

const MARK = 'studio-part'
const STYLE = `.${MARK}{outline:3px solid #a33a45!important;outline-offset:10px;border-radius:18px}:is(section,footer).${MARK}{outline-offset:-4px}html{cursor:pointer}[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}.consent,.preview-tag{display:none!important}`

/** The website itself, small and live. Pointing at a row shows that part; clicking the part opens its form. */
export function SiteMap({ counts }: { counts: Record<string, number> }) {
  const router = useRouter()
  const [pageAt, setPageAt] = useState(0)
  const [active, setActive] = useState(0)
  const [size, setSize] = useState({ width: 1280, scale: 0.5, height: 1200 })
  const [ready, setReady] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const page = SITE_MAP[pageAt]

  useEffect(() => {
    if (!box.current) return
    const fit = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const real = width < 560 ? 390 : 1280
      setSize({ width: real, scale: width / real, height: (height * real) / width })
    })
    fit.observe(box.current)
    return () => fit.disconnect()
  }, [])

  const mark = useCallback(
    (i: number, move: boolean) => {
      setActive(i)
      const doc = frame.current?.contentDocument
      if (!doc) return
      doc.querySelectorAll(`.${MARK}`).forEach((el) => el.classList.remove(MARK))
      const el = doc.querySelector<HTMLElement>(page.parts[i].at)
      if (!el || !el.offsetParent) return
      el.classList.add(MARK)
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (move) doc.defaultView?.scrollTo({ top: el.getBoundingClientRect().top + doc.defaultView.scrollY - 90, behavior: calm ? 'auto' : 'smooth' })
    },
    [page],
  )

  const loaded = () => {
    const doc = frame.current?.contentDocument
    // `about:blank` is what a frame holds before the page arrives
    if (!doc?.body || doc.URL === 'about:blank' || doc.readyState !== 'complete' || doc.documentElement.dataset.map) return
    doc.documentElement.dataset.map = 'on'
    const style = doc.createElement('style')
    style.textContent = STYLE
    doc.head.appendChild(style)
    // the smallest part that holds the pointer wins
    const partOf = (target: EventTarget | null) => {
      let found = -1
      page.parts.forEach((part, i) => {
        if ((target as Element | null)?.closest?.(part.at) && (found < 0 || doc.querySelector(page.parts[found].at)?.contains(doc.querySelector(part.at)))) found = i
      })
      return found
    }
    doc.addEventListener('mouseover', (e) => {
      const i = partOf(e.target)
      if (i >= 0) mark(i, false)
    })
    doc.addEventListener(
      'click',
      (e) => {
        // EN | ID is handled by preview.js
        if ((e.target as Element).closest?.('[data-lang]')) return
        e.preventDefault()
        e.stopPropagation()
        const i = partOf(e.target)
        if (i >= 0) router.push(`/studio/${page.parts[i].path}`)
      },
      true,
    )
    setReady(true)
    mark(0, false)
  }

  // the page can arrive before React is listening for it
  useEffect(loaded)

  return (
    <section className="map" aria-label="Peta website">
      <div className="map__side">
        <div className="map__tabs" role="group" aria-label="Halaman">
          {SITE_MAP.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={i === pageAt}
              onClick={() => {
                if (i === pageAt) return
                setReady(false)
                setPageAt(i)
                setActive(0)
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
        <ol className="map__parts">
          {page.parts.map((part, i) => (
            <li key={part.at}>
              <Link href={`/studio/${part.path}`} className={i === active ? 'is-active' : undefined} onMouseEnter={() => mark(i, true)} onFocus={() => mark(i, true)}>
                <span className="map__icon">
                  <Icon paths={ICONS[part.path]} />
                </span>
                <span>
                  <strong>{part.title}</strong>
                  <small>{part.text}</small>
                </span>
                {part.path in counts && <em>{counts[part.path]}</em>}
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <div className="map__frame">
        <p className="map__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>suniltolani.com{pageAt ? '/my-journey' : ''}</span>
        </p>
        <div className={`map__view${ready ? ' is-ready' : ''}`} ref={box}>
          <iframe
            key={page.url}
            ref={frame}
            src={page.url}
            title={`Website lo: ${page.name}`}
            tabIndex={-1}
            onLoad={loaded}
            style={{ width: size.width, height: size.height, transform: `scale(${size.scale})` }}
          />
        </div>
      </div>
    </section>
  )
}
