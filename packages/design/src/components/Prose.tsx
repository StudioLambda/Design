import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Prose.module.css'

/**
 * Props for the Prose component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: ProseProps = { children: <p>Written in Markdown.</p> }
 * const view = <Prose {...props} />
 */
export interface ProseProps extends ComponentProps<'div'> {
  /**
   * Use `large` for an article that people sit down to read. Its text is
   * a little larger, with more room between lines and paragraphs. Use
   * `small` for notes, such as in a panel. Defaults to `medium`.
   *
   * @example
   * const view = <Prose size="large" dangerouslySetInnerHTML={{ __html: post.html }} />
   */
  readonly size?: 'small' | 'medium' | 'large'
}

/**
 * Gives plain HTML the look of the library: what comes from Markdown or
 * from a content management system, where nobody writes a Heading or a Text.
 * It covers headings, text, links, lists, quotes, code, keys, tables,
 * pictures and lines. A component inside it keeps its own look.
 *
 * It fills its parent, so put it in a Container or a Box with a `reading`
 * size. It cleans nothing: HTML that others wrote has to be sanitized
 * before it goes in `dangerouslySetInnerHTML`.
 *
 * @param props - Native `div` attributes, with the HTML as children, and the
 * size.
 *
 * @example
 * const view = (
 *   <Container size="reading">
 *     <Prose dangerouslySetInnerHTML={{ __html: post.html }} />
 *   </Container>
 * )
 */
export function Prose({ size = 'medium', className, ...props }: ProseProps) {
  return <div className={joinClassNames(styles.root, className)} data-size={size} {...props} />
}
