import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import { toSpace, toVariables, type Responsive, type Space } from 'design:responsive'
import responsive from './Responsive.module.css'
import styles from './Box.module.css'

/**
 * Props for the Box component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: BoxProps = { surface: 'card', children: 'Lambda Query' }
 * const view = <Box {...props} />
 */
export interface BoxProps extends ComponentProps<'div'> {
  /**
   * Element to render. Use `article` when the content makes sense on its
   * own, `section` when it has a heading, and `li` inside a list.
   * Defaults to `div`.
   *
   * @example
   * const view = <Box as="article" surface="card">Lambda Query</Box>
   */
  readonly as?: 'div' | 'article' | 'section' | 'li'

  /**
   * What it is made of. `card` is flat, for what people work with as one
   * thing. `float` has a shadow, for what is over something else. `fill`
   * groups something inside the other two. Defaults to nothing, which
   * only takes room.
   *
   * @example
   * const view = <Box surface="fill">Needs Go 1.27</Box>
   */
  readonly surface?: 'card' | 'float' | 'fill'

  /**
   * Space around the content, from the space tokens. `surface` is the one
   * that every surface of its kind has. With no surface it is only the
   * space above, so that a title lines up with that of a card beside it.
   * Defaults to `surface` with a surface and to `none` without one.
   *
   * @example
   * const view = <Box surface="card" padding={{ base: 'medium', wide: 'huge' }}>Query</Box>
   */
  readonly padding?: Responsive<Space | 'none' | 'surface'>

  /**
   * Radius of the corners, from the radius tokens. Inside another
   * surface, use a smaller one than around it. Defaults to `surface`.
   *
   * @example
   * const view = <Box surface="fill" corners="control">Lisbon</Box>
   */
  readonly corners?: 'photo' | 'small' | 'control' | 'large' | 'surface'

  /**
   * The most room it takes: 20rem for `small`, such as a form, 32rem for
   * `medium`, and `reading` for a column of text. It fills its parent up
   * to there. Defaults to no limit.
   *
   * @example
   * const view = <Box size="small"><Field label="Email"><Input /></Field></Box>
   */
  readonly size?: 'small' | 'medium' | 'reading'

  /**
   * Keeps its shape at any width. The content fills it, and an image or
   * a video is cropped to fit. Use `photo` for 3:2 and `video` for 16:9.
   * Defaults to the height of the content.
   *
   * @example
   * const view = <Box ratio="photo"><img src="/lisbon.jpg" alt="Lisbon" /></Box>
   */
  readonly ratio?: 'square' | 'photo' | 'video'

  /**
   * Takes the room that the other children of a Stack leave. Defaults to
   * `false`.
   *
   * @example
   * const view = <Stack direction="row"><Box grow>Lisbon</Box><Button>Edit</Button></Stack>
   */
  readonly grow?: boolean
}

/**
 * Turns a value of `padding` into CSS. With no surface only the room above
 * is left, so the content stays in line with the page.
 */
function toPadding(value: Space | 'none' | 'surface', surface: BoxProps['surface']) {
  if (value === 'none') {
    return '0px'
  }

  if (value === 'surface') {
    if (surface === undefined) {
      return 'var(--λ-inset-card) 0 0'
    }

    return surface === 'float' ? 'var(--λ-inset-float)' : 'var(--λ-inset-card)'
  }

  return toSpace(value)
}

/**
 * Renders a region with room, a surface or a size of its own. Give the
 * surface `card` to what people work with as one thing, such as a chart, a
 * form or an option to choose, and leave what they only read on the page. Separate things inside a card with space, because a
 * card inside a card reads as noise.
 *
 * It places nothing: use Stack or Grid inside it to arrange several
 * things, and Container for the margins of a page.
 *
 * @param props - Native `div` attributes, the element and its look.
 *
 * @example
 * const view = (
 *   <Box as="article" surface="card">
 *     <Heading level={3}>Lambda Query</Heading>
 *   </Box>
 * )
 */
export function Box({
  as = 'div',
  surface,
  padding = surface === undefined ? 'none' : 'surface',
  corners = 'surface',
  size,
  ratio,
  grow = false,
  className,
  style,
  ...props
}: BoxProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element
      className={joinClassNames(styles.root, responsive.root, className)}
      data-surface={surface}
      data-corners={corners}
      data-size={size}
      data-ratio={ratio}
      data-grow={grow || undefined}
      style={{
        ...toVariables('padding', padding, (value) => toPadding(value, surface)),
        ...style,
      }}
      {...props}
    />
  )
}
