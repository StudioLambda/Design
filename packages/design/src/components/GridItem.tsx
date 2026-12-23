import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import { toVariables, type Responsive } from 'design:responsive'
import responsive from './Responsive.module.css'
import styles from './Grid.module.css'

/**
 * Props for the GridItem component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: GridItemProps = { span: 2 }
 * const view = <GridItem {...props} />
 */
export interface GridItemProps extends ComponentProps<'div'> {
  /**
   * Element to render. Use `li` in a Grid that is a list. Defaults to
   * `div`.
   *
   * @example
   * const view = <Grid as="ul"><GridItem as="li">Lisbon</GridItem></Grid>
   */
  readonly as?: 'div' | 'section' | 'article' | 'li'

  /**
   * How many columns it takes, or `full` for the whole row. Never more
   * than the grid has at that width, or the grid grows past its space.
   * Defaults to 1.
   *
   * @example
   * const view = <GridItem span={{ base: 1, wide: 2 }}>Lisbon</GridItem>
   */
  readonly span?: Responsive<1 | 2 | 3 | 4 | 5 | 6 | 'full'>

  /**
   * How many rows it takes, for one that is larger than those beside it.
   * Defaults to 1.
   *
   * @example
   * const view = <GridItem span={2} rowSpan={2}>{photo}</GridItem>
   */
  readonly rowSpan?: Responsive<1 | 2 | 3 | 4 | 5 | 6>

  /**
   * Keeps it in view while a taller item beside it scrolls, below the
   * bar of an AppShell if there is one. It has no effect when the item
   * is alone in its row. Give it one child, such as a Stack. Defaults to
   * `false`.
   *
   * @example
   * const view = <GridItem sticky>Summary</GridItem>
   */
  readonly sticky?: boolean
}

/**
 * Renders an item of a Grid that takes several columns or rows, stays in
 * view, or holds a layout of its own. Responsive props inside it follow the
 * width of the item. Any other child needs no GridItem.
 *
 * @param props - Native `div` attributes, element, spans and whether it
 * stays in view.
 *
 * @example
 * const view = (
 *   <Grid columns={3}>
 *     <GridItem span={2}>Lisbon</GridItem>
 *     <Text>Porto</Text>
 *   </Grid>
 * )
 */
export function GridItem({
  as = 'div',
  span = 1,
  rowSpan = 1,
  sticky = false,
  className,
  style,
  ...props
}: GridItemProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element
      className={joinClassNames(styles.item, responsive.root, className)}
      data-sticky={sticky || undefined}
      style={{
        ...toVariables('span', span, (value) => (value === 'full' ? '1 / -1' : `span ${value}`)),
        ...toVariables('row-span', rowSpan, (value) => `span ${value}`),
        ...style,
      }}
      {...props}
    />
  )
}
