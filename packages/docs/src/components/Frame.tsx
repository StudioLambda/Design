import { type ReactNode } from 'react'
import { Box } from '@studiolambda/design'
import styles from './Frame.module.css'

/**
 * Props for the Frame component.
 */
export interface FrameProps {
  /**
   * What is on display, on the color of the page, and then its code.
   */
  readonly children: ReactNode
}

/**
 * Renders the thin card around something on display. It tells what is on
 * show from the page that shows it.
 *
 * @param props - What is on display.
 */
export function Frame({ children }: FrameProps) {
  return (
    <Box surface="card" className={styles.root}>
      {children}
    </Box>
  )
}
