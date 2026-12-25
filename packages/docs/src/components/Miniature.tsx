import { type CSSProperties, type ReactNode } from 'react'
import { Box } from '@studiolambda/design'
import styles from './Miniature.module.css'

/**
 * The most that a miniature takes, in pixels. In a narrower piece it is smaller.
 */
const outerWidth = 320

/**
 * Props for the Miniature component.
 */
export interface MiniatureProps {
  /**
   * What it shows, laid out at the full width.
   */
  readonly children: ReactNode

  /**
   * Width of the page inside, in pixels, before it is made smaller.
   */
  readonly width: number

  /**
   * Height of the page inside, in pixels. What is taller is cut.
   */
  readonly height: number

  /**
   * Leaves out the window around it.
   */
  readonly isBare?: boolean
}

/**
 * Renders a small picture of a page, for a component that needs more room
 * than a piece of the gallery has. The components inside take the shape
 * that they have at the full width. The window around it also tells the
 * example apart from the gallery.
 *
 * @param props - What it shows, and the size of the page.
 */
export function Miniature({ children, width, height, isBare = false }: MiniatureProps) {
  return (
    <Box
      surface={isBare ? undefined : 'float'}
      padding="none"
      className={styles.root}
      style={
        { '--_most': `${outerWidth}px`, 'aspectRatio': `${width} / ${height}` } as CSSProperties
      }>
      <div
        className={styles.page}
        style={{ '--_page': `${width}px`, width, height } as CSSProperties}>
        {children}
      </div>
    </Box>
  )
}
