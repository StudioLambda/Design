'use client'

import {
  Fragment,
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type FocusEvent,
  type MouseEvent,
} from 'react'
import { Button } from 'design:components/Button'
import { Icon } from 'design:components/Icon'
import { ScrollArea } from 'design:components/ScrollArea'
import { joinClassNames } from 'design:joinClassNames'
import { toVariables, type Responsive } from 'design:responsive'
import responsive from './Responsive.module.css'
import styles from './Carousel.module.css'

/**
 * The keys that scroll a row in the browser.
 */
const scrollKeys = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End'])

/**
 * Props for the Carousel component, extending the native `div` attributes,
 * including `ref`. Each child is an `<li>`, such as a Box with `as="li"`.
 *
 * @example
 * const props: CarouselProps = { label: 'Photographs', children: <li>Lisbon</li> }
 * const view = <Carousel {...props} />
 */
export interface CarouselProps extends ComponentProps<'div'> {
  /**
   * Name for screen readers, which says what the slides are.
   *
   * @example
   * const view = <Carousel label="Photographs">{slides}</Carousel>
   */
  readonly label: string

  /**
   * How many slides are side by side. Defaults to 1.
   *
   * @example
   * const view = <Carousel label="Photographs" columns={{ base: 1, wide: 3 }}>{slides}</Carousel>
   */
  readonly columns?: Responsive<1 | 2 | 3 | 4>

  /**
   * Shows one slide in the middle, over those at its sides, which are
   * smaller and tuck behind it. A press on one of those brings it to the
   * middle. Each `<li>` then holds one element, and `columns` says how
   * narrow it is: with 3 it takes a quarter of the row. Best for pictures
   * of the same shape. Browsers without scroll-driven animations, and
   * pages that are written from right to left, show them side by side.
   * Defaults to `false`.
   *
   * @example
   * const view = <Carousel label="Photographs" columns={3} overlap>{slides}</Carousel>
   */
  readonly overlap?: boolean

  /**
   * Goes on from the last slide to the first one, in the same direction,
   * so both sides are always full. It repeats the slides in the page once
   * JavaScript loads, and the copies are out of reach of the keyboard and
   * of screen readers. Defaults to `false`.
   *
   * @example
   * const view = <Carousel label="Photographs" overlap loop>{slides}</Carousel>
   */
  readonly loop?: boolean

  /**
   * How long each slide stays before the next one comes, in milliseconds.
   * It adds a button to pause. After the last slide it starts again. Once
   * the visitor moves it, it stays paused.
   *
   * It waits while the pointer or the focus of the keyboard is on it, while it is touched,
   * and while nobody can see it. It never moves for someone who prefers
   * reduced motion. Defaults to none, which only moves when asked to.
   *
   * @example
   * const view = <Carousel label="Photographs" interval={4000}>{slides}</Carousel>
   */
  readonly interval?: number

  /**
   * Name of the button that goes back. Defaults to `Previous`.
   *
   * @example
   * const view = <Carousel label="Fotografies" previousLabel="Anterior">{slides}</Carousel>
   */
  readonly previousLabel?: string

  /**
   * Name of the button that goes on. Defaults to `Next`.
   *
   * @example
   * const view = <Carousel label="Fotografies" nextLabel="Següent">{slides}</Carousel>
   */
  readonly nextLabel?: string

  /**
   * Name of the button that stops it, with an `interval`. Defaults to
   * `Pause`.
   *
   * @example
   * const view = <Carousel label="Fotografies" interval={4000} pauseLabel="Atura" />
   */
  readonly pauseLabel?: string

  /**
   * Name of the button that lets it go on, with an `interval`. Defaults to
   * `Play`.
   *
   * @example
   * const view = <Carousel label="Fotografies" interval={4000} playLabel="Continua" />
   */
  readonly playLabel?: string
}

