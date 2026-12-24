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
 * const props: BoxProps = { surface: 'panel', children: 'Lambda Query' }
 * const view = <Box {...props} />
 */
export interface BoxProps extends ComponentProps<'div'> {
  /**
   * Element to render. Use `article` when the content makes sense on its
   * own, `section` when it has a heading, and `li` inside a list.
   * Defaults to `div`.
   *
   * @example
   * const view = <Box as="article" surface="panel">Lambda Query</Box>
   */
  readonly as?: 'div' | 'article' | 'section' | 'li'

  /**
   * What it is made of. `panel` lifts content off the page, `fill` is a
   * quieter group, and `floor` is recessed, for something on display.
   * Defaults to nothing, which only takes room.
   *
   * @example
   * const view = <Box surface="fill">Needs Go 1.27</Box>
   */
  readonly surface?: 'panel' | 'fill' | 'floor'

  /**
   * Space around the content, from the space tokens. Use `panel` for a
   * card beside a Table, so that its title lines up with the caption. With
   * no surface it keeps only the space above, for a title beside a card.
   * Defaults to `large` with a surface and to `none` without one.
   *
   * @example
   * const view = <Box surface="panel" padding={{ base: 'medium', wide: 'huge' }}>Query</Box>
   */
  readonly padding?: Responsive<Space | 'none' | 'panel'>

  /**
   * Radius of the corners, from the radius tokens. Inside another
   * surface, use a smaller one than around it. Defaults to `panel`.
   *
   * @example
   * const view = <Box surface="floor" corners="surface">Lisbon</Box>
   */
  readonly corners?: 'photo' | 'small' | 'control' | 'panel' | 'surface'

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
 * Turns a value of `padding` into CSS. That of `panel` is the room around
 * the caption of a Table. With no surface only the room above it is left,
 * so the content stays in line with the page.
 */
function toPadding(value: Space | 'none' | 'panel', hasSurface: boolean) {
  if (value === 'none') {
    return '0px'
  }

  if (value === 'panel') {
    return hasSurface ? '14px 18px 18px' : '14px 0 0'
  }

  return toSpace(value)
}

/**
 * Renders a region with room, a surface or a size of its own. With a
 * `surface` it is a card. Give one to what people work with as one thing,
 * such as a chart, a form or an option to choose, and leave what they only
 * read on the page. Separate things inside a card with space, because a
 * card inside a card reads as noise.
 *
 * It places nothing: use Stack or Grid inside it to arrange several
 * things, and Container for the margins of a page.
 *
 * @param props - Native `div` attributes, the element and its look.
 *
 * @example
 * const view = (
 *   <Box as="article" surface="panel">
 *     <Heading level={3}>Lambda Query</Heading>
 *   </Box>
 * )
 */
export function Box({
  as = 'div',
  surface,
  padding = surface === undefined ? 'none' : 'large',
  corners = 'panel',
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
        ...toVariables('padding', padding, (value) => toPadding(value, surface !== undefined)),
        ...style,
      }}
      {...props}
    />
  )
}
