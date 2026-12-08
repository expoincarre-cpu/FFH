'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type Slide = { id: string; period: string; title: string; heading: string; body: string; image?: string }

/**
 * Horizontal history slider with a timeline: click a year, use the arrows or
 * the keyboard, or swipe (native scroll-snap). The timeline follows the slide.
 */
export function HistorySlider({ slides, labels }: { slides: Slide[]; labels: { prev: string; next: string; timeline: string } }) {
  const track = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  const go = useCallback((i: number) => {
    const el = track.current
    const target = el?.children[Math.max(0, Math.min(slides.length - 1, i))] as HTMLElement | undefined
    if (!el || !target) return
    el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }, [slides.length])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const items = Array.from(el.children) as HTMLElement[]
      let best = 0
      items.forEach((item, i) => {
        if (Math.abs(item.offsetLeft - el.offsetLeft - el.scrollLeft) < Math.abs(items[best].offsetLeft - el.offsetLeft - el.scrollLeft)) best = i
      })
      setActive(best)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const progress = slides.length > 1 ? active / (slides.length - 1) : 0

  return (
    <div
      className="history"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(active + 1)
        if (e.key === 'ArrowLeft') go(active - 1)
      }}
    >
      <nav className="history__timeline" aria-label={labels.timeline}>
        <span className="history__line" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </span>
        <ol>
          {slides.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? 'step' : undefined}
                data-passed={i < active || undefined}
              >
                <i aria-hidden="true" />
                <span>{s.period}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <ol className="history__track" ref={track} tabIndex={0} aria-roledescription="carousel">
        {slides.map((s, i) => (
          <li key={s.id} className="history__slide" aria-roledescription="slide" aria-label={`${s.period} — ${s.title}`} data-active={i === active || undefined}>
            <div className="history__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {s.image ? <img src={s.image} alt="" loading="lazy" /> : <span className="history__mark">{s.period}</span>}
            </div>
            <div className="history__text">
              <p className="history__year">{s.period}</p>
              <p className="label">{s.title}</p>
              <h2 className="display display--m">{s.heading}</h2>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="history__controls">
        <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label={labels.prev}>
          ←
        </button>
        <span className="history__count" aria-live="polite">
          {slides[active]?.period}
        </span>
        <button type="button" onClick={() => go(active + 1)} disabled={active === slides.length - 1} aria-label={labels.next}>
          →
        </button>
      </div>
    </div>
  )
}
