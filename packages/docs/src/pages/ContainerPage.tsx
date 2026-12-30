import { type ContainerProps } from '@studiolambda/design'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the props of Container.
 */
export function ContainerPage() {
  return (
    <>
      <PropList<ContainerProps, 'div'>
        element="div"
        items={{
          as: {
            type: "'div' | 'main' | 'section' | 'header' | 'footer'",
            initial: "'div'",
            text: 'Element to render.',
          },
          size: {
            type: "'reading' | 'wide' | 'app' | 'full'",
            initial: "'wide'",
            text: 'The most room the content takes: 720px, 1120px, 1280px or no limit.',
          },
          placement: {
            type: "'start' | 'center'",
            initial: "'start'",
            text: 'With center the content is in the middle of the window, as for a sign-in.',
          },
        }}
      />
    </>
  )
}
