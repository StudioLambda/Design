import { type StepperProps, type StepProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Stepper and Step.
 */
export function StepperPage() {
  return (
    <>
      <Example name="StepperLinks" isWide title="Going back">
        Put a link or a button in a step that can be opened. It covers all of the step.
      </Example>
      <Example name="StepperNarrow" title="Little room">
        With less than 32rem of room, the steps go below each other.
      </Example>
      <PropList<StepperProps, 'ol'> title="Stepper" element="ol" items={{}} />
      <PropList<StepProps, 'li'>
        title="Step"
        element="li"
        items={{
          state: {
            type: "'done' | 'current' | 'coming'",
            initial: "'coming'",
            text: 'Whether it is behind, the one to do now, or ahead.',
          },
          doneLabel: {
            type: 'string',
            initial: "'Done'",
            text: 'What the check says to screen readers. It is not shown.',
          },
        }}
      />
    </>
  )
}
