import styles from './HoverFill.module.css'

/**
 * Renders the fill under the pointer in a group of links or choices, which
 * slides from one to the next and fades out over the current one. It is
 * internal, and all CSS: Header, Sidebar, TabsList and
 * SegmentedControl share it.
 *
 * Put it directly in the element around them, and before them. That element
 * has to be positioned, and to paint the fill inside it, as one with
 * `position: sticky` or `isolation: isolate` does.
 *
 * @example
 * const view = (
 *   <nav>
 *     <HoverFill />
 *     {children}
 *   </nav>
 * )
 */
export function HoverFill() {
  return <span className={styles.root} aria-hidden="true" />
}