/**
 * Renders slides in a row that scrolls and stops at each one, with buttons
 * and the numbers of those in view. A part of the next slide shows that
 * there is more. It moves on its own only with an `interval`.
 *
 * It is a ScrollArea, so touch, the wheel and the arrow keys come from the
 * browser, and it works before JavaScript loads. It clips what is outside
 * of it, which includes the shadow of a `float`, so give the slides a
 * `fill` or a picture. With `overlap` it makes room for the shadows.
 *
 * @param props - Native `div` attributes, the name, the columns and how
 * it moves.
 *
 * @example
 * const view = (
 *   <Carousel label="Photographs" columns={{ base: 1, medium: 2 }}>
 *     <li><Image src="/lisbon.jpg" alt="Roofs of Lisbon at dusk" /></li>
 *     <li><Image src="/porto.jpg" alt="The bridge of Porto" /></li>
 *   </Carousel>
 * )
 *
 * @example
 * const view = (
 *   <Carousel label="Photographs" columns={{ base: 1, medium: 3 }} overlap interval={4000}>
 *     <li><Image src="/lisbon.jpg" alt="Roofs of Lisbon at dusk" ratio={5 / 7} /></li>
 *     <li><Image src="/porto.jpg" alt="The bridge of Porto" ratio={5 / 7} /></li>
 *   </Carousel>
 * )
 */
