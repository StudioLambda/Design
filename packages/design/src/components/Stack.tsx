import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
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
   * Direction the children flow in. A `row` wraps when it runs out of
   * room. Defaults to `column`.
   *
   * @example
   * const view = <Stack direction="row"><Button>Save</Button></Stack>
   */
  readonly direction?: 'column' | 'row'

  /**
   * Space between the children, from the space tokens. Defaults to
   * `medium`.
   *
   * @example
   * const view = <Stack gap="large"><Text>First</Text></Stack>
   */
  readonly gap?: 'tiny' | 'small' | 'medium' | 'large' | 'huge' | 'section'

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
}

/**
 * Lays its children out in a line with even space between them. It is
 * the only component that puts space between others.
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
  align = direction === 'row' ? 'center' : 'stretch',
  justify = 'start',
  className,
  ...props
}: StackProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element
      className={joinClassNames(styles.root, className)}
      data-direction={direction}
      data-gap={gap}
      data-align={align}
      data-justify={justify}
      {...props}
    />
  )
}
