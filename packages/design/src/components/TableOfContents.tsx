'use client'

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
} from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './TableOfContents.module.css'

/**
 * A heading is being read once its top is above this part of the window.
 */
const readingLine = 0.3

/**
 * One heading of an article.
 *
 * @example
 * const heading: TableOfContentsHeading = { id: 'tools', text: 'What you need', depth: 2 }
 */
export interface TableOfContentsHeading {
  /**
   * The `id` of the heading in the page, which the link goes to.
   *
   * @example
   * const heading: TableOfContentsHeading = { id: 'tools', text: 'What you need', depth: 2 }
   */
  readonly id: string

  /**
   * What the heading says.
   *
   * @example
   * const heading: TableOfContentsHeading = { id: 'tools', text: 'What you need', depth: 2 }
   */
  readonly text: string

  /**
   * Its level, such as 2 for an `h2`. Deeper ones are set in from the
   * first level that is in the list.
   *
   * @example
   * const heading: TableOfContentsHeading = { id: 'spokes', text: 'Spoke key', depth: 3 }
   */
  readonly depth: number
}

/**
 * Props for the TableOfContents component, extending the native `nav`
 * attributes, including `ref`.
 *
 * @example
 * const props: TableOfContentsProps = {
 *   headings: [{ id: 'tools', text: 'What you need', depth: 2 }],
 * }
 * const view = <TableOfContents {...props} />
 */
export interface TableOfContentsProps extends Omit<ComponentProps<'nav'>, 'children' | 'onChange'> {
  /**
   * The headings of the article, in the order of the page.
   *
   * @example
   * const view = <TableOfContents headings={headings} />
   */
  readonly headings: readonly TableOfContentsHeading[]

  /**
   * Name of the navigation for screen readers. Defaults to `Contents`.
   *
   * @example
   * const view = <TableOfContents headings={headings} label="Contingut" />
   */
  readonly label?: string

  /**
   * The `id` of the element that holds the article. A bar above the list
   * then fills while it is read, and is full once its end is in view.
   * Browsers without scroll-driven animations leave the bar out. Defaults
   * to none, which shows no bar.
   *
   * @example
   * const view = <TableOfContents headings={headings} article="post" />
   */
  readonly article?: string

  /**
   * Called when the reader gets to another heading, with `undefined`
   * above the first one. Use it to show the heading somewhere else, such
   * as in the button of a Popover that holds the list.
   *
   * @example
   * const view = <TableOfContents headings={headings} onChange={setHeading} />
   */
  readonly onChange?: (heading: TableOfContentsHeading | undefined) => void
}

/**
 * Lists the headings of an article as links, and marks the one being read:
 * the last one in the upper third of the window or above it. It is plain
 * markup in the server HTML, so the links work before JavaScript loads.
 *
 * It has no surface of its own. Put it beside the article in a GridItem
 * with `sticky`, or in a Popover, where it keeps following the article
 * while it is closed.
 *
 * @param props - Native `nav` attributes, the headings and the article.
 *
 * @example
 * const headings = [
 *   { id: 'tools', text: 'What you need', depth: 2 },
 *   { id: 'spokes', text: 'Spoke key', depth: 3 },
 * ]
 * const view = <TableOfContents headings={headings} article="post" />
 *
 * @example
 * const view = (
 *   <>
 *     <Header
 *       placement="bottom"
 *       actions={<Button popoverTarget="contents">{heading?.text ?? 'Contents'}</Button>}
 *     />
 *     <Popover id="contents">
 *       <TableOfContents headings={headings} onChange={setHeading} />
 *     </Popover>
 *   </>
 * )
 */
export function TableOfContents({
  headings,
  label = 'Contents',
  article,
  onChange,
  className,
  ...props
}: TableOfContentsProps) {
  const bar = useRef<HTMLDivElement>(null)
  const [currentId, setCurrentId] = useState<string>()
  const firstDepth = Math.min(...headings.map(({ depth }) => depth))

  const read = useEffectEvent(function () {
    const heading = headings.findLast(function ({ id }) {
      const element = document.getElementById(id)

      return (
        element !== null && element.getBoundingClientRect().top < window.innerHeight * readingLine
      )
    })

    if (heading?.id !== currentId) {
      setCurrentId(heading?.id)
      onChange?.(heading)
    }
  })

  useEffect(function () {
    const listeners = new AbortController()
    const { signal } = listeners

    function onMove() {
      read()
    }

    onMove()
    // Scrolling does not bubble, so that of an element around the article is caught on its way down.
    window.addEventListener('scroll', onMove, { signal, capture: true, passive: true })
    window.addEventListener('resize', onMove, { signal })

    return () => listeners.abort()
  }, [])

  useEffect(
    function () {
      const subject = article === undefined ? null : document.getElementById(article)

      if (subject === null || !('ViewTimeline' in window)) {
        return undefined
      }

      const animation = bar.current?.animate(
        { scale: ['0 1', '1 1'] },
        {
          fill: 'both',
          timeline: new ViewTimeline({ subject }),
          rangeStart: 'contain 0%',
          rangeEnd: 'contain 100%',
        }
      )

      return () => animation?.cancel()
    },
    [article]
  )

  return (
    <nav className={joinClassNames(styles.root, className)} aria-label={label} {...props}>
      {article !== undefined && (
        <div className={styles.progress} aria-hidden="true">
          <div ref={bar} className={styles.bar} />
        </div>
      )}
      <ol className={styles.list}>
        {headings.map(({ id, text, depth }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={styles.link}
              style={{ '--_level': depth - firstDepth } as CSSProperties}
              aria-current={id === currentId ? 'location' : undefined}>
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
