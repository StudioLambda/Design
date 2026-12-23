import { type ErrorBoundaryProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of ErrorBoundary.
 */
export function ErrorBoundaryPage() {
  return (
    <>
      <Example name="ErrorBoundaryRequest" title="Loading again">
        A button with the <code>--retry</code> command belongs in the fallback, and renders the
        content again. A promise that was rejected stays rejected, so give the button an{' '}
        <code>action</code> that replaces it. With a Reveal inside, each step fades into the next.
      </Example>
      <PropList<ErrorBoundaryProps, 'div'>
        element="div"
        items={{
          fallback: {
            type: 'ReactNode',
            text: 'What to show in place of the content that failed. Screen readers announce it.',
          },
          onCatch: {
            type: '(error: unknown, info: ErrorInfo) => void',
            initial: 'none',
            text: 'Called with each error, to report it. Only a client component can pass it.',
          },
        }}
      />
    </>
  )
}
