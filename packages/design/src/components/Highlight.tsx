'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import { glideDuration, toGlide } from 'design:springs'
import styles from './Highlight.module.css'

/**
 * The top, right, bottom and left of something, in that order.
 */
type Edges = readonly number[]

/**
 * Where a highlight was when it left an item, how fast its edges moved, and
 * its color.
 */
interface Departure {
  readonly edges: Edges
  readonly speeds: Edges
  readonly color: string
}

/**
 * The departure of each group, until the highlight is in the next item.
 */
const departures = new Map<string, Departure>()

/**
 * Props for the Highlight component.
 *
 * @example
 * const props: HighlightProps = { layoutId: 'view' }
 */
export interface HighlightProps {
  /**
   * Shared by the highlights of one group, and unique on the page. Build
   * it from `useId`, or two groups trade their highlights.
   *
   * @example
   * const view = <Highlight layoutId={id} />
   */
  readonly layoutId: string

  /**
   * Radius of its corners, in pixels. Defaults to 8, that of
   * `--λ-radius-small`.
   *
   * @example
   * const view = <Highlight layoutId={id} radius={12} />
   */
  readonly radius?: number

  /**
   * Class of its element, such as one that sets `--_highlight`.
   */
  readonly className?: string

  /**
   * What is drawn on it, such as a progress. Defaults to nothing.
   */
  readonly children?: ReactNode
}

/**
 * Marks the selected item of a group. Render it only inside that item.
 * When it goes from one item to another, it slides there on a spring,
 * and jumps when the visitor prefers reduced motion. When it is sent
 * elsewhere on the way, it turns from where it is without losing its speed.
 * It is ordinary markup in the server HTML, so the selection shows before hydration.
 *
 * It covers the item, which has to be positioned, and paints behind the
 * labels of the whole group, which has to set `isolation: isolate`. The
 * group can set `--_highlight` and `--_highlight-inset`. It is internal:
 * Header, SegmentedControl and Tabs share it.
 *
 * @param props - The identity of the group and the radius.
 *
 * @example
 * const view = <span>{isSelected && <Highlight layoutId={id} />}Week</span>
 */
export function Highlight({ layoutId, radius = 8, className, children }: HighlightProps) {
  const root = useRef<HTMLSpanElement>(null)

  useLayoutEffect(
    function () {
      const element = root.current
      const departure = departures.get(layoutId)

      if (element === null) {
        return undefined
      }

      const slide = departure && slideFrom(element, departure)

      return function () {
        const next = {
          edges: readEdges(element),
          speeds: slide?.readSpeeds() ?? [0, 0, 0, 0],
          color: getComputedStyle(element).backgroundColor,
        }

        departures.set(layoutId, next)
        // A view transition can hold back the next item for a moment. Without one to go to, it
        // starts anew.
        setTimeout(function () {
          if (departures.get(layoutId) === next) {
            departures.delete(layoutId)
          }
        }, glideDuration)
      }
    },
    [layoutId]
  )

  return (
    <span
      ref={root}
      className={joinClassNames(styles.root, className)}
      style={{ borderRadius: `var(--_highlight-radius, ${radius}px)` }}
      data-highlight>
      {children}
    </span>
  )
}

/**
 * Reads where the edges of an element are in the window.
 */
function readEdges(element: Element): Edges {
  const { top, right, bottom, left } = element.getBoundingClientRect()

  return [top, right, bottom, left]
}

/**
 * Moves the highlight from where it was to its place in the new item. Each
 * edge has its own spring, so the size changes along and the corners keep
 * their shape.
 */
function slideFrom(element: HTMLElement, { edges: from, speeds, color }: Departure) {
  if (element.parentElement === null || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return undefined
  }

  const parent = element.parentElement
  const item = readEdges(parent)
  // Not its box on screen, which is smaller while it is held. It starts inside the border of the item.
  const style = getComputedStyle(element)
  const target = [
    item[0]! + parent.clientTop + Number.parseFloat(style.top),
    item[1]! - parent.clientLeft - Number.parseFloat(style.right),
    item[2]! - parent.clientTop - Number.parseFloat(style.bottom),
    item[3]! + parent.clientLeft + Number.parseFloat(style.left),
  ] as const
  const width = target[1] - target[3]
  const height = target[2] - target[0]
  const distances = target.map((edge, index) => toGlide(from[index]! - edge, speeds[index]))
  // A translate, since a change of `inset` counts as a layout shift.
  const frames = distances[0]!.map(function (top, step) {
    const [, right, bottom, left] = distances.map((distance) => distance[step]!)

    return {
      right: 'auto',
      bottom: 'auto',
      translate: `${left}px ${top}px`,
      width: `${width + right! - left!}px`,
      height: `${height + bottom! - top}px`,
    }
  })
  const animation = element.animate(frames, glideDuration)

  element.animate({ backgroundColor: [color, style.backgroundColor] }, glideDuration)

  const stepsPerSecond = (1000 * (frames.length - 1)) / glideDuration

  return {
    /**
     * Tells how fast each edge moves right now, in pixels in one second.
     */
    readSpeeds() {
      const step = Math.floor((Number(animation.currentTime) / 1000) * stepsPerSecond)

      return distances.map((distance) =>
        animation.playState === 'running' && step + 1 < distance.length
          ? (distance[step + 1]! - distance[step]!) * stepsPerSecond
          : 0
      )
    },
  }
}
