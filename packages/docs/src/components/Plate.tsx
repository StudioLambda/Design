import { type ReactNode } from 'react'
import { Code } from 'docs:components/Code'
import { Frame } from 'docs:components/Frame'
import { toStageStyle } from 'docs:components/Stage'
import { getExample } from 'docs:examples'
import { type Recipe } from 'docs:recipes'
import styles from './Plate.module.css'

/**
 * Props for the Plate component.
 */
export interface PlateProps {
  /**
   * The recipe on display.
   */
  readonly recipe: Recipe

  /**
   * Shows its code below it. Defaults to `false`.
   */
  readonly hasCode?: boolean
}

/**
 * Renders a recipe at its own size, as wide as the page allows, and working.
 * A Stage puts a component in the middle, and this lets a part of a page
 * take all of the width.
 *
 * @param props - The recipe, and whether to show its code.
 */
export function Plate({ recipe, hasCode = false }: PlateProps): ReactNode {
  const { Preview, code, file } = getExample(recipe.name, 'recipes')

  return (
    <Frame>
      <div className={styles.root} style={toStageStyle(recipe.path)}>
        <Preview />
      </div>
      {hasCode && <Code file={file} code={code} />}
    </Frame>
  )
}
