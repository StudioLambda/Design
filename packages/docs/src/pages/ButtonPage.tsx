import { type ButtonProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Button.
 */
export function ButtonPage() {
  return (
    <>
      <Example name="ButtonVariants" title="Variants">
        Use one solid button in each view, for the main action. Bare has no fill until it is
        hovered, so it suits the action that matters least.
      </Example>
      <Example name="ButtonWithIcon" title="With an icon">
        Put the icon beside the label. The space between them is built in. Hide the icon from screen
        readers, since the label already names the button.
      </Example>
      <Example name="ButtonDisabled" title="Disabled">
        Say nearby why it is not available. A disabled button cannot take focus, so it cannot
        explain itself.
      </Example>
      <PropList<ButtonProps, 'button'>
        element="button"
        items={{
          variant: {
            type: "'solid' | 'soft' | 'bare' | 'danger'",
            initial: "'soft'",
            text: 'Visual weight, from the strongest to the quietest. Use danger for what cannot be undone.',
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
