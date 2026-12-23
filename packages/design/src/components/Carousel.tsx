'use client'

import { useEffect, useEffectEvent, useRef, useState, type ComponentProps } from 'react'
import { Button } from 'design:components/Button'
import { Icon } from 'design:components/Icon'
import { ScrollArea } from 'design:components/ScrollArea'
import { joinClassNames } from 'design:joinClassNames'
import { toVariables, type Responsive } from 'design:responsive'
import responsive from './Responsive.module.css'
import styles from './Carousel.module.css'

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
}

/**
 * Renders slides in a row that scrolls and stops at each one, with buttons
 * and the numbers of those in view. A part of the next slide shows that
 * there is more. It never moves on its own.
 *
 * It is a ScrollArea, so touch, the wheel and the arrow keys come from the
 * browser, and it works before JavaScript loads. It clips what is outside
 * of it, which includes the shadow of a `panel`, so give the slides a
 * `fill` or a picture.
 *
 * @param props - Native `div` attributes, the name and the columns.
 *
 * @example
 * const view = (
 *   <Carousel label="Photographs" columns={{ base: 1, medium: 2 }}>
 *     <li><Image src="/lisbon.jpg" alt="Roofs of Lisbon at dusk" /></li>
 *     <li><Image src="/porto.jpg" alt="The bridge of Porto" /></li>
 *   </Carousel>
 * )
 */
export function Carousel({
  label,
  columns = 1,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  className,
  children,
  ...props
}: CarouselProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const slides = useRef<HTMLUListElement>(null)
  // Counted from 1. Nothing is known until the browser has laid it out.
  const [view, setView] = useState({ first: 1, last: 0, total: 0 })
  const isStart = view.first === 1
  const isEnd = view.last === view.total

  function measure() {
    if (scroller.current === null || slides.current === null) {
      return
    }

    const area = scroller.current.getBoundingClientRect()
    const inView: number[] = []

    for (const [index, slide] of Array.from(slides.current.children).entries()) {
      const { left, width } = slide.getBoundingClientRect()
      const center = left + width / 2

      if (center > area.left && center < area.right) {
        inView.push(index + 1)
      }
    }

    const total = slides.current.childElementCount
    const first = inView.at(0) ?? 1
    const last = inView.at(-1) ?? total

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

  function goTo(number: number) {
    const slide = slides.current?.children[Math.max(number, 1) - 1]

    if (scroller.current === null || slide === undefined) {
      return
    }

    // Not `scrollIntoView`, which would scroll the page as well.
    const area = scroller.current.getBoundingClientRect()
    const target = slide.getBoundingClientRect()
    const isReversed = getComputedStyle(scroller.current).direction === 'rtl'

    scroller.current.scrollBy({
      left: isReversed ? target.right - area.right : target.left - area.left,
    })
  }

  return (
    <div className={joinClassNames(styles.root, className)} {...props}>
      <ScrollArea
        ref={scroller}
        label={label}
        direction="row"
        className={styles.scroller}
        onScroll={measure}>
        <ul
          ref={slides}
          className={joinClassNames(styles.slides, responsive.root)}
          style={toVariables('columns', columns, String)}>
          {children}
        </ul>
      </ScrollArea>
      <div className={styles.controls}>
        <span className={styles.position}>
          {view.total > 0 && (
            <bdi dir="ltr">{`${toRange(view.first, view.last)} / ${view.total}`}</bdi>
          )}
        </span>
        {/* Not `disabled`, which would drop the focus at the last slide. */}
        <Button
          label={previousLabel}
          icon={<Icon path="M11 4 6 9l5 5" />}
          aria-disabled={isStart || undefined}
          onClick={() => goTo(view.first - (view.last - view.first + 1))}
        />
        <Button
          label={nextLabel}
          icon={<Icon path="m7 4 5 5-5 5" />}
          aria-disabled={isEnd || undefined}
          onClick={() => goTo(view.last + 1)}
        />
      </div>
    </div>
  )
}

/**
 * Writes the numbers of the slides in view, such as `2` or `1–3`.
 */
function toRange(first: number, last: number) {
  return first === last ? String(first) : `${first}–${last}`
}
