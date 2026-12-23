import { createCssVariablesTheme, createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import tsx from 'shiki/langs/tsx.mjs'
import { CodeBlock } from '@studiolambda/design'
import styles from './Code.module.css'

const highlighter = createHighlighterCore({
  themes: [createCssVariablesTheme()],
  langs: [tsx],
  engine: createJavaScriptRegexEngine(),
})

/**
 * Props for the Code component.
 */
export interface CodeProps {
  /**
   * Name of the file that the code comes from.
   */
  readonly file: string

  /**
   * The TypeScript to show.
   */
  readonly code: string
}

/**
 * Renders highlighted code with a button to copy it. The highlighting
 * happens on the server, so the browser only gets the result.
 *
 * @param props - The code to show and its file.
 */
export async function Code({ file, code }: CodeProps) {
  const { codeToHtml } = await highlighter
  const html = codeToHtml(code, { lang: 'tsx', theme: 'css-variables' })
  // CodeBlock brings its own elements around the lines.
  const lines = html.replace(/^<pre[^>]*><code>|<\/code><\/pre>$/g, '')

  return (
    <CodeBlock label={file} className={styles.root}>
      {/* The code comes from this repository, so the HTML is safe. */}
      <span dangerouslySetInnerHTML={{ __html: lines }} />
    </CodeBlock>
  )
}
