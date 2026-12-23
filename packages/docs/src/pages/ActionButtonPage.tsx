import { type ActionButtonProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of ActionButton.
 */
export function ActionButtonPage() {
  return (
    <>
      <Example name="ActionButtonFailure" title="When it fails">
        A rejected action reaches the nearest ErrorBoundary, which shows its fallback in place of
        the button. Say what happened there. RetryButton brings the button back.
      </Example>
      <PropList<ActionButtonProps, 'button'>
        element="button"
        items={{
          action: {
            type: '() => Promise<void>',
            text: 'Runs in a transition when pressed. Until it settles, the button keeps focus and ignores further presses. It can be a Server Function.',
          },
          variant: {
            type: "'solid' | 'soft' | 'bare' | 'danger'",
            initial: "'soft'",
            text: 'Visual weight. Use one solid button in each view, and bare for a quiet one with no fill until it is hovered.',
          },
          command: {
            type: "'show-modal' | 'close' | 'request-close' | `--${string}`",
            initial: 'none',
            text: 'What to do to the element named by commandFor, such as opening a dialog. It needs no JavaScript.',
          },
          commandFor: {
            type: 'string',
            initial: 'none',
            text: 'The id of the element that command acts on.',
          },
        }}
      />
    </>
  )
}
