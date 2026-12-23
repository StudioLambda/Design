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
  const style = name === undefined ? undefined : toStageStyle(name)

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

/**
 * Lets a surface move into the one with the same name on another page.
 * `site.css` turns it into a transition name only between pages, so that
 * the stages stay out of the transitions inside one.
 *
 * @param name - Name of the stage, unique on every page.
 * @returns The style for the surface.
 */
export function toStageStyle(name: string): CSSProperties {
  return { '--stage-name': name } as CSSProperties
}
