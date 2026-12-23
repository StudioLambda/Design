import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import { toSpace, toVariables, type Responsive, type Space } from 'design:responsive'
import responsive from './Responsive.module.css'
import styles from './Grid.module.css'

/**
 * How the columns of a Grid are made:
 *
 * - A number makes that many columns of the same width.
 * - A ratio makes two, such as `1:2` for a narrow one before a wide one.
 * - A name makes as many as fit, where each is at least 10rem (`small`),
 *   16rem (`medium`) or 22rem (`large`) wide. They share all of the row,
 *   so a single item takes it whole.
 *
 * @example
 * const columns: GridColumns = '2:3'
 */
export type GridColumns =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | '1:2'
  | '2:1'
  | '2:3'
  | '3:2'
  | 'small'
  | 'medium'
  | 'large'

/**
 * Least width of a column, for the names of GridColumns.
 */
const minimums = { small: '10rem', medium: '16rem', large: '22rem' }

/**
 * Props for the Grid component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: GridProps = { columns: 3, gap: 'small' }
 * const view = <Grid {...props} />
 */
export interface GridProps extends ComponentProps<'div'> {
  /**
   * Element to render. The lists lose their markers and their indent.
   * Defaults to `div`.
   *
   * @example
   * const view = <Grid as="ul"><li>Lisbon</li></Grid>
   */
  readonly as?: 'div' | 'section' | 'ul' | 'ol'

  /**
   * The columns: how many, in what ratio, or how wide at least. Defaults
   * to `medium`, which is as many columns of 16rem as fit.
   *
   * @example
   * const view = <Grid columns={{ base: 1, wide: '1:2' }}><Text>Lisbon</Text></Grid>
   */
  readonly columns?: Responsive<GridColumns>

  /**
   * Space between the items in both directions, from the space tokens, or
   * `none` for pictures that touch. Defaults to `medium`.
   *
   * @example
   * const view = <Grid gap="large"><Text>Lisbon</Text></Grid>
   */
  readonly gap?: Responsive<Space | 'none'>
}

/**
 * Lays its children out in columns that line up. Each child is an item
 * as it is. Put it in a GridItem when it should take several columns or
 * rows, stay in view, or hold a layout that adapts to the width of the item.
 *
 * With a ratio it splits a page in two. Start with one column, as in
 * `{ base: 1, wide: '2:3' }`, so that the parts stack in a narrow space.
 *
 * @param props - Native `div` attributes, element, columns and gap.
 *
 * @example
 * const view = (
 *   <Grid columns={{ base: 1, medium: 2, wide: 3 }}>
 *     <Tile title="Lisbon">{photo}</Tile>
 *     <Tile title="Porto">{photo}</Tile>
 *   </Grid>
 * )
 */
export function Grid({
  as = 'div',
  columns = 'medium',
  gap = 'medium',
  className,
  style,
  ...props
}: GridProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element
      className={joinClassNames(styles.root, responsive.root, className)}
      style={{
        ...toVariables('columns', columns, toTemplate),
        ...toVariables('gap', gap, (value) => (value === 'none' ? '0px' : toSpace(value))),
        ...style,
      }}
      {...props}
    />
  )
}

/**
 * Builds the value of `grid-template-columns`. No column is wider than
 * its share, so long content cannot push the others away.
 */
function toTemplate(columns: GridColumns) {
  if (typeof columns === 'number') {
    return `repeat(${columns}, minmax(0, 1fr))`
  }

  if (columns === 'small' || columns === 'medium' || columns === 'large') {
    return `repeat(auto-fit, minmax(min(100%, ${minimums[columns]}), 1fr))`
  }

  const [start, end] = columns.split(':')

  return `minmax(0, ${start}fr) minmax(0, ${end}fr)`
}