export function Carousel({
  label,
  columns = 1,
  overlap = false,
  loop = false,
  interval,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  pauseLabel = 'Pause',
  playLabel = 'Play',
  className,
  children,
  ref,
  ...props
}: CarouselProps) {
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const slides = useRef<HTMLUListElement>(null)
  // Counted from 1, with the copies. Nothing is known until the browser has laid it out.
  const [view, setView] = useState({ first: 1, last: 0, total: 0 })
  // The server has no copies, and the first slide starts at the edge there.
  const hasCopies = useSyncExternalStore(
    subscribe,
    () => loop,
    () => false
  )
  const [isPaused, setIsPaused] = useState(false)
  const isStart = !hasCopies && view.first === 1
  const isEnd = !hasCopies && view.last === view.total

  useImperativeHandle(ref, () => root.current as HTMLDivElement)

  function measure() {
    if (scroller.current === null || slides.current === null) {
      return
    }

    const area = scroller.current.getBoundingClientRect()
    const middle = area.left + area.width / 2
    const inView: number[] = []

    for (const [index, slide] of Array.from(slides.current.children).entries()) {
      const { left, width } = slide.getBoundingClientRect()
      const center = left + width / 2
      // Several are in view with overlap, and only the one in the middle counts.
      const reach = overlap ? width / 2 : area.width / 2

      if (Math.abs(center - middle) < reach) {
        inView.push(index + 1)
      }
    }

    const total = slides.current.childElementCount / (hasCopies ? 3 : 1)
    const first = inView.at(0) ?? 1
    const last = inView.at(-1) ?? slides.current.childElementCount

    setView((current) =>
      current.first === first && current.last === last && current.total === total
        ? current
        : { first, last, total }
    )
  }

  const onResize = useEffectEvent(measure)

  useEffect(function () {
    const observer = new ResizeObserver(() => onResize())

    if (slides.current !== null) {
      observer.observe(slides.current)
    }

    return () => observer.disconnect()
  }, [])

  useLayoutEffect(function () {
    if (!hasCopies || scroller.current === null || slides.current === null) {
      return
    }

    const total = slides.current.childElementCount / 3

    // React has no way to add this to the elements of the caller.
    for (const [index, slide] of Array.from(slides.current.children).entries()) {
      slide.toggleAttribute('inert', index < total || index >= 2 * total)
    }
  })

  /**
   * Goes from a copy to the slide it is a copy of, which looks the same,
   * and tells how far that was, in slides.
   */
  function leaveCopies() {
    const all = Array.from(slides.current?.children ?? [])
    const total = all.length / 3
    const [first, second] = [all[0], all[total]]

    if (!hasCopies || scroller.current === null || first === undefined || second === undefined) {
      return 0
    }

    const area = scroller.current.getBoundingClientRect()
    const edge = overlap ? area.left + area.width / 2 : area.left
    const start = first.getBoundingClientRect()
    const width = second.getBoundingClientRect().left - start.left
    const from = overlap ? start.left + start.width / 2 : start.left
    // Half a slide of room, because a place can be a fraction of a pixel off.
    const sets = 1 - Math.floor((edge - from) / width + 0.5 / total)

    if (sets !== 0) {
      scroller.current.scrollBy({ left: width * sets, behavior: 'instant' })
    }

    return sets * total
  }

  const onCopies = useEffectEvent(() => void leaveCopies())

  useLayoutEffect(
    function () {
      if (hasCopies) {
        // The browser may already have followed the first slide to its new place.
        onCopies()
      }
    },
    [hasCopies]
  )

  const goOn = useEffectEvent(function () {
    const focused = root.current?.querySelector(':focus-visible') ?? null
    const isHeld =
      root.current?.matches(':hover') ||
      // Its own button does not hold it, or it could not start while that has the focus.
      (focused !== null && focused !== toggle.current)

    if (!isHeld && isVisible(root.current)) {
      goTo(isEnd ? 1 : view.last + 1)
    }
  })

  useEffect(
    function () {
      const element = root.current

      if (element === null || interval === undefined || isPaused) {
        return undefined
      }

      const listeners = new AbortController()
      const options = { signal: listeners.signal, capture: true, passive: true }
      let timer: ReturnType<typeof setInterval> | undefined
      // Where it was when a finger came down.
      let touchedAt: number | undefined

      function stop() {
        clearInterval(timer)
      }

      // Every slide gets its whole time, also after the visitor let it go.
      function restart() {
        stop()
        timer = setInterval(function () {
          touchedAt = undefined
          goOn()
        }, interval)
      }

      function onTouchStart() {
        stop()
        touchedAt = scroller.current?.scrollLeft
      }

      function onScroll() {
        const place = scroller.current?.scrollLeft ?? 0

        // More than a press moves it, and also after the finger is gone.
        if (touchedAt !== undefined && Math.abs(place - touchedAt) > 10) {
          setIsPaused(true)
        }
      }

      function onWheel(event: WheelEvent) {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
          setIsPaused(true)
        }
      }

      function onKeyDown(event: KeyboardEvent) {
        if (event.target === scroller.current && scrollKeys.has(event.key)) {
          setIsPaused(true)
        }
      }

      restart()
      element.addEventListener('touchstart', onTouchStart, options)
      element.addEventListener('scroll', onScroll, options)
      element.addEventListener('wheel', onWheel, options)
      element.addEventListener('keydown', onKeyDown, options)

      for (const type of ['touchend', 'touchcancel', 'pointerleave', 'focusout', 'scroll']) {
        element.addEventListener(type, restart, options)
      }

      return function () {
        stop()
        listeners.abort()
      }
    },
    [interval, isPaused]
  )

  function goTo(number: number) {
    const next = number + leaveCopies()
    const slide = slides.current?.children[Math.max(next, 1) - 1]

    if (scroller.current === null || slide === undefined) {
      return
    }

    // Not `scrollIntoView`, which would scroll the page as well.
    const area = scroller.current.getBoundingClientRect()
    const target = slide.getBoundingClientRect()
    const isReversed = getComputedStyle(scroller.current).direction === 'rtl'
    const start = isReversed ? target.right - area.right : target.left - area.left
    const middle = target.left + target.width / 2 - area.left - area.width / 2

    const distance = overlap ? middle : start

    // It is there already, give or take a fraction. Chrome would go to the next slide instead.
    if (Math.abs(distance) >= 1) {
      scroller.current.scrollBy({ left: distance })
    }
  }

  /**
   * Goes to a slide because the visitor asked to, so from then on it only
   * moves when they do.
   */
  function turnTo(number: number) {
    setIsPaused(true)
    goTo(number)
  }

  /**
   * Finds the number of the slide at one side that something happened in.
   * The browser skips a copy, so a press on one is found by its place.
   */
  function findSide(target: EventTarget, x?: number) {
    const all = Array.from(slides.current?.children ?? [])
    const index =
      x !== undefined && target === slides.current
        ? findAt(all, x, view.first - 1)
        : all.findIndex((slide) => slide.contains(target as Node))

    return overlap && index !== -1 && index + 1 !== view.first ? index + 1 : undefined
  }

  /**
   * Writes the number of a slide without counting the copies.
   */
  function toNumber(number: number) {
    return ((number - 1) % view.total) + 1
  }

  function onClickCapture(event: MouseEvent<HTMLUListElement>) {
    const number = findSide(event.target, event.clientX)

    // What is in the slide, such as a link, answers once it is in the middle.
    if (number !== undefined) {
      event.preventDefault()
      event.stopPropagation()
      turnTo(number)
    }
  }

  function onFocus(event: FocusEvent<HTMLUListElement>) {
    const number = findSide(event.target)

    // Only from the keyboard. With a pointer the press does it.
    if (number !== undefined && event.target.matches(':focus-visible')) {
      turnTo(number)
    }
  }

  return (
    <div
      ref={root}
      className={joinClassNames(styles.root, className)}
      data-overlap={overlap || undefined}
      {...props}>
      <ScrollArea
        ref={scroller}
        label={label}
        direction="row"
        className={styles.scroller}
        onScroll={measure}
        onScrollEnd={leaveCopies}>
        <ul
          ref={slides}
          className={joinClassNames(styles.slides, responsive.root)}
          style={toVariables('columns', columns, String)}
          onClickCapture={onClickCapture}
          onFocus={onFocus}>
          {hasCopies && <Fragment key="before">{children}</Fragment>}
          <Fragment key="slides">{children}</Fragment>
          {hasCopies && <Fragment key="after">{children}</Fragment>}
        </ul>
      </ScrollArea>
      <div className={styles.controls}>
        <span className={styles.position}>
          {view.total > 0 && (
            <bdi dir="ltr">{`${toRange(toNumber(view.first), toNumber(view.last))} / ${view.total}`}</bdi>
          )}
        </span>
        {interval !== undefined && (
          <Button
            ref={toggle}
            label={isPaused ? playLabel : pauseLabel}
            icon={<Icon path={isPaused ? 'M6 4v10l8-5Z' : 'M6.5 4.5v9m5-9v9'} />}
            className={styles.toggle}
            onClick={() => setIsPaused(!isPaused)}
          />
        )}
        {/* Not `disabled`, which would drop the focus at the last slide. */}
        <Button
          label={previousLabel}
          icon={<Icon path="M11 4 6 9l5 5" />}
          aria-disabled={isStart || undefined}
          onClick={() => turnTo(view.first - (view.last - view.first + 1))}
        />
        <Button
          label={nextLabel}
          icon={<Icon path="m7 4 5 5-5 5" />}
          aria-disabled={isEnd || undefined}
          onClick={() => turnTo(view.last + 1)}
        />
      </div>
    </div>
  )
}

