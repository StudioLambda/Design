import { type CSSProperties, type ReactNode } from 'react'
import { Box } from '@studiolambda/design'
import styles from './Miniature.module.css'

/**
 * Width of every miniature in the gallery, in pixels.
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
  const scale = outerWidth / width

  return (
    <Box
      surface={isBare ? undefined : 'float'}
      padding="none"
      className={styles.root}
      style={{ width: outerWidth, height: height * scale }}>
      <div className={styles.page} style={{ '--_scale': scale, width, height } as CSSProperties}>
        {children}
      </div>
    </Box>
  )
}
