import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Prose.module.css'

/**
 * Props for the Prose component, the native `div` attributes, including
 * `ref`.
 *
 * @example
 * const props: ProseProps = { children: <p>Written in Markdown.</p> }
 * const view = <Prose {...props} />
 */
export interface ProseProps extends ComponentProps<'div'> {}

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
 * @param props - Native `div` attributes, with the HTML as children.
 *
 * @example
 * const view = (
 *   <Container size="reading">
 *     <Prose dangerouslySetInnerHTML={{ __html: post.html }} />
 *   </Container>
 * )
 */
export function Prose({ className, ...props }: ProseProps) {
  return <div className={joinClassNames(styles.root, className)} {...props} />
}
