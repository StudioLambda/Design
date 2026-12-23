import { type ComponentType, type CSSProperties } from 'react'
import styles from './Stage.module.css'

/**
 * Props for the Stage component.
 */
export interface StageProps {
  /**
   * What is on display. A component and not an element, because React
   * renders an element that appears twice only once, and both themes
   * would then share the ids from `useId`.
   */
  readonly Preview: ComponentType

  /**
   * Shows the content twice, in the light and in the dark theme.
   */
  readonly hasThemes?: boolean

  /**
   * Identifies the stage across pages. Going to a page with a stage of
   * the same name moves one into the other.
   */
  readonly name?: string
}

/**
 * Renders the recessed surface that a component is displayed on.
 *
 * @param props - What to display, and how.
 */
export function Stage({ Preview, hasThemes = false, name }: StageProps) {
  const style: CSSProperties | undefined =
    name === undefined ? undefined : { viewTransitionName: name, viewTransitionClass: 'stage' }

  if (!hasThemes) {
    return (
      <div className={styles.root} style={style}>
        <div className={styles.floor}>
          <Preview />
        </div>
      </div>
    )
  }

  return (
    <div className={styles.root} style={style}>
      <div className={styles.floor} data-theme="light" role="group" aria-label="Light theme">
        <Preview />
      </div>
      <div className={styles.floor} data-theme="dark" role="group" aria-label="Dark theme">
        <Preview />
      </div>
    </div>
  )
}
