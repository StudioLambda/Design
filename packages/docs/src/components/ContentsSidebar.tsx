import { TableOfContents, type TableOfContentsHeading } from '@studiolambda/design'
import styles from './ContentsSidebar.module.css'

/**
 * Props for the ContentsSidebar component.
 */
export interface ContentsSidebarProps {
  /**
   * Name of the navigation for screen readers.
   */
  readonly label: string

  /**
   * The parts of the page, in order.
   */
  readonly headings: readonly TableOfContentsHeading[]
}

/**
 * Renders the parts of a long page at its side, and marks the one in view.
 *
 * @param props - The name and the parts.
 */
export function ContentsSidebar({ label, headings }: ContentsSidebarProps) {
  return (
    <div className={styles.root}>
      <TableOfContents label={label} headings={headings} />
    </div>
  )
}
