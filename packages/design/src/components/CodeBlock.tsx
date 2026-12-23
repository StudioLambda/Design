import { type ComponentProps, type ReactNode } from 'react'
import { CopyButton } from 'design:components/CopyButton'
import { ScrollArea } from 'design:components/ScrollArea'
import { joinClassNames } from 'design:joinClassNames'
import styles from './CodeBlock.module.css'

/**
 * Props for the CodeBlock component, extending the native `figure`
 * attributes, including `ref`.
 *
 * @example
 * const props: CodeBlockProps = { label: 'Terminal', children: 'npm install' }
 * const view = <CodeBlock {...props} />
 */
export interface CodeBlockProps extends ComponentProps<'figure'> {
  /**
   * What the code is, such as the name of its file. It is shown above it,
   * and names the area that scrolls.
   *
   * @example
   * const view = <CodeBlock label="Terminal">npm install</CodeBlock>
   */
  readonly label: string

  /**
   * The code, as text or as the elements of a highlighter. Its text is what
   * the button copies, so it keeps its line breaks as characters.
   *
   * @example
   * const view = <CodeBlock label="Terminal">{'npm install\nnpm run dev'}</CodeBlock>
   */
  readonly children: ReactNode

  /**
   * Name of the button. Defaults to `Copy`.
   *
   * @example
   * const view = <CodeBlock label="Terminal" copyLabel="Copia">npm install</CodeBlock>
   */
  readonly copyLabel?: string

  /**
   * What it says once the code is copied. Defaults to `Copied`.
   *
   * @example
   * const view = <CodeBlock label="Terminal" copiedLabel="Copiat">npm install</CodeBlock>
   */
  readonly copiedLabel?: string

  /**
   * What it says when the browser does not allow it. Defaults to
   * `Select the code to copy it`.
   *
   * @example
   * const view = <CodeBlock label="Terminal" failedLabel="No s’ha copiat">npm install</CodeBlock>
   */
  readonly failedLabel?: string
}

/**
 * Renders code under its name, with a button to copy it. Long lines scroll
 * sideways. It highlights nothing by itself: run a highlighter on the
 * server, and pass what it makes as the children.
 *
 * Only the button sends JavaScript. For code inside a sentence, use a
 * native `<code>`.
 *
 * @param props - Native `figure` attributes, the code and its label.
 *
 * @example
 * const view = <CodeBlock label="Terminal">npm install @studiolambda/design</CodeBlock>
 */
export function CodeBlock({
  label,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  failedLabel = 'Select the code to copy it',
  className,
  children,
  ...props
}: CodeBlockProps) {
  return (
    <figure className={joinClassNames(styles.root, className)} {...props}>
      <figcaption className={styles.bar}>
        <span className={styles.label}>{label}</span>
        <CopyButton label={copyLabel} copiedLabel={copiedLabel} failedLabel={failedLabel} />
      </figcaption>
      {/* Code reads from left to right in every language. */}
      <ScrollArea label={label} direction="row" dir="ltr">
        <pre className={styles.code}>
          <code>{children}</code>
        </pre>
      </ScrollArea>
    </figure>
  )
}
