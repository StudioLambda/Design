import { createCssVariablesTheme, createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import tsx from 'shiki/langs/tsx.mjs'
import { CopyButton } from 'docs:components/CopyButton'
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
   * The TypeScript to show.
   */
  readonly code: string
}

/**
 * Renders highlighted code with a button to copy it. The highlighting
 * happens on the server, so the browser only gets the result.
 *
 * @param props - The code to show.
 */
export async function Code({ code }: CodeProps) {
  const { codeToHtml } = await highlighter
  const html = codeToHtml(code, { lang: 'tsx', theme: 'css-variables' })

  return (
    <div className={styles.root}>
      {/* The code comes from this repository, so the HTML is safe. */}
      <div className={styles.code} dangerouslySetInnerHTML={{ __html: html }} />
      <CopyButton text={code} />
    </div>
  )
}
