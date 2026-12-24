import { type ProseProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Prose.
 */
export function ProsePage() {
  return (
    <>
      <Example name="ProseArticle" title="An article">
        Every element that Markdown makes has a look. Prose fills its parent, so put it in a
        Container or a Box of the reading size. It does not clean the HTML.
      </Example>
      <PropList<ProseProps, 'div'>
        element="div"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Large is for an article, with larger text and more room. Small is for notes.',
          },
        }}
      />
    </>
  )
}
