import { type LinkProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Link.
 */
export function LinkPage() {
  return (
    <>
      <Example name="LinkStandalone" title="On its own">
        A link outside a sentence is heavier, and 44 pixels tall so it is easy to press.
      </Example>
      <PropList<LinkProps, 'a'>
        element="a"
        items={{
          variant: {
            type: "'inline' | 'standalone'",
            initial: "'inline'",
            text: 'Whether it sits in a line of text or on its own.',
          },
          interestFor: {
            type: 'string',
            initial: 'none',
            text: 'The id of a Popover to show on hover and on keyboard focus.',
          },
        }}
      />
    </>
  )
}
