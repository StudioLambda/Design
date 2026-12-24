import { type SegmentedControlProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of SegmentedControl.
 */
export function SegmentedControlPage() {
  return (
    <>
      <Example name="SegmentedControlControlled" title="Controlled">
        Pass a value and an onChange to keep the choice yourself. Without them the control keeps its
        own, starting at defaultValue or at the first option. With a name, it submits its value in a
        form.
      </Example>
      <Example name="SegmentedControlAction" title="With an action">
        The choice shows at once, while the action runs. State set in onChange changes when the
        action is done.
      </Example>
      <Example name="SegmentedControlSize" title="Sizes">
        Use <code>small</code> beside the title of a card or in a row, where the area to press stays
        at 44px, and <code>large</code> for the one choice of a page.
      </Example>
      <PropList<SegmentedControlProps, 'fieldset'>
        element="fieldset"
        items={{
          options: {
            type: 'readonly { value: string, label: ReactNode, disabled?: boolean }[]',
            text: 'The choices, in order. Best between two and five.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for the title of a card, and can still be pressed over 44px. Medium is 44px and large 52px.',
          },
          value: {
            type: 'string',
            initial: 'none',
            text: 'The chosen value, when the caller keeps it.',
          },
          defaultValue: {
            type: 'string',
            initial: 'the first option',
            text: 'The value chosen at first, when the control keeps its own.',
          },
          onChange: {
            type: '(value: string) => void',
            initial: 'none',
            text: 'Called with every new value, and not with an event.',
          },
          action: {
            type: '(value: string) => Promise<void>',
            initial: 'none',
            text: 'Runs in a transition with each value the visitor picks. No other can be picked until the promise settles. It can be a Server Function.',
          },
        }}
      />
    </>
  )
}
