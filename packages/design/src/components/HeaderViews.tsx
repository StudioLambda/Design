'use client'

import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { HeaderViewContext } from 'design:components/HeaderViewContext'
import { glideDuration, glideTiming } from 'design:springs'
import styles from './Header.module.css'

/**
 * Props for the HeaderViews component.
 */
export interface HeaderViewsProps {
  /**
   * Name of the contents.
   */
  readonly view: string

  /**
   * Style of the bar.
   */
  readonly style: CSSProperties

  /**
   * The contents.
   */
  readonly children: ReactNode
}

/**
 * Renders the bar of a Header that shows different contents by turns. The
 * last ones stay while they fade out, over the new ones, and the bar goes
 * from one width to the other. All of it happens around the middle of the
 * bar, so nothing in it moves sideways. It is internal, and apart from
 * Header so that a bar with one content does not load it.
 */
export function HeaderViews({ view, style, children }: HeaderViewsProps) {
  const layoutId = useId()
  const bar = useRef<HTMLDivElement>(null)
  const widths = useRef({ bar: 0, view: 0 })
  const [latest, setLatest] = useState({ view, children, phase: 'still' })
  const [last, setLast] = useState<typeof latest>()

  if (view !== latest.view) {
    setLast({ ...latest, phase: 'leaving' })
    setLatest({ view, children, phase: 'shown' })
  } else if (children !== latest.children) {
    setLatest({ ...latest, children })
  }

  useLayoutEffect(
    function () {
      const element = bar.current!
      const views = [...element.querySelectorAll<HTMLElement>('[data-view]')]
      const current = views.find((one) => one.dataset.view === view)!
      const leaving = views.find((one) => one.dataset.view !== view)
      const from = widths.current
      const animations: Animation[] = []

      if (from.bar !== 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animations.push(...glideWidth(element, current, from.bar))
        animations.push(...liftHighlight(element, current))
      }

      if (leaving !== undefined) {
        const fade = fadeOut(leaving)

        fade.onfinish = () => setLast(undefined)
        animations.push(fade)

        // It keeps its size, which can depend on the bar that is no longer there.
        if (from.view !== 0) {
          animations.push(hold(leaving, { width: `${from.view}px` }))
        }
      }

      const observer = new ResizeObserver(function () {
        widths.current = { bar: element.offsetWidth, view: current.offsetWidth }
      })

      observer.observe(element)
      observer.observe(current)

      return function () {
        observer.disconnect()

        for (const animation of animations) {
          animation.cancel()
        }
      }
    },
    [view]
  )

  const views = last === undefined || last.view === latest.view ? [latest] : [last, latest]

  return (
    <div ref={bar} className={styles.bar} style={style}>
      <span className={styles.stage} aria-hidden="true" />
      {views.map(({ view: name, children: contents, phase }) => (
        <div
          key={name}
          className={styles.view}
          data-view={name}
          data-phase={phase}
          inert={phase === 'leaving'}>
          <HeaderViewContext value={phase === 'leaving' ? null : layoutId}>
            {contents}
          </HeaderViewContext>
        </div>
      ))}
    </div>
  )
}

/**
 * Keeps an element in a state for as long as the bar moves.
 */
function hold(element: Element, frame: Record<string, string>) {
  return element.animate([frame, frame], glideDuration)
}

/**
 * Takes the last contents away, from however visible they are. Not a CSS
 * transition: a router that keeps the Header can move it to the new page
 * meanwhile, which cancels those.
 */
function fadeOut(view: Element) {
  const { opacity, filter } = getComputedStyle(view)
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches

  return view.animate(
    { opacity: [opacity, '0'], filter: isCalm ? 'none' : [filter, 'blur(6px)'] },
    { duration: 140, easing: 'ease', fill: 'forwards' }
  )
}

/**
 * Brings the bar from its last width to the one it has now. The contents
 * have their final size from the start, so nothing in them is squeezed.
 */
function glideWidth(bar: HTMLElement, view: HTMLElement, from: number) {
  const width = bar.offsetWidth

  if (from === width) {
    return []
  }

  return [
    hold(view, { width: `${view.offsetWidth}px`, justifySelf: 'center' }),
    hold(bar, { overflow: 'clip' }),
    bar.animate({ width: [`${from}px`, `${width}px`] }, glideTiming),
  ]
}

/**
 * Shows the highlight on its way below the views, since the one it goes to
 * is still coming in and would fade it. A copy makes the way, and the real
 * one shows again at the end.
 */
function liftHighlight(bar: HTMLElement, view: HTMLElement) {
  const highlight = view.querySelector<HTMLElement>('[data-highlight]')
  const stage = bar.querySelector<HTMLElement>(`.${styles.stage}`)
  const slides = highlight?.getAnimations().filter((one) => !(one instanceof CSSAnimation)) ?? []

  if (!highlight?.parentElement || stage === null || slides.length === 0) {
    return []
  }

  const parent = highlight.parentElement
  const item = parent.getBoundingClientRect()
  const area = bar.getBoundingClientRect()
  const { inset, backgroundColor } = getComputedStyle(highlight)
  const copy = highlight.cloneNode(true) as HTMLElement

  // The stage covers the item inside its border, as the highlight does.
  Object.assign(stage.style, {
    // From the middle, which stays where it is while the width of the bar changes.
    left: `calc(50% + ${item.left + parent.clientLeft - area.left - area.width / 2}px)`,
    top: `${item.top + parent.clientTop - area.top - bar.clientTop}px`,
    width: `${parent.clientWidth}px`,
    height: `${parent.clientHeight}px`,
  })
  // What the item gives to its highlight does not reach the copy.
  Object.assign(copy.style, { inset, backgroundColor })
  stage.replaceChildren(copy)

  const copies = slides.map((slide) =>
    copy.animate((slide.effect as KeyframeEffect).getKeyframes(), glideDuration)
  )

  copies[0]!.finished.then(
    () => copy.remove(),
    () => copy.remove()
  )

  return [...copies, hold(highlight, { opacity: '0' })]
}
