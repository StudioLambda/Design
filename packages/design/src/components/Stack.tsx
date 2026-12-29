import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import { toSpace, toVariables, type Responsive, type Space } from 'design:responsive'
import responsive from './Responsive.module.css'
import styles from './Stack.module.css'

/**
 * Props for the Stack component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: StackProps = { direction: 'row', gap: 'small' }
 * const view = <Stack {...props} />
 */
export interface StackProps extends ComponentProps<'div'> {
  /**
   * Element to render. The lists lose their markers and their indent.
   * Defaults to `div`.
   *
   * @example
   * const view = <Stack as="ul"><li>Writing</li></Stack>
   */
  readonly as?: 'div' | 'section' | 'ul' | 'ol'

  /**
   * Direction the children flow in, which can change with the room there
   * is. Defaults to `column`.
   *
   * @example
   * const view = (
   *   <Stack direction={{ base: 'column', medium: 'row' }}>
   *     <Button>Save</Button>
   *   </Stack>
   * )
   */
  readonly direction?: Responsive<'column' | 'row'>

  /**
   * Space between the children, from the space tokens. Defaults to
   * `medium`.
   *
   * @example
   * const view = <Stack gap={{ base: 'medium', wide: 'huge' }}><Text>First</Text></Stack>
   */
  readonly gap?: Responsive<Space>

  /**
   * Position of the children across the direction. Defaults to `stretch`
   * in a column and `center` in a row.
   *
   * @example
   * const view = <Stack align="start"><Button>Save</Button></Stack>
   */
  readonly align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch'

  /**
   * Position of the children along the direction. Defaults to `start`.
   *
   * @example
   * const view = <Stack direction="row" justify="between"><Text>Writing</Text></Stack>
   */
  readonly justify?: 'start' | 'center' | 'end' | 'between'

  /**
   * Lets a row continue on the next line when it runs out of room. With
   * `false` the children shrink instead. A column never wraps. Defaults
   * to `true`.
   *
   * @example
   * const view = (
   *   <Stack direction="row" wrap={false}>
   *     <Box grow>A long title</Box>
   *     <Button>Edit</Button>
   *   </Stack>
   * )
   */
  readonly wrap?: boolean
}

/**
 * Lays its children out in a line with even space between them. Put a
 * child in `<Box grow>` to give it the room that the others leave, and
 * set `align` and `justify` to `center` to center what it holds.
 *
 * Use Grid when the children should line up in both directions.
 *
 * @param props - Native `div` attributes, element and layout.
 *
 * @example
 * const view = (
 *   <Stack direction="row" gap="small">
 *     <Button variant="solid">Save</Button>
 *     <Button>Cancel</Button>
 *   </Stack>
 * )
 */
export function Stack({
  as = 'div',
  direction = 'column',
  gap = 'medium',
  align,
  justify = 'start',
  wrap = true,
  className,
  style,
  ...props
}: StackProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element
      className={joinClassNames(styles.root, responsive.root, className)}
      data-justify={justify}
      data-line={!wrap || undefined}
      style={{
        ...toVariables('flow', direction, (value) =>
          value === 'row' && wrap ? 'row wrap' : value
        ),
        ...toVariables(
          'align',
          direction,
          (value) => align ?? (value === 'row' ? 'center' : 'stretch')
        ),
        ...toVariables('gap', gap, toSpace),
        ...style,
      }}
      {...props}
    />
  )
}
