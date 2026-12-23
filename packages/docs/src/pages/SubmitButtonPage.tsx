import { type SubmitButtonProps } from '@studiolambda/design'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the props of SubmitButton.
 */
export function SubmitButtonPage() {
  return (
    <PropList<SubmitButtonProps, 'button'>
      element="button"
      items={{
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
  )
}