/**
 * Nothing to listen to: only the server and the browser differ.
 */
function subscribe() {
  return () => {}
}

/**
 * Finds the slide whose content is at a place across the screen. Where
 * two overlap, the one closer to the middle is in front.
 */
function findAt(slides: readonly Element[], x: number, middle: number) {
  const found = slides
    .map((slide, index) => ({ index, box: slide.firstElementChild?.getBoundingClientRect() }))
    .filter(({ box }) => box !== undefined && box.left <= x && x <= box.right)
    .sort((a, b) => Math.abs(a.index - middle) - Math.abs(b.index - middle))

  return found[0]?.index ?? -1
}

/**
 * Tells whether someone can see an element move: it is on screen, in the
 * tab they look at, not behind a dialog, and they do not mind.
 */
function isVisible(element: Element | null) {
  if (element === null || document.hidden) {
    return false
  }

  const { top, bottom } = element.getBoundingClientRect()
  const dialogs = [...document.querySelectorAll('dialog:modal')]

  return (
    bottom > 0 &&
    top < window.innerHeight &&
    dialogs.every((dialog) => dialog.contains(element)) &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Writes the numbers of the slides in view, such as `2` or `1–3`.
 */
function toRange(first: number, last: number) {
  return first === last ? String(first) : `${first}–${last}`
}
