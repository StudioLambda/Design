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
   * Puts the two themes one below the other, for what takes another shape
   * when it is narrow. Defaults to `false`.
   */
  readonly isWide?: boolean

  /**
   * Path of the page of the component. Going between that page and the
   * gallery moves the stage of one into the other.
   */
  readonly path?: string
}

/**
 * Renders the surface that a component is displayed on: the color of
 * the page, so that a card on it looks as it does in an app.
 *
 * @param props - What to display, and how.
 */
export function Stage({ Preview, hasThemes = false, isWide = false, path }: StageProps) {
  const style = path === undefined ? undefined : toStageStyle(path)

  if (!hasThemes) {
    return (
      <div className={styles.root} style={style}>
        <div className={styles.stage} data-example>
          <Preview />
        </div>
      </div>
    )
  }

  return (
    <div className={styles.root} data-wide={isWide || undefined} style={style}>
      <div
        className={styles.stage}
        data-example
        data-theme="light"
        role="group"
        aria-label="Light theme">
        <Preview />
      </div>
      <div
        className={styles.stage}
        data-example
        data-theme="dark"
        role="group"
        aria-label="Dark theme">
        <Preview />
      </div>
    </div>
  )
}

/**
 * Marks a surface as the stage of a component, for the script in
 * `Document.tsx` that moves it between pages.
 *
 * @param path - Path of the page of the component.
 * @returns The style for the surface.
 */
export function toStageStyle(path: string): CSSProperties {
  return { '--stage': path } as CSSProperties
}
