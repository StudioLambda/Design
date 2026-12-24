import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Heading.module.css'

/**
 * Size that each level has when the caller does not choose one.
 */
const defaultSizes = {
  1: 'title',
  2: 'heading',
  3: 'subhead',
  4: 'subhead',
  5: 'subhead',
  6: 'subhead',
} as const

/**
 * Props for the Heading component, extending the native heading
 * attributes, including `ref`.
 *
 * @example
 * const props: HeadingProps = { level: 2, children: 'Writing' }
 * const view = <Heading {...props} />
 */
export interface HeadingProps extends ComponentProps<'h1'> {
  /**
   * Place in the outline of the page. It chooses the element, from
   * `h1` to `h6`, so pick it for the structure and never for the look.
   *
   * @example
   * const view = <Heading level={1}>Projects</Heading>
   */
  readonly level: 1 | 2 | 3 | 4 | 5 | 6

  /**
   * Visual size. `display` is for the first words of a landing page.
   * Defaults to `title` for level 1, `heading` for level 2 and `subhead`
   * for the rest.
   *
   * @example
   * const view = <Heading level={2} size="subhead">Related posts</Heading>
   */
  readonly size?: 'display' | 'title' | 'heading' | 'subhead' | 'body'
}

/**
 * Renders a heading. It has no outer margin, so the parent decides the
 * space around it.
 *
 * @param props - Native heading attributes, the level and the size.
 *
 * @example
 * const view = <Heading level={1}>Projects</Heading>
 */
export function Heading({ level, size = defaultSizes[level], className, ...props }: HeadingProps) {
  const Element = `h${level}` as const

  return <Element className={joinClassNames(styles.root, className)} data-size={size} {...props} />
}
