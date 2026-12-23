import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Text.module.css'

/**
 * Props for the Text component, extending the native paragraph
 * attributes, including `ref`.
 *
 * @example
 * const props: TextProps = { tone: 'soft', children: 'Sept 2022' }
 * const view = <Text {...props} />
 */
export interface TextProps extends ComponentProps<'p'> {
  /**
   * Element to render. Use `span` inside a line of text, `div` when the
   * content holds blocks, and `blockquote` for the words of someone else.
   * Defaults to `p`.
   *
   * @example
   * const view = <Text as="span">Sept 2022</Text>
   */
  readonly as?: 'p' | 'span' | 'div' | 'blockquote'

  /**
   * Visual size. Use `body` to read, `small` to support it and
   * `caption` for notes. Defaults to `body`.
   *
   * @example
   * const view = <Text size="small">Sept 2022</Text>
   */
  readonly size?: 'body' | 'small' | 'caption'

  /**
   * Strength of the ink. Use `soft` for what can be skipped. Defaults
   * to `ink`.
   *
   * @example
   * const view = <Text tone="soft">Using the authorize method.</Text>
   */
  readonly tone?: 'ink' | 'soft'
}

/**
 * Renders text. It has no outer margin and fills its parent, which
 * should keep a line under 75 characters.
 *
 * @param props - Native paragraph attributes, element, size and tone.
 *
 * @example
 * const view = <Text tone="soft">Using the authorize method.</Text>
 */
export function Text({ as = 'p', size = 'body', tone = 'ink', className, ...props }: TextProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'p'

  return (
    <Element
      className={joinClassNames(styles.root, className)}
      data-size={size}
      data-tone={tone}
      {...props}
    />
  )
}
